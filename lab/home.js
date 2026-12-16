(() => {
  const byId = id => document.getElementById(id);
  const hours = byId('sleep-hours');
  const quantity = byId('quantity');
  const rest = byId('rest');
  const owl = byId('plan-owl');
  const selected = key => document.querySelector(`#simulator [data-${key}][aria-pressed="true"]`);
  let duration = 0;

  function updateFinish() {
    const end = new Date(Date.now() + duration * 60000);
    byId('finish').textContent = end.toLocaleTimeString('ja-JP', {
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }) + ' 頃に終了';
  }

  const plans = {
    1: ['ひと息コース', 'まずは1問。休んでも大丈夫。', 'sleep', 'fatigue-study', '疲れた日の勉強法'],
    5: ['軽めコース', '短く区切って、気軽にいこう。', 'focus', 'five-minute-english', '5分の学習法'],
    10: ['標準コース', 'いつものペースでいこう。', 'main', 'sleep-memory', '睡眠と記憶'],
    15: ['集中コース', '解説を読む時間も確保しよう。', 'focus', 'morning-vs-night', '朝と夜の学習効率'],
    0: ['休息モード', '今日はここまで。ゆっくり休もう。', 'sleep', 'fatigue-study', '疲れた日の勉強法']
  };

  function updateSimulator() {
    const sleep = Number(hours.value);
    const label = Math.floor(sleep) + '時間' + (sleep % 1 ? '30分' : '');
    byId('hours').textContent = label;
    hours.setAttribute('aria-valuetext', label);
    const fatigue = selected('fatigue').dataset.fatigue;
    const cap = Number(selected('minutes').dataset.minutes);
    const part = selected('part');
    const tired = fatigue === 'heavy';
    let target = 10;
    let why = '標準の目安は10問です。';
    if (sleep < 6 && tired) {
      target = 1;
      why = '睡眠が6時間未満で疲れも重いので、休むか1問だけを提案しています。';
    } else if (sleep < 6 || tired) {
      target = 5;
      why = (tired ? '疲れが重い' : '睡眠が6時間未満の') + 'ため、軽めの5問です。';
    } else if (sleep >= 7 && fatigue === 'light') {
      target = 15;
      why = '睡眠が7時間以上で疲れが軽いため、少し多めの15問です。';
    }
    const manual = Number(quantity.value);
    const resting = rest.getAttribute('aria-pressed') === 'true';
    const count = resting ? 0 : manual || Math.min(target, cap || target);
    const [mode, title, mascot, slug, article] = plans[count];
    duration = count;
    document.querySelector('.sim-jump').textContent = resting
      ? '休息モードを見る ↓' : count + '問・約' + duration + '分の内訳を見る ↓';
    const review = count * 0.4;
    const format = minutes => minutes < 1 ? Math.round(minutes * 60) + '秒' : minutes + '分';
    byId('sim-mode').textContent = manual && !resting ? '自分で設定' : mode;
    byId('sim-count').textContent = count;
    byId('sim-time').textContent = '約' + duration + '分';
    byId('sim-plan-title').textContent = manual > cap && cap && !resting
      ? '使える時間を' + (manual - cap) + '分超えます。' : title;
    byId('sim-task').textContent = part.textContent;
    byId('solve-time').textContent = format(count - review);
    byId('review-time').textContent = format(review);
    updateFinish();
    if (manual) why = '手動で選んだ問題数を優先しています。';
    else if (count < target) why += '空き時間に合わせて短縮しました。';
    byId('sim-note').textContent = why + ' 解答36秒＋解説24秒を1問の目安にした、Lab独自の提案です。';
    const practice = byId('sim-practice');
    if (resting) practice.removeAttribute('href');
    else practice.href = '/?practice=' + part.dataset.part + '&count=' + count;
    practice.textContent = count + '問を始める →';
    for (const el of [practice, byId('sim-lines'), byId('sim-reason'), quantity.parentElement, byId('sim-count').parentElement]) {
      el.hidden = resting;
    }
    rest.textContent = resting ? '演習に戻る' : '今日は休む';
    byId('sim-article').href = '/lab/' + slug + '/';
    byId('sim-article').textContent = article + 'を読む →';
    owl.src = document.querySelector(`[data-owl="${mascot}"]`).src;
    owl.dataset.mood = mascot;
  }

  function changePlan(resetCount = false) {
    if (resetCount) quantity.value = '0';
    rest.setAttribute('aria-pressed', 'false');
    updateSimulator();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && owl.animate) {
      owl.animate([{ transform: 'translateY(-6px) rotate(-6deg)' }, { transform: 'none' }], { duration: 320 });
    }
  }

  document.querySelectorAll('.sim-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      for (const el of btn.parentElement.children) {
        el.classList.toggle('is-active', el === btn);
        el.setAttribute('aria-pressed', String(el === btn));
      }
      changePlan(!btn.dataset.part);
    });
  });
  hours.addEventListener('input', () => changePlan(true));
  quantity.addEventListener('change', () => changePlan());
  rest.addEventListener('click', () => {
    rest.setAttribute('aria-pressed', String(rest.getAttribute('aria-pressed') !== 'true'));
    updateSimulator();
  });
  updateSimulator();
  setInterval(updateFinish, 15000);
  document.addEventListener('visibilitychange', updateFinish);
  window.addEventListener('pageshow', updateSimulator);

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

// Study comparisons work independently of scroll effects.
(() => {
  document.querySelectorAll('.study .choices button').forEach(button => {
    button.addEventListener('click', () => {
      const chart = button.closest('figure');
      chart.querySelectorAll('button').forEach(item => {
        item.setAttribute('aria-pressed', String(item === button));
      });
      if (button.dataset.scores) {
        const scores = button.dataset.scores.split(',');
        const difference = scores[1] - scores[0];
        chart.querySelector('.delta span').textContent = button.textContent + 'は、' +
          (difference > 0 ? '書き出す' : '読み直す') + '方が';
        chart.querySelector('.delta b').textContent = Math.abs(difference);
        scores.forEach((score, index) => {
          chart.querySelectorAll('.measure strong')[index].textContent = score + '%';
          chart.querySelectorAll('.track i')[index].style.width = score + '%';
        });
      } else {
        button.dataset.days.split(',').forEach((days, index) => {
          const span = chart.querySelectorAll('.schedule span')[index];
          span.style.flexGrow = days;
          span.textContent = index === 0 ? '翌日' : '＋' + days + '日';
        });
      }
    });
  });

  // Observe blocks separately so mobile charts start when they reach the viewport.
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('seen');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0 });
  const blocks = [
    '.study .narrative', '.study .finding', '.study figure', '.review-steps li',
    '.sim-copy', '.sim-card', '.archive-header', '.dossier'
  ];
  document.querySelectorAll(blocks.join(',')).forEach(block => observer.observe(block));
})();
