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
    return {
      kicker: 'TOEIC ' + score + '点',
      headline: '公式情報と練習目標を分けて確認',
      desc: '編集部の練習例は業界・職種別の練習目標（550〜800点台）を設定しています。到達表示は採用可能性を示しません。'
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
          item.role,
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
          ? (item.source ? '掲載点に到達' : '練習目安に到達')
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
            <p>${escapeHtml(item.context)} · ${escapeHtml(item.role)}</p>
            <p class="shk-card__summary">${escapeHtml(item.summary)}</p>
          </div>

          <small>${item.source ? '<a href="' + escapeHtml(item.source) + '">公式資料</a> 確認' : '練習例の更新'} ${item.reviewed}</small>
          <div class="shk-card__bottom">
            <div class="shk-gauge">
              <div class="shk-gauge__row">
                <span>${item.source ? '公式資料の点数' : '練習目標'} <strong>${item.minScore}${item.targetScore !== item.minScore ? ' / ' + item.targetScore : ''}点</strong></span>
                <span class="shk-gauge__delta">${score >= item.targetScore ? '到達' : `あと${item.targetScore - score}点`}</span>
              </div>
              <div class="shk-gauge__track" aria-hidden="true">
                <div class="shk-gauge__fill shk-gauge__fill--${item.state}" style="width:${fillPct}%"></div>
              </div>
            </div>
            <button type="button" class="shk-save-btn${isSaved ? ' is-saved' : ''}" data-save-id="${escapeHtml(item.id)}">
              ${isSaved ? '保存済み' : '保存'}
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
      const y = Math.max(0, elResultsTop.getBoundingClientRect().top + window.scrollY - 20);
      window.scrollTo({ top: y, behavior: 'smooth' });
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
  const params = ToolFlow.initial;
  const transfer = ToolFlow.take();
  if (ToolFlow.score(transfer?.current)) scoreInput.value=transfer.current;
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
