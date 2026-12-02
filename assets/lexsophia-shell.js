/* ============================================================
   LexSophia Shared Multi-Exam Shell Controller
   - Horizontal Exam Switcher Pills (TOEIC | TEAP | 英検 | IELTS)
   - Mobile Navigation Burger & Drawer + inert Accessibility Support
   - Full Feedback Form Modal (works across all non-TOEIC pages)
   - Interactive Command Box Chip Switcher
   - Static SEO Practice Grading Enhancer & Part 6/7 Split View
   ============================================================ */
(function () {
  'use strict';

  const EXAMS = [
    { id: 'toeic', label: 'TOEIC', href: '/', status: 'live' },
    { id: 'teap', label: 'TEAP', href: '/teap/', status: 'live' },
    { id: 'eiken', label: '英検', href: '/eiken/', status: 'live' },
    { id: 'ielts', label: 'IELTS', href: '/ielts/', status: 'live' }
  ];

  const FEEDBACK_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxiEHd4hZIC8GllCcmaIzmaapcmTzaBJaZb-z_dc8uP17n5FRI1T1osHupXKHiifBRy6A/exec';
  const FB_LOG_KEY = 'lexsophia.feedback.log.v1';
  const FB_LIMITS = { minFillMs: 3000, perHour: 3, perDay: 10, maxLength: 2000 };
  const FB_TYPES = ['bug', 'question', 'feature', 'design', 'other'];

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getActiveExam() {
    const attr = document.body && document.body.getAttribute('data-exam');
    if (attr === 'all' || attr === 'none') return null;
    if (attr) return attr;
    const path = window.location.pathname || '/';
    if (path.indexOf('/dashboard') === 0) return null;
    if (path.indexOf('/teap') === 0) return 'teap';
    if (path.indexOf('/eiken') === 0) return 'eiken';
    if (path.indexOf('/ielts') === 0) return 'ielts';
    return 'toeic';
  }

  function setBackgroundInert(modalRoot, isOpen) {
    if (!document.body) return;
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (!el || el === modalRoot || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
      if ('inert' in el) el.inert = Boolean(isOpen);
    });
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  /* ---------- Exam Switcher Bars (Zero-CLS in-place sync) ---------- */
  function mountExamBars() {
    const activeExam = getActiveExam();
    const bars = document.querySelectorAll('[data-lx-exam-bar]');
    bars.forEach(function (bar) {
      const existingLinks = bar.querySelectorAll('a.lx-exam-pill[data-pill]');
      const hasLegacySoon = !!bar.querySelector('.is-soon');

      if (!hasLegacySoon && existingLinks.length === EXAMS.length) {
        existingLinks.forEach(function (a) {
          const isActive = a.getAttribute('data-pill') === activeExam;
          a.classList.toggle('is-active', isActive);
          if (isActive) a.setAttribute('aria-current', 'page');
          else a.removeAttribute('aria-current');
        });
        return;
      }

      const nav = document.createElement('nav');
      nav.className = 'lx-exam-pills';
      nav.setAttribute('aria-label', '試験を切り替え');

      EXAMS.forEach(function (exam) {
        const isActive = exam.id === activeExam;
        const a = document.createElement('a');
        a.className = 'lx-exam-pill' + (isActive ? ' is-active' : '');
        a.setAttribute('data-pill', exam.id);
        a.href = exam.href;
        if (isActive) a.setAttribute('aria-current', 'page');
        a.innerHTML = '<span class="lx-exam-pill__dot" aria-hidden="true"></span>' + exam.label;
        nav.appendChild(a);
      });

      bar.innerHTML = '';
      bar.appendChild(nav);
    });
  }

  function initCommandBoxes() {
    document.querySelectorAll('[data-lx-command-box]').forEach(function (box) {
      const titleEl = box.querySelector('[data-lx-cmd-title]');
      const metaEl = box.querySelector('[data-lx-cmd-meta]');
      const ctaEl = box.querySelector('[data-lx-cmd-cta]');
      const ctaLabelEl = box.querySelector('[data-lx-cmd-cta-label]');
      const chips = box.querySelectorAll('[data-lx-mode]');

      chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
          chips.forEach(function (c) {
            c.classList.toggle('is-active', c === chip);
            c.setAttribute('aria-pressed', String(c === chip));
          });
          if (titleEl && chip.dataset.title) titleEl.textContent = chip.dataset.title;
          if (metaEl && chip.dataset.meta) metaEl.textContent = chip.dataset.meta;
          if (ctaEl && chip.dataset.href) ctaEl.setAttribute('href', chip.dataset.href);
          if (ctaLabelEl && chip.dataset.cta) ctaLabelEl.textContent = chip.dataset.cta;
        });
      });
    });
  }

  /* ---------- Exit Confirmation Dialog ---------- */
  let exitDialogEl = null;
  let exitConfirmCb = null;
  let exitReturnFocus = null;

  function closeExitDialog(restoreFocus) {
    if (!exitDialogEl || exitDialogEl.hidden) return;
    exitDialogEl.hidden = true;
    setBackgroundInert(exitDialogEl, false);
    if (restoreFocus && exitReturnFocus && typeof exitReturnFocus.focus === 'function') {
      exitReturnFocus.focus();
    }
    exitReturnFocus = null;
  }

  function ensureExitDialog() {
    if (exitDialogEl) return exitDialogEl;
    const dlg = document.createElement('div');
    dlg.className = 'lx-exit-dialog';
    dlg.hidden = true;
    dlg.innerHTML = [
      '<div class="lx-exit-card" role="dialog" aria-modal="true" aria-labelledby="lx-exit-title">',
      '  <h2 id="lx-exit-title">演習を中断してホームに戻りますか？</h2>',
      '  <p>現在の解答の進行状況は破棄されます。そのまま続けることもできます。</p>',
      '  <div class="lx-exit-actions">',
      '    <button type="button" class="lx-foot-next" id="lx-exit-stay">演習を続ける</button>',
      '    <button type="button" class="lx-foot-prev" id="lx-exit-go">ホームへ戻る</button>',
      '  </div>',
      '</div>'
    ].join('\n');
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('#lx-exit-stay')) {
        exitConfirmCb = null;
        closeExitDialog(true);
      } else if (e.target.closest('#lx-exit-go')) {
        const cb = exitConfirmCb;
        exitConfirmCb = null;
        closeExitDialog(false);
        if (typeof cb === 'function') cb();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !dlg.hidden) {
        exitConfirmCb = null;
        closeExitDialog(true);
      }
    });
    document.body.appendChild(dlg);
    exitDialogEl = dlg;
    return exitDialogEl;
  }

  function confirmExit(onConfirm) {
    const dlg = ensureExitDialog();
    exitReturnFocus = document.activeElement;
    exitConfirmCb = onConfirm;
    dlg.hidden = false;
    setBackgroundInert(dlg, true);
    const stayBtn = dlg.querySelector('#lx-exit-stay');
    if (stayBtn) stayBtn.focus();
  }

  /* ---------- Full Feedback Modal (Non-TOEIC Pages) ---------- */
  let fbModalEl = null;
  let fbOpenedAt = 0;
  let fbRating = '';
  let fbPendingId = null;
  let fbReturnFocus = null;
  let fbSending = false;

  function readFbLog() {
    try {
      const v = JSON.parse(localStorage.getItem(FB_LOG_KEY));
      return Array.isArray(v) ? v : [];
    } catch (_) {
      return [];
    }
  }

  function writeFbLog(list) {
    try { localStorage.setItem(FB_LOG_KEY, JSON.stringify(list)); } catch (_) {}
  }

  function checkFbRateLimit() {
    const now = Date.now();
    const log = readFbLog().filter(function (t) { return now - t < 86400000; });
    writeFbLog(log);
    if (log.filter(function (t) { return now - t < 3600000; }).length >= FB_LIMITS.perHour) {
      return '1時間あたりの送信上限に達しました。しばらくしてからお試しください。';
    }
    if (log.length >= FB_LIMITS.perDay) {
      return '本日の送信上限に達しました。明日以降にお試しください。';
    }
    return '';
  }

  function newSubmissionId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  function closeFeedbackModal() {
    if (!fbModalEl || fbModalEl.hidden) return;
    fbModalEl.hidden = true;
    setBackgroundInert(fbModalEl, false);
    if (fbReturnFocus && typeof fbReturnFocus.focus === 'function') {
      fbReturnFocus.focus();
    }
    fbReturnFocus = null;
  }

  function ensureFeedbackModal() {
    if (fbModalEl) return fbModalEl;
    const backdrop = document.createElement('div');
    backdrop.className = 'lx-fb-backdrop';
    backdrop.id = 'lx-fb-backdrop';
    backdrop.hidden = true;
    backdrop.innerHTML = [
      '<div class="lx-fb-dialog" role="dialog" aria-modal="true" aria-labelledby="lx-fb-title" tabindex="-1">',
      '  <form id="lx-fb-form" novalidate>',
      '    <div class="lx-fb-head">',
      '      <div>',
      '        <h2 id="lx-fb-title">ご意見をお聞かせください</h2>',
      '        <p>不具合・誤植の報告や改善アイデアをお送りください。いただいた内容はLexSophiaの改善に役立てます。</p>',
      '      </div>',
      '      <button type="button" class="lx-soon-close" id="lx-fb-close" aria-label="閉じる">×</button>',
      '    </div>',
      '    <div class="lx-fb-field">',
      '      <label class="lx-fb-label" for="lx-fb-type">種類</label>',
      '      <select class="lx-fb-select" id="lx-fb-type" required>',
      '        <option value="">選択してください</option>',
      '        <option value="bug">バグ・不具合</option>',
      '        <option value="question">問題・解説の間違い</option>',
      '        <option value="feature">新機能のアイデア</option>',
      '        <option value="design">デザイン・使いやすさ</option>',
      '        <option value="other">その他のご意見</option>',
      '      </select>',
      '    </div>',
      '    <div class="lx-fb-field">',
      '      <label class="lx-fb-label" for="lx-fb-message">内容</label>',
      '      <textarea class="lx-fb-textarea" id="lx-fb-message" maxlength="2000" required placeholder="例：TEAP Reading の解説や音声、画面表示について気づいた点をお書きください。"></textarea>',
      '      <p class="lx-fb-count" id="lx-fb-count">0 / 2000</p>',
      '    </div>',
      '    <div class="lx-fb-field">',
      '      <span class="lx-fb-label" id="lx-fb-rating-label">LexSophiaの満足度 <small>任意</small></span>',
      '      <div class="lx-fb-stars" role="group" aria-labelledby="lx-fb-rating-label" id="lx-fb-stars">',
      '        <button type="button" class="lx-fb-star" data-v="1" aria-pressed="false" aria-label="満足度1">1</button>',
      '        <button type="button" class="lx-fb-star" data-v="2" aria-pressed="false" aria-label="満足度2">2</button>',
      '        <button type="button" class="lx-fb-star" data-v="3" aria-pressed="false" aria-label="満足度3">3</button>',
      '        <button type="button" class="lx-fb-star" data-v="4" aria-pressed="false" aria-label="満足度4">4</button>',
      '        <button type="button" class="lx-fb-star" data-v="5" aria-pressed="false" aria-label="満足度5">5</button>',
      '      </div>',
      '    </div>',
      '    <div class="lx-fb-field">',
      '      <label class="lx-fb-label" for="lx-fb-email">メールアドレス <small>返信を希望する場合のみ</small></label>',
      '      <input class="lx-fb-input" id="lx-fb-email" type="email" inputmode="email" autocomplete="email" maxlength="254" placeholder="you@example.com">',
      '    </div>',
      '    <div class="lx-fb-hp" aria-hidden="true">',
      '      <label for="lx-fb-website">この欄は空のままにしてください</label>',
      '      <input id="lx-fb-website" type="text" tabindex="-1" autocomplete="new-password" data-lpignore="true" data-1p-ignore>',
      '    </div>',
      '    <p class="lx-fb-error" id="lx-fb-error" role="alert" hidden></p>',
      '    <button type="submit" class="lx-fb-submit" id="lx-fb-submit">送信する</button>',
      '    <p class="lx-fb-note">送信時に、表示中のURL・画面サイズ・ブラウザの種類を不具合調査のために記録します。氏名などの個人情報は入力しないでください（アカウント削除のご連絡の場合のみ、本人確認のため登録メールアドレスをご記入ください）。</p>',
      '  </form>',
      '  <div class="lx-fb-done" id="lx-fb-done" hidden>',
      '    <div class="lx-fb-done__ic" aria-hidden="true">✓</div>',
      '    <h2>フィードバックをありがとうございます！</h2>',
      '    <p>いただいた内容は運営者が確認し、今後の改善に活用します。</p>',
      '    <button type="button" class="lx-foot-prev" id="lx-fb-done-close" style="width:100%">閉じる</button>',
      '  </div>',
      '</div>'
    ].join('\n');

    const form = backdrop.querySelector('#lx-fb-form');
    const doneEl = backdrop.querySelector('#lx-fb-done');
    const errEl = backdrop.querySelector('#lx-fb-error');
    const typeEl = backdrop.querySelector('#lx-fb-type');
    const msgEl = backdrop.querySelector('#lx-fb-message');
    const emailEl = backdrop.querySelector('#lx-fb-email');
    const hpEl = backdrop.querySelector('#lx-fb-website');
    const countEl = backdrop.querySelector('#lx-fb-count');
    const submitBtn = backdrop.querySelector('#lx-fb-submit');

    function showErr(text) {
      errEl.textContent = text;
      errEl.hidden = false;
    }

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop || e.target.closest('#lx-fb-close') || e.target.closest('#lx-fb-done-close')) {
        closeFeedbackModal();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !backdrop.hidden) closeFeedbackModal();
    });

    msgEl.addEventListener('input', function () {
      const n = msgEl.value.length;
      countEl.textContent = n + ' / ' + FB_LIMITS.maxLength;
      countEl.classList.toggle('is-over', n > FB_LIMITS.maxLength);
    });

    backdrop.querySelectorAll('#lx-fb-stars .lx-fb-star').forEach(function (btn) {
      btn.addEventListener('click', function () {
        fbRating = fbRating === btn.dataset.v ? '' : btn.dataset.v;
        backdrop.querySelectorAll('#lx-fb-stars .lx-fb-star').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b.dataset.v === fbRating));
        });
      });
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (fbSending) return;
      errEl.hidden = true;

      const type = typeEl.value;
      const message = msgEl.value.trim();
      const email = emailEl.value.trim();

      if (hpEl.value) {
        form.hidden = true;
        doneEl.hidden = false;
        return;
      }
      if (FB_TYPES.indexOf(type) === -1) {
        showErr('種類を選択してください。');
        typeEl.focus();
        return;
      }
      if (!message) {
        showErr('内容を入力してください。');
        msgEl.focus();
        return;
      }
      if (message.length > FB_LIMITS.maxLength) {
        showErr('内容は' + FB_LIMITS.maxLength + '文字以内でご入力ください。');
        msgEl.focus();
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showErr('メールアドレスの形式をご確認ください。');
        emailEl.focus();
        return;
      }
      if (Date.now() - fbOpenedAt < FB_LIMITS.minFillMs) {
        showErr('送信が早すぎます。内容をご確認のうえ、もう一度お試しください。');
        return;
      }
      const limited = checkFbRateLimit();
      if (limited) {
        showErr(limited);
        return;
      }

      if (!fbPendingId) fbPendingId = newSubmissionId();

      const payload = {
        submissionId: fbPendingId,
        type: type,
        message: message,
        rating: fbRating,
        email: email,
        website: hpEl.value,
        page: window.location.pathname + window.location.hash,
        screen: getActiveExam() || 'shell',
        viewport: window.innerWidth + 'x' + window.innerHeight,
        userAgent: navigator.userAgent.slice(0, 300)
      };

      fbSending = true;
      submitBtn.disabled = true;
      submitBtn.textContent = '送信中…';
      try {
        const body = JSON.stringify(payload);
        let res = null;
        let data = null;
        let opaque = false;
        try {
          res = await fetch(FEEDBACK_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: body,
            redirect: 'follow'
          });
          try { data = await res.json(); } catch (_) { data = null; }
        } catch (_) {
          await fetch(FEEDBACK_ENDPOINT, { method: 'POST', mode: 'no-cors', body: body });
          opaque = true;
        }
        if (!opaque && (!res.ok || !data || data.ok !== true)) {
          const reason = data && data.error === 'rate_limited'
            ? 'ただいま送信が集中しています。少し時間をおいてお試しください。'
            : '送信できませんでした。時間をおいてもう一度お試しください。';
          throw new Error(reason);
        }
        const log = readFbLog();
        log.push(Date.now());
        writeFbLog(log);
        fbPendingId = null;
        form.hidden = true;
        doneEl.hidden = false;
        const doneBtn = backdrop.querySelector('#lx-fb-done-close');
        if (doneBtn) doneBtn.focus();
      } catch (err) {
        showErr(err && err.message && /[ぁ-ん]/.test(err.message)
          ? err.message
          : '通信エラーが発生しました。接続を確認して、もう一度お試しください。');
      } finally {
        fbSending = false;
        submitBtn.disabled = false;
        submitBtn.textContent = '送信する';
      }
    });

    document.body.appendChild(backdrop);
    fbModalEl = backdrop;
    return fbModalEl;
  }

  function openFeedbackModal() {
    const backdrop = ensureFeedbackModal();
    fbReturnFocus = document.activeElement;
    const form = backdrop.querySelector('#lx-fb-form');
    const doneEl = backdrop.querySelector('#lx-fb-done');
    const errEl = backdrop.querySelector('#lx-fb-error');
    const countEl = backdrop.querySelector('#lx-fb-count');
    if (doneEl && !doneEl.hidden) {
      doneEl.hidden = true;
      if (form) {
        form.hidden = false;
        form.reset();
      }
      fbRating = '';
      backdrop.querySelectorAll('#lx-fb-stars .lx-fb-star').forEach(function (b) {
        b.setAttribute('aria-pressed', 'false');
      });
      if (countEl) {
        countEl.textContent = '0 / ' + FB_LIMITS.maxLength;
        countEl.classList.remove('is-over');
      }
      fbPendingId = null;
    }
    if (errEl) errEl.hidden = true;
    fbOpenedAt = Date.now();
    backdrop.hidden = false;
    setBackgroundInert(backdrop, true);
    const dlg = backdrop.querySelector('.lx-fb-dialog');
    if (dlg) dlg.focus();
  }

  function openFeedbackEntry() {
    const toeicOverlay = document.getElementById('fb-overlay');
    const toeicFootBtn = document.getElementById('btn-foot-feedback');
    const toeicFab = document.getElementById('fb-fab');
    if (toeicOverlay && (toeicFootBtn || toeicFab)) {
      (toeicFootBtn || toeicFab).click();
      return;
    }
    openFeedbackModal();
  }

  function mountFeedbackFab() {
    if (document.getElementById('fb-fab')) return;
    if (!document.body || !document.body.classList.contains('lx-hub-body')) return;
    if (document.querySelector('.lx-fb-fab')) return;
    const fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'lx-fb-fab';
    fab.setAttribute('aria-haspopup', 'dialog');
    fab.setAttribute('aria-label', 'フィードバック');
    fab.innerHTML = '<span>フィードバック</span>';
    fab.addEventListener('click', openFeedbackModal);
    document.body.appendChild(fab);
  }

  /* ---------- Mobile Navigation Burger & Drawer ---------- */
  let drawerBackdropEl = null;
  let drawerReturnFocus = null;
  let activeBurgerBtn = null;

  function closeMobileDrawer(restoreFocus) {
    if (!drawerBackdropEl || drawerBackdropEl.hidden) return;
    drawerBackdropEl.hidden = true;
    setBackgroundInert(drawerBackdropEl, false);
    if (activeBurgerBtn) activeBurgerBtn.setAttribute('aria-expanded', 'false');
    if (restoreFocus && drawerReturnFocus && typeof drawerReturnFocus.focus === 'function') {
      drawerReturnFocus.focus();
    }
    drawerReturnFocus = null;
  }

  function ensureMobileDrawer() {
    if (drawerBackdropEl) return drawerBackdropEl;
    const bd = document.createElement('div');
    bd.className = 'lx-drawer-backdrop';
    bd.id = 'lx-mobile-drawer';
    bd.hidden = true;
    bd.innerHTML = [
      '<div class="lx-drawer" role="dialog" aria-modal="true" aria-labelledby="lx-drawer-title" tabindex="-1">',
      '  <div class="lx-drawer__head">',
      '    <h2 class="lx-drawer__title" id="lx-drawer-title">LexSophia メニュー</h2>',
      '    <button type="button" class="lx-drawer__close" id="lx-drawer-close" aria-label="メニューを閉じる">×</button>',
      '  </div>',
      '  <div id="lx-drawer-body"></div>',
      '</div>'
    ].join('\n');

    bd.addEventListener('click', function (e) {
      if (e.target === bd || e.target.closest('#lx-drawer-close')) {
        closeMobileDrawer(true);
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !bd.hidden) closeMobileDrawer(true);
    });
    document.body.appendChild(bd);
    drawerBackdropEl = bd;
    return drawerBackdropEl;
  }

  function openMobileDrawer(headerNav, burgerBtn) {
    const bd = ensureMobileDrawer();
    const bodyEl = bd.querySelector('#lx-drawer-body');
    const activeExam = getActiveExam();
    drawerReturnFocus = document.activeElement;
    activeBurgerBtn = burgerBtn;

    const seenHrefs = new Set();
    const pageItems = [];
    Array.prototype.forEach.call(headerNav.children, function (el) {
      if (el.classList.contains('lx-nav-burger')) return;
      if (el.tagName === 'A') {
        const href = el.getAttribute('href') || '#';
        seenHrefs.add(href);
        const isPrimary = el.classList.contains('cta') || el.classList.contains('lx-brand-cta');
        pageItems.push({ kind: 'link', href: href, label: (el.textContent || '').trim(), primary: isPrimary });
      } else if (el.tagName === 'BUTTON') {
        const isPrimary = el.classList.contains('brand-cta');
        pageItems.push({ kind: 'button', target: el, label: (el.textContent || '').trim(), primary: isPrimary });
      }
    });

    const frag = document.createDocumentFragment();

    if (pageItems.length) {
      const sec1 = document.createElement('div');
      sec1.innerHTML = '<p class="lx-drawer__label">このページのメニュー</p>';
      const list1 = document.createElement('div');
      list1.className = 'lx-drawer__links';
      pageItems.forEach(function (it) {
        if (it.kind === 'link') {
          const a = document.createElement('a');
          a.className = 'lx-drawer__link' + (it.primary ? ' is-primary' : '');
          a.href = it.href;
          a.innerHTML = '<span>' + escHtml(it.label) + '</span><span aria-hidden="true">→</span>';
          a.addEventListener('click', function () {
            closeMobileDrawer(false);
          });
          list1.appendChild(a);
        } else {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'lx-drawer__link' + (it.primary ? ' is-primary' : '');
          btn.innerHTML = '<span>' + escHtml(it.label) + '</span><span aria-hidden="true">→</span>';
          btn.addEventListener('click', function () {
            closeMobileDrawer(false);
            it.target.click();
          });
          list1.appendChild(btn);
        }
      });
      sec1.appendChild(list1);
      frag.appendChild(sec1);
    }

    const sec2 = document.createElement('div');
    sec2.style.marginTop = pageItems.length ? '16px' : '0';
    sec2.innerHTML = '<p class="lx-drawer__label">試験を切り替え</p>';
    const examGrid = document.createElement('div');
    examGrid.className = 'lx-drawer__exams';
    EXAMS.forEach(function (ex) {
      const isAct = ex.id === activeExam;
      const a = document.createElement('a');
      a.className = 'lx-drawer__exam' + (isAct ? ' is-active' : '');
      a.setAttribute('data-pill', ex.id);
      a.href = ex.href;
      if (isAct) a.setAttribute('aria-current', 'page');
      a.innerHTML = '<span class="lx-exam-pill__dot" aria-hidden="true"></span>' + escHtml(ex.label);
      a.addEventListener('click', function () { closeMobileDrawer(false); });
      examGrid.appendChild(a);
    });
    sec2.appendChild(examGrid);
    frag.appendChild(sec2);

    const sec3 = document.createElement('div');
    sec3.style.marginTop = '16px';
    sec3.innerHTML = '<p class="lx-drawer__label">学習ツール・サポート</p>';
    const list3 = document.createElement('div');
    list3.className = 'lx-drawer__links';

    [
      { href: '/dashboard/', label: 'マイ学習ダッシュボード' },
      { href: '/toeic-eiken-ielts/', label: '4試験スコア換算シミュレーター' }
    ].forEach(function (util) {
      if (seenHrefs.has(util.href)) return;
      const a = document.createElement('a');
      a.className = 'lx-drawer__link';
      a.href = util.href;
      a.innerHTML = '<span>' + escHtml(util.label) + '</span><span aria-hidden="true">→</span>';
      a.addEventListener('click', function () { closeMobileDrawer(false); });
      list3.appendChild(a);
    });

    const fbBtn = document.createElement('button');
    fbBtn.type = 'button';
    fbBtn.className = 'lx-drawer__link';
    fbBtn.innerHTML = '<span>フィードバック</span><span aria-hidden="true">↗</span>';
    fbBtn.addEventListener('click', function () {
      closeMobileDrawer(false);
      openFeedbackEntry();
    });
    list3.appendChild(fbBtn);

    sec3.appendChild(list3);
    frag.appendChild(sec3);

    bodyEl.innerHTML = '';
    bodyEl.appendChild(frag);
    bd.hidden = false;
    burgerBtn.setAttribute('aria-expanded', 'true');
    setBackgroundInert(bd, true);
    const closeBtn = bd.querySelector('#lx-drawer-close');
    if (closeBtn) closeBtn.focus();
  }

  function mountMobileNav() {
    const headerNav = document.querySelector('.brandbar .brand-nav, .lx-brandbar .lx-brand-nav, .site-header nav, body > header nav');
    if (!headerNav || headerNav.querySelector('.lx-nav-burger')) return;
    const burger = document.createElement('button');
    burger.type = 'button';
    burger.className = 'lx-nav-burger';
    burger.setAttribute('aria-label', 'メニューを開く');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-controls', 'lx-mobile-drawer');
    burger.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    burger.addEventListener('click', function () {
      openMobileDrawer(headerNav, burger);
    });
    headerNav.appendChild(burger);
  }

  /* ---------- Subpage Back Link & Auto TOC ---------- */
  function enhanceSubpageBackLink() {
    if (!document.body || document.body.classList.contains('lx-hub-body')) return;
    const crumb = document.querySelector('main .breadcrumb');
    if (!crumb || document.querySelector('.lx-subpage-back')) return;
    const path = window.location.pathname || '';
    let href = null;
    let label = null;
    if (path.indexOf('/teap/') === 0 && path !== '/teap/' && path !== '/teap/index.html') {
      href = '/teap/';
      label = '← TEAPトップ';
    } else if (path.indexOf('/eiken/') === 0 && path !== '/eiken/' && path !== '/eiken/index.html') {
      href = '/eiken/';
      label = '← 英検トップ';
    } else if (path.indexOf('/ielts/') === 0 && path !== '/ielts/' && path !== '/ielts/index.html') {
      href = '/ielts/';
      label = '← IELTSトップ';
    }
    if (!href) return;
    const wrap = document.createElement('div');
    wrap.className = 'lx-subpage-bar';
    crumb.parentNode.insertBefore(wrap, crumb);
    wrap.appendChild(crumb);
    const a = document.createElement('a');
    a.className = 'lx-subpage-back';
    a.href = href;
    a.textContent = label;
    wrap.appendChild(a);
  }

  function mountArticleToc() {
    if (!document.body || document.body.classList.contains('lx-hub-body')) return;
    if (document.querySelector('.teap-app') || document.querySelector('.lx-toc')) return;
    const main = document.querySelector('main.container');
    if (!main) return;
    const sections = Array.prototype.slice.call(main.querySelectorAll(':scope > section.section'));
    const headings = [];
    sections.forEach(function (sec, idx) {
      const h2 = sec.querySelector(':scope > h2');
      if (!h2) return;
      const text = (h2.textContent || '').trim();
      if (!text) return;
      if (!h2.id) h2.id = 'sec-' + (idx + 1);
      headings.push({ id: h2.id, text: text });
    });
    if (headings.length < 3) return;

    const nav = document.createElement('nav');
    nav.className = 'lx-toc';
    nav.setAttribute('aria-label', 'この記事の目次');
    const title = document.createElement('p');
    title.className = 'lx-toc__title';
    title.textContent = 'この記事の目次';
    nav.appendChild(title);

    const ol = document.createElement('ol');
    ol.className = 'lx-toc__list';
    headings.forEach(function (item) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = '#' + item.id;
      link.textContent = item.text;
      li.appendChild(link);
      ol.appendChild(li);
    });
    nav.appendChild(ol);
    main.insertBefore(nav, sections[0]);
  }

  /* ---------- Static SEO Practice Enhancer & Part 6/7 Split View ---------- */
  function recordStaticToeicSession(skill, title, correct, total) {
    const acc = total ? Math.round((correct / total) * 100) : 0;
    if (window.LexSophiaProgress && typeof window.LexSophiaProgress.recordSession === 'function') {
      window.LexSophiaProgress.recordSession({
        exam: 'toeic',
        skill: skill,
        mode: 'static-practice',
        title: title,
        correct: correct,
        total: total,
        acc: acc
      });
      return;
    }
    try {
      const key = 'lexsophia_progress_v1';
      const raw = JSON.parse(localStorage.getItem(key) || 'null') || {};
      const d = new Date();
      const today = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const yd = new Date(d.getTime());
      yd.setDate(yd.getDate() - 1);
      const yest = yd.getFullYear() + '-' + String(yd.getMonth() + 1).padStart(2, '0') + '-' + String(yd.getDate()).padStart(2, '0');
      const streak = Object.assign({ count: 0, lastDate: null }, raw.streak || {});
      if (streak.lastDate !== today) {
        streak.count = streak.lastDate === yest ? (streak.count || 0) + 1 : 1;
        streak.lastDate = today;
      }
      const sessions = Array.isArray(raw.sessions) ? raw.sessions : [];
      sessions.unshift({
        id: 'toeic-' + skill + '-' + Date.now(),
        exam: 'toeic',
        skill: skill,
        mode: 'static-practice',
        title: title,
        correct: correct,
        total: total,
        acc: acc,
        weakestPart: null,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem(key, JSON.stringify({
        version: 1,
        updatedAt: new Date().toISOString(),
        streak: streak,
        sessions: sessions.slice(0, 120),
        drafts: raw.drafts && typeof raw.drafts === 'object' ? raw.drafts : {},
        weakItems: raw.weakItems && typeof raw.weakItems === 'object' ? raw.weakItems : {}
      }));
    } catch (_) {}
  }

  function resolvePracticeAnswers(form, fieldsets) {
    if (form.dataset && form.dataset.answers) {
      try {
        const parsed = JSON.parse(form.dataset.answers);
        if (Array.isArray(parsed) && parsed.length === fieldsets.length) return parsed;
      } catch (_) {}
    }
    const letters = { A: 0, B: 1, C: 2, D: 3 };
    const extracted = fieldsets.map(function (fs) {
      const card = fs.closest('article.q');
      const det = card ? card.querySelector('details.answer') : null;
      const txt = det ? (det.textContent || '') : '';
      const m = txt.match(/正解[：:]\s*\(?([A-D])\)?/);
      return m ? letters[m[1]] : -1;
    });
    if (extracted.every(function (v) { return v >= 0; })) return extracted;
    return null;
  }

  function enhanceStaticPractice() {
    const form = document.querySelector('form#practice-form, form#listening-form');
    if (!form || form.dataset.lxEnhanced === '1') return;
    form.dataset.lxEnhanced = '1';

    const path = window.location.pathname || '';
    const section = form.closest('section#practice');
    if (/^\/toeic-part[67]-/.test(path) && section) {
      const prev = form.previousElementSibling;
      if (prev && prev.matches('article.card')) {
        const tabs = document.createElement('div');
        tabs.className = 'lx-seo-tabs';
        tabs.setAttribute('role', 'tablist');
        tabs.setAttribute('aria-label', '本文と設問の切替');
        tabs.innerHTML =
          '<button type="button" class="teap-mobile-tab is-active" data-seo-tab="passage" role="tab" aria-selected="true">本文を見る</button>' +
          '<button type="button" class="teap-mobile-tab" data-seo-tab="question" role="tab" aria-selected="false">設問を解く</button>';

        const split = document.createElement('div');
        split.className = 'lx-seo-split';
        split.setAttribute('data-seo-view', 'passage');

        const qWrap = document.createElement('div');
        qWrap.className = 'lx-seo-split__questions';

        prev.classList.add('lx-seo-split__passage');
        section.insertBefore(tabs, prev);
        section.insertBefore(split, prev);
        split.appendChild(prev);
        qWrap.appendChild(form);
        split.appendChild(qWrap);

        tabs.querySelectorAll('[data-seo-tab]').forEach(function (tabBtn) {
          tabBtn.addEventListener('click', function () {
            const target = tabBtn.getAttribute('data-seo-tab');
            split.setAttribute('data-seo-view', target);
            tabs.querySelectorAll('[data-seo-tab]').forEach(function (b) {
              const on = b === tabBtn;
              b.classList.toggle('is-active', on);
              b.setAttribute('aria-selected', String(on));
            });
          });
        });
      }
    }

    const fieldsets = Array.prototype.slice.call(form.querySelectorAll('fieldset'));
    const answers = resolvePracticeAnswers(form, fieldsets);
    if (!answers || !fieldsets.length) return;

    const resultEl = document.getElementById('practice-result');

    function clearVisualGrades() {
      form.querySelectorAll('.choice.is-correct, .choice.is-wrong').forEach(function (lbl) {
        lbl.classList.remove('is-correct', 'is-wrong');
      });
      form.querySelectorAll('.q-status-pill').forEach(function (pill) {
        pill.remove();
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();

      const playingAudioBtn = form.querySelector('.seo-audio-btn[data-playing="true"]');
      if (playingAudioBtn) playingAudioBtn.click();

      const data = new FormData(form);
      let answeredCount = 0;
      fieldsets.forEach(function (_, i) {
        if (data.has('q' + i)) answeredCount++;
      });

      if (answeredCount === 0) {
        if (resultEl) {
          resultEl.textContent = 'まずは1問以上選択してから採点してください。';
          resultEl.focus();
        }
        const firstInput = form.querySelector('[name="q0"]');
        if (firstInput) firstInput.focus();
        return;
      }

      clearVisualGrades();

      let correct = 0;
      const missed = [];
      const unanswered = [];

      fieldsets.forEach(function (fs, i) {
        const expected = answers[i];
        const rawVal = data.get('q' + i);
        const hasVal = rawVal !== null && rawVal !== '';
        const chosen = hasVal ? Number(rawVal) : -1;
        const isOk = hasVal && chosen === expected;
        const choices = Array.prototype.slice.call(fs.querySelectorAll('.choice'));

        choices.forEach(function (lbl, idx) {
          if (idx === expected) lbl.classList.add('is-correct');
          else if (hasVal && idx === chosen) lbl.classList.add('is-wrong');
        });

        const card = fs.closest('article.q');
        const pillHost = (card && card.querySelectorAll('fieldset').length > 1)
          ? fs.querySelector('legend')
          : ((card && card.querySelector(':scope > .small')) || fs.querySelector('legend'));
        if (pillHost) {
          const pill = document.createElement('span');
          pill.className = 'q-status-pill ' + (isOk ? 'is-ok' : 'is-miss');
          if (isOk) {
            pill.textContent = '◎ 正解';
          } else if (!hasVal) {
            pill.textContent = '未回答';
          } else {
            pill.textContent = '✕ 不正解';
          }
          pillHost.appendChild(pill);
        }

        if (isOk) {
          correct++;
        } else {
          if (hasVal) missed.push(i + 1);
          else unanswered.push(i + 1);
          if (card) {
            const det = card.querySelector('details.answer');
            if (det) det.open = true;
          }
        }
      });

      const total = fieldsets.length;
      const pct = Math.round((correct / Math.max(1, total)) * 100);
      const summaryParts = [correct + ' / ' + total + '問正解（正答率 ' + pct + '%）。'];
      if (missed.length) summaryParts.push('不正解：Q' + missed.join('・') + '。');
      if (unanswered.length) summaryParts.push('未回答：Q' + unanswered.join('・') + '。');
      if (!missed.length && !unanswered.length) summaryParts.push('全問正解です！');

      if (resultEl) {
        resultEl.innerHTML = '';
        const txtSpan = document.createElement('span');
        txtSpan.style.flex = '1';
        txtSpan.textContent = summaryParts.join(' ');
        resultEl.appendChild(txtSpan);

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'lx-tool-pill lx-seo-result-actions';
        const allDetails = Array.prototype.slice.call(form.querySelectorAll('details.answer'));
        const allCurrentlyOpen = allDetails.length > 0 && allDetails.every(function (d) { return d.open; });
        toggleBtn.textContent = allCurrentlyOpen ? '解説をすべて閉じる' : '解説をすべて開く';
        toggleBtn.addEventListener('click', function () {
          const anyClosed = allDetails.some(function (d) { return !d.open; });
          allDetails.forEach(function (d) { d.open = anyClosed; });
          toggleBtn.textContent = anyClosed ? '解説をすべて閉じる' : '解説をすべて開く';
        });
        resultEl.appendChild(toggleBtn);
        resultEl.focus();
      }

      const pageTitle = (document.title || 'TOEIC練習問題').split('｜')[0].trim();
      const skill = form.id === 'listening-form' ? 'listening' : 'reading';
      recordStaticToeicSession(skill, pageTitle, correct, total);
    }, true);

    form.addEventListener('reset', function () {
      clearVisualGrades();
      if (resultEl) resultEl.innerHTML = '';
      form.querySelectorAll('details.answer').forEach(function (d) { d.open = false; });
    });
  }

  window.LexSophiaShell = {
    confirmExit: confirmExit,
    openFeedback: openFeedbackEntry
  };

  function init() {
    mountExamBars();
    initCommandBoxes();
    mountMobileNav();
    mountFeedbackFab();
    enhanceSubpageBackLink();
    mountArticleToc();
    enhanceStaticPractice();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
