/* ============================================================
   LexSophia Shukatsu TOEIC Reverse-Lookup Finder Logic
   ============================================================ */
(function () {
  'use strict';

  const STORAGE_KEY = 'lexsophia_shukatsu_saved_v1';
  const DATA = Array.isArray(window.LEXSOPHIA_SHUKATSU_COMPANIES)
    ? window.LEXSOPHIA_SHUKATSU_COMPANIES
    : [];

  const form = document.getElementById('shk-finder');
  if (!form) return;

  const scoreInput = form.querySelector('input[name="score"]');
  const industrySelect = form.querySelector('select[name="industry"]');
  const purposeSelect = form.querySelector('select[name="purpose"]');
  const keywordInput = form.querySelector('input[name="keyword"]');
  const savedOnlyCheck = form.querySelector('input[name="saved"]');

  const presetBtns = Array.from(document.querySelectorAll('.shk-preset-btn'));
  const tabBtns = Array.from(document.querySelectorAll('.shk-tab'));

  const elKicker = document.getElementById('shk-sum-kicker');
  const elHeadline = document.getElementById('shk-sum-headline');
  const elDesc = document.getElementById('shk-sum-desc');
  const elPassCount = document.getElementById('shk-kpi-pass');
  const elNearCount = document.getElementById('shk-kpi-near');
  const elTotalCount = document.getElementById('shk-kpi-total');
  const elCountNote = document.getElementById('shk-count-note');
  const elGrid = document.getElementById('shk-results-grid');
  const elResultsTop = document.getElementById('results-top');

  let activeTab = 'all';

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch (_) {
      return new Set();
    }
  }

  function persistSaved(set) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
    } catch (_) {
      // ignore storage quota errors
    }
  }

  let savedSet = loadSaved();

  function clampScore(val) {
    const n = parseInt(val, 10);
    if (Number.isNaN(n)) return 650;
    return Math.max(10, Math.min(990, n));
  }

  function evaluateTier(score) {
    if (score >= 900) {
      return {
        kicker: `TOEIC ${score}点 · トップクラス（上位約4%）`,
        headline: '外資系・総合商社を含め、ほぼ全業界で英語力が武器になる水準',
        desc: 'スコア面での足切りリスクはほぼありません。外資系や商社志望なら、英語面接・ケース対策や専門スキルの発信に時間を配分しましょう。'
      };
    }
    if (score >= 860) {
      return {
        kicker: `TOEIC ${score}点 · 国際業務レベル（上位約8%）`,
        headline: '外資系・総合商社・大手グローバル枠で明確に評価される水準',
        desc: '多くの企業の選考目安・昇進基準をクリアしています。外資戦略コンサルや投資銀行を狙う場合は、実践的な英語コミュニケーション力も並行して磨きましょう。'
      };
    }
    if (score >= 800) {
      return {
        kicker: `TOEIC ${score}点 · グローバル基準クリア`,
        headline: '楽天・大手グローバル企業・総合商社の目安ラインに到達',
        desc: '履歴書・ESで強力なアピール材料になるスコアです。志望度が特に高い外資系・五大商社に向けて、あと60〜100点上乗せするとさらに盤石になります。'
      };
    }
    if (score >= 730) {
      return {
        kicker: `TOEIC ${score}点 · 大手選考・昇進の安心ライン`,
        headline: '大手メーカー・金融・国家公務員（+25点）など幅広い業界で強みになる水準',
        desc: 'ビジネス基礎英語力ありと評価される定番ラインです。総合商社や外資系を狙う場合は、800点突破を次のマイルストーンに設定しましょう。'
      };
    }
    if (score >= 700) {
      return {
        kicker: `TOEIC ${score}点 · 選考で好印象を与える水準`,
        headline: '多くの大手企業・エアライン・IT企業で履歴書に堂々と書ける水準',
        desc: '就活生の平均を大きく上回っています。あと30点で「730点」、あと100点で「800点」の壁を越えられるため、短期集中で伸ばすリターンが非常に大きいゾーンです。'
      };
    }
    if (score >= 600) {
      return {
        kicker: `TOEIC ${score}点 · 履歴書記載のスタートライン`,
        headline: '大手メーカー・インフラ・航空（CA）・公務員（+15点）の目安に到達',
        desc: '履歴書・ESに記載できる基準をクリアしています。競争率の高い大手人気企業で差別化するには、まず700〜730点を目指すのが最も効果的です。'
      };
    }
    return {
      kicker: `TOEIC ${score}点 · 基礎固めフェーズ`,
      headline: 'まずは履歴書に書ける「600点」突破を最優先の目標に',
      desc: '現在のスコアは伸びしろが最も大きいゾーンです。Part 5の頻出文法とPart 2の応答パターンを押さえるだけでも、1〜2ヶ月で+100点以上のジャンプアップが狙えます。'
    };
  }

  function classify(item, score) {
    const gap = item.minScore - score;
    if (gap <= 0) return { state: 'pass', gap: 0 };
    if (gap <= 100) return { state: 'near', gap };
    return { state: 'gap', gap };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function syncPresetActive(score) {
    presetBtns.forEach((btn) => {
      const val = parseInt(btn.dataset.score, 10);
      btn.classList.toggle('is-active', val === score);
    });
  }

  function render() {
    const score = clampScore(scoreInput.value);
    const industry = industrySelect.value;
    const purpose = purposeSelect.value;
    const keyword = (keywordInput.value || '').trim().toLowerCase();
    const savedOnly = savedOnlyCheck.checked;

    syncPresetActive(score);

    // 1. Base filtering (industry / purpose / keyword / savedOnly)
    const filtered = DATA.filter((item) => {
      if (industry && item.industry !== industry) return false;
      if (purpose && item.purpose !== purpose) return false;
      if (savedOnly && !savedSet.has(item.id)) return false;
      if (keyword) {
        const hay = [
          item.company,
          item.industry,
          item.requirementType,
          item.summary,
          ...(item.tags || [])
        ].join(' ').toLowerCase();
        if (!hay.includes(keyword)) return false;
      }
      return true;
    });

    // 2. Classify each item
    const enriched = filtered.map((item) => {
      const cls = classify(item, score);
      return Object.assign({}, item, cls);
    });

    const passCount = enriched.filter((x) => x.state === 'pass').length;
    const nearCount = enriched.filter((x) => x.state === 'near').length;

    // 3. Update Summary Banner
    const tier = evaluateTier(score);
    elKicker.textContent = tier.kicker;
    elHeadline.textContent = tier.headline;
    elDesc.textContent = tier.desc;
    elPassCount.textContent = `${passCount}社`;
    elNearCount.textContent = `${nearCount}社`;
    elTotalCount.textContent = `${enriched.length}社`;

    // 4. Tab filter
    const visible = enriched.filter((item) => {
      if (activeTab === 'pass') return item.state === 'pass';
      if (activeTab === 'near') return item.state === 'near';
      if (activeTab === 'gap') return item.state === 'gap';
      if (activeTab === 'saved') return savedSet.has(item.id);
      return true;
    });

    // 5. Sort: pass (highest minScore first), then near (smallest gap first), then gap (smallest gap first)
    const order = { pass: 0, near: 1, gap: 2 };
    visible.sort((a, b) => {
      if (order[a.state] !== order[b.state]) return order[a.state] - order[b.state];
      if (a.state === 'pass') return b.minScore - a.minScore;
      return a.gap - b.gap;
    });

    // 6. Count note
    const filterLabel = industry ? `${industry} · ` : '全業界 · ';
    elCountNote.textContent = `${filterLabel}${visible.length}件を表示（全${DATA.length}企業・職種トラック掲載）`;

    // 7. Render cards
    if (!visible.length) {
      elGrid.innerHTML = `<div class="shk-empty">条件に一致する企業・職種がありません。絞り込み条件やタブを切り替えてお試しください。</div>`;
      return;
    }

    elGrid.innerHTML = visible.map((item) => {
      const isSaved = savedSet.has(item.id);
      const statusText =
        item.state === 'pass'
          ? (score >= item.targetScore ? '強み・安全圏' : '目安に到達')
          : `あと ${item.gap}点`;
      const fillPct = Math.min(100, Math.round((score / item.targetScore) * 100));

      return `
        <article class="shk-card shk-card--${item.state}">
          <div>
            <div class="shk-card__top">
              <div class="shk-card__meta">
                <span class="shk-pill shk-pill--industry">${escapeHtml(item.industry)}</span>
                <span class="shk-pill shk-pill--type">${escapeHtml(item.requirementType)}</span>
              </div>
              <span class="shk-status shk-status--${item.state}">${escapeHtml(statusText)}</span>
            </div>

            <h3 class="shk-card__title">${escapeHtml(item.company)}</h3>
            <p class="shk-card__summary">${escapeHtml(item.summary)}</p>
          </div>

          <div class="shk-gauge">
            <div class="shk-gauge__row">
              <span>目安ライン <strong>${item.minScore}点</strong></span>
              <span>強み・目標 <strong>${item.targetScore}点</strong></span>
            </div>
            <div class="shk-gauge__track" aria-hidden="true">
              <div class="shk-gauge__fill shk-gauge__fill--${item.state}" style="width:${fillPct}%"></div>
            </div>
            <div class="shk-gauge__sub">
              <span>現在 ${score}点</span>
              <span>${score >= item.targetScore ? '目標水準クリア' : `目標まであと ${item.targetScore - score}点`}</span>
            </div>
          </div>

          <div class="shk-card__foot">
            <p class="shk-card__tip">${escapeHtml(item.tip)}</p>
            <button type="button" class="shk-save-btn${isSaved ? ' is-saved' : ''}" data-save-id="${escapeHtml(item.id)}">
              ${isSaved ? '保存済み' : '志望リストに保存'}
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  // Events
  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      scoreInput.value = btn.dataset.score;
      render();
    });
  });

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab || 'all';
      tabBtns.forEach((t) => {
        const active = t === btn;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      render();
    });
  });

  form.addEventListener('input', render);
  form.addEventListener('change', render);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    render();
    if (elResultsTop) {
      elResultsTop.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  elGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-save-id]');
    if (!btn) return;
    const id = btn.dataset.saveId;
    if (savedSet.has(id)) {
      savedSet.delete(id);
    } else {
      savedSet.add(id);
    }
    persistSaved(savedSet);
    render();
  });

  // Read initial URL params (?score=730&industry=...)
  const params = new URLSearchParams(window.location.search);
  if (params.has('score')) {
    scoreInput.value = clampScore(params.get('score'));
  }
  if (params.has('industry')) {
    const ind = params.get('industry');
    const hasOpt = Array.from(industrySelect.options).some((o) => o.value === ind);
    if (hasOpt) industrySelect.value = ind;
  }

  render();
})();
