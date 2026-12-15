(() => {
  // 1. Study Load Simulator (Local-only, never sent to GA4)
  let sleep = 'mid';
  let fatigue = 'normal';

  const sleepBtns = document.querySelectorAll('[data-sleep]');
  const fatigueBtns = document.querySelectorAll('[data-fatigue]');
  const modeEl = document.getElementById('sim-mode');
  const timeEl = document.getElementById('sim-time');
  const countEl = document.getElementById('sim-count');
  const unitEl = document.getElementById('sim-unit');
  const planTitleEl = document.getElementById('sim-plan-title');
  const noteEl = document.getElementById('sim-note');
  const practiceEl = document.getElementById('sim-practice');
  const articleEl = document.getElementById('sim-article');

  function updateSimulator() {
    let result;
    if (fatigue === 'heavy' && sleep === 'low') {
      result = {
        mode: 'RECOVERY PROTOCOL',
        time: '目安 2〜3分（休んでもOK）',
        count: '1〜5',
        unit: '問',
        title: 'まずは休憩。できたら復習を1〜5問だけ',
        note: '睡眠6時間未満＋疲労が重い日は、無理に新規問題を増やさず「明日再開する位置を決める」か短い復習だけに絞る方が継続しやすい仮設定です。',
        practiceLabel: '本体で1問だけ復習する ↗',
        practiceHref: '/practice/',
        articleLabel: '疲れた日の勉強法を読む →',
        articleHref: '/lab/fatigue-study/'
      };
    } else if (fatigue === 'heavy' || sleep === 'low') {
      result = {
        mode: 'LIGHT PROTOCOL',
        time: '目安 3〜5分',
        count: '5',
        unit: '問',
        title: '軽量セット（復習・短いListening中心）',
        note: '疲労が重い日や睡眠が短い日は、負荷を半分の5問に落として「始められる日」を増やす検証用の仮設定です。',
        practiceLabel: '本体で5問だけ始める ↗',
        practiceHref: '/practice/',
        articleLabel: '疲れた日・睡眠不足の研究を読む →',
        articleHref: sleep === 'low' ? '/lab/sleep-memory/' : '/lab/fatigue-study/'
      };
    } else if (sleep === 'high' && fatigue === 'light') {
      result = {
        mode: 'DEEP PROTOCOL',
        time: '目安 10〜15分',
        count: '10',
        unit: '問+',
        title: '通常10問＋苦手パートをもう1セット',
        note: '十分な睡眠と軽い疲労の日は、新しい単語や読解・リスニングの弱点補強に時間を使いやすいコンディションです。',
        practiceLabel: '本体で演習を始める ↗',
        practiceHref: '/practice/',
        articleLabel: '朝と夜の学習効率を読む →',
        articleHref: '/lab/morning-vs-night/'
      };
    } else {
      result = {
        mode: 'STANDARD PROTOCOL',
        time: '目安 8〜10分',
        count: '10',
        unit: '問',
        title: '通常セット（新規＋弱点復習）',
        note: '標準的なコンディション。集中が続くうちに10問まとめて解くのが進めやすい目安です。',
        practiceLabel: '本体で演習を始める ↗',
        practiceHref: '/practice/',
        articleLabel: '毎日5分〜の復習間隔を読む →',
        articleHref: '/lab/five-minute-english/'
      };
    }

    if (modeEl) modeEl.textContent = result.mode;
    if (timeEl) timeEl.textContent = result.time;
    if (countEl) {
      countEl.textContent = result.count;
      countEl.classList.remove('is-pop');
      void countEl.offsetWidth;
      countEl.classList.add('is-pop');
    }
    if (unitEl) unitEl.textContent = result.unit;
    if (planTitleEl) planTitleEl.textContent = result.title;
    if (noteEl) noteEl.textContent = result.note;
    if (practiceEl) {
      practiceEl.href = result.practiceHref;
      practiceEl.textContent = result.practiceLabel;
    }
    if (articleEl) {
      articleEl.href = result.articleHref;
      articleEl.textContent = result.articleLabel;
    }
  }

  sleepBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      sleep = btn.dataset.sleep;
      sleepBtns.forEach((el) => {
        const active = el === btn;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-pressed', String(active));
      });
      updateSimulator();
    });
  });

  fatigueBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      fatigue = btn.dataset.fatigue;
      fatigueBtns.forEach((el) => {
        const active = el === btn;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-pressed', String(active));
      });
      updateSimulator();
    });
  });

  // 2. Research Archive Search & Category Filter
  const searchInput = document.getElementById('archive-search');
  const clearBtn = document.getElementById('search-clear');
  const countArchiveEl = document.getElementById('archive-count');
  const emptyEl = document.getElementById('shelf-empty');
  const resetBtn = document.getElementById('shelf-reset');
  const filters = document.querySelectorAll('.archive-filters [data-filter]');
  const dossiers = Array.from(document.querySelectorAll('#shelf .dossier'));

  let activeCat = 'all';

  function applyFilter() {
    const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    if (clearBtn) clearBtn.hidden = q.length === 0;

    let visible = 0;
    dossiers.forEach((card) => {
      const catOk = activeCat === 'all' || card.dataset.cat === activeCat;
      const haystack = (card.textContent + ' ' + (card.dataset.kw || '')).toLowerCase();
      const queryOk = !q || haystack.includes(q);
      const show = catOk && queryOk;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (countArchiveEl) countArchiveEl.textContent = `${visible} FILES`;
    if (emptyEl) emptyEl.hidden = visible > 0;
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyFilter);
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchInput.value) {
        searchInput.value = '';
        applyFilter();
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      applyFilter();
      searchInput.focus();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      activeCat = 'all';
      filters.forEach((el) => {
        const isAll = el.dataset.filter === 'all';
        el.classList.toggle('is-active', isAll);
        el.setAttribute('aria-pressed', String(isAll));
      });
      applyFilter();
    });
  }

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.filter;
      filters.forEach((el) => {
        const active = el === btn;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-pressed', String(active));
      });
      applyFilter();
    });
  });
})();
