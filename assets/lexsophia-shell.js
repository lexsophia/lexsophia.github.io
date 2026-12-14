/* ============================================================
   LexSophia Shared Multi-Exam Shell Controller
   - Top Page/Exam Action Header + Bottom Exam Switcher Pills (TOEIC | TEAP | 英検 | IELTS)
   - Unified Shared Footer (with Privacy Policy & Terms across all pages)
   - Mobile Navigation Burger & Drawer + inert Accessibility Support
   - Full Feedback Form Modal (works across all non-TOEIC pages)
   - Static SEO Practice Grading, Draft Resume, SPA Schema & Cloud Sync
   ============================================================ */
(function () {
  'use strict';

  const EXAMS = [
    { id: 'toeic', label: 'TOEIC', href: '/', status: 'live' },
    { id: 'teap', label: 'TEAP', href: '/teap/', status: 'live' },
    { id: 'eiken', label: '英検', href: '/eiken/', status: 'live' },
    { id: 'ielts', label: 'IELTS', href: '/ielts/', status: 'live' }
  ];

  const SUPABASE_URL = 'https://jbkezofgisyspgfsgtpi.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impia2V6b2ZnaXN5c3BnZnNndHBpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ1Mzg5NjgsImV4cCI6MjExMDExNDk2OH0.IWBm7tBOIwKNBnlzcdipAzqNhCAw8kafXjQ-i4Cd7dI';
  const SUPABASE_TOKEN_KEY = 'sb-jbkezofgisyspgfsgtpi-auth-token';

  const FEEDBACK_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxiEHd4hZIC8GllCcmaIzmaapcmTzaBJaZb-z_dc8uP17n5FRI1T1osHupXKHiifBRy6A/exec';
  const FB_LOG_KEY = 'lexsophia.feedback.log.v1';
  const FB_LIMITS = { minFillMs: 3000, perHour: 3, perDay: 10, maxLength: 2000 };
  const FB_TYPES = ['bug', 'question', 'feature', 'design', 'other'];

  const LAST_ACTIVITY_KEY = 'lexsophia.lastActivity.v1';
  const STATIC_DRAFT_KEY = 'lexsophia.staticDraft.v1';

  function escHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizePath(p) {
    if (!p) return '/';
    const clean = String(p).split('#')[0].split('?')[0].replace(/\/index\.html$/, '/');
    return clean.endsWith('/') ? clean : clean + '/';
  }

  function getStoredAuthSession() {
    try {
      const raw = localStorage.getItem(SUPABASE_TOKEN_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      const sess = (parsed && parsed.currentSession) ? parsed.currentSession : parsed;
      if (!sess || !sess.access_token || !sess.user || !sess.user.id) return null;
      if (sess.expires_at && Number(sess.expires_at) * 1000 < Date.now() - 60000) return null;
      const meta = sess.user.user_metadata || {};
      const name = meta.full_name || meta.name || (sess.user.email ? sess.user.email.split('@')[0] : 'アカウント');
      return {
        accessToken: sess.access_token,
        userId: sess.user.id,
        email: sess.user.email || '',
        label: String(name).length > 14 ? String(name).slice(0, 13) + '…' : String(name)
      };
    } catch (_) {
      return null;
    }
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

  /* ---------- Exam Switcher Bars (Bottom Pill Bar, Zero-CLS in-place sync) ---------- */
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
    bars.forEach(function (b) {
      if (b.dataset.lxPillBound) return;
      b.dataset.lxPillBound = '1';
      b.addEventListener('click', function (ev) {
        const pill = ev.target && ev.target.closest('a.lx-exam-pill[data-pill]');
        if (!pill || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
        b.querySelectorAll('.lx-exam-pill').forEach(function (p) {
          p.classList.toggle('is-active', p === pill);
        });
      });
    });
  }

  /* ---------- Unified Shared Footer Component ---------- */
  function mountUnifiedFooter() {
    if (!document.body) return;
    const isTopSpa = !!(document.getElementById('home') && document.querySelector('.home-foot'));
    if (isTopSpa) {
      const homeFoot = document.querySelector('.home-foot');
      const linksBox = homeFoot && homeFoot.querySelector('.home-foot-links');
      if (linksBox && !linksBox.dataset.lxUnified) {
        linksBox.dataset.lxUnified = '1';
        const authBtn = document.getElementById('btn-foot-auth');
        const fbBtn = document.getElementById('btn-foot-feedback');
        linksBox.innerHTML = [
          '<a href="/">TOEICトップ</a>',
          '<a href="/admissions/">大学入試逆引き</a>',
          '<a href="/shukatsu-toeic/">就活TOEIC逆引き</a>',
          '<a href="/vocab/">英単語力チェック</a>',
          '<a href="/tools/">無料ツール一覧</a>',
          '<a href="/toeic-eiken-ielts/">4試験スコア換算</a>',
          '<a href="/practice/">問題集一覧</a>',
          '<a href="/teap/">TEAP対策</a>',
          '<a href="/eiken/">英検対策</a>',
          '<a href="/ielts/">IELTS対策</a>',
          '<a href="/dashboard/">マイ学習ダッシュボード</a>',
          '<a href="/about/">LexSophia について</a>',
          '<a href="/faq/">よくある質問</a>',
          '<a href="/privacy/">プライバシーポリシー</a>',
          '<a href="/privacy/#terms">利用規約・免責事項</a>'
        ].join('');
        if (authBtn) linksBox.appendChild(authBtn);
        if (fbBtn) linksBox.appendChild(fbBtn);
      }
      return;
    }

    const foot = document.querySelector('body > footer, .lx-hub-footer');
    if (!foot || foot.dataset.lxUnified) return;
    foot.dataset.lxUnified = '1';

    const noteLines = [];
    Array.prototype.forEach.call(foot.querySelectorAll('p'), function (p) {
      if (p.classList.contains('lx-hub-footer__brand') || p.classList.contains('lx-hub-footer__copy')) return;
      if (p.querySelector('a[href="/privacy/"]')) return;
      const txt = (p.textContent || '').trim();
      if (txt && txt.indexOf('©') !== 0) noteLines.push(txt);
    });
    if (!noteLines.length) {
      noteLines.push('本サイトはLexSophiaが独自に制作した非公式の英語学習プラットフォームであり、各試験の実施団体による承認・公認を受けたものではありません。');
    }

    foot.className = 'lx-shared-footer';
    foot.innerHTML = [
      '<p class="lx-shared-footer__brand">LexSophia<span>Lexicon × Sophia</span></p>',
      '<nav class="lx-shared-footer__nav" aria-label="サイト全体のリンク">',
      '  <a href="/">TOEICトップ</a>',
      '  <a href="/admissions/">大学入試逆引き</a>',
      '  <a href="/shukatsu-toeic/">就活TOEIC逆引き</a>',
      '  <a href="/vocab/">英単語力チェック</a>',
      '  <a href="/tools/">無料ツール一覧</a>',
      '  <a href="/toeic-eiken-ielts/">4試験スコア換算</a>',
      '  <a href="/practice/">問題集一覧</a>',
      '  <a href="/teap/">TEAP対策</a>',
      '  <a href="/eiken/">英検対策</a>',
      '  <a href="/ielts/">IELTS対策</a>',
      '  <a href="/dashboard/">マイ学習ダッシュボード</a>',
      '</nav>',
      '<div class="lx-shared-footer__legal">',
      '  <a href="/about/">LexSophia について</a>',
      '  <a href="/faq/">よくある質問</a>',
      '  <a href="/privacy/">プライバシーポリシー</a>',
      '  <a href="/privacy/#terms">利用規約・免責事項</a>',
      '  <a href="/#auth">アカウント・データ同期</a>',
      '  <button type="button" data-lx-footer-fb>フィードバック</button>',
      '</div>',
      '<div class="lx-shared-footer__notes">' +
        noteLines.map(function (t) { return '<p>' + escHtml(t) + '</p>'; }).join('') +
      '</div>',
      '<p class="lx-shared-footer__copy">© 2026 LexSophia</p>'
    ].join('\n');

    const fbBtn = foot.querySelector('[data-lx-footer-fb]');
    if (fbBtn) fbBtn.addEventListener('click', openFeedbackEntry);
  }

  function initCommandBoxes() {
    document.querySelectorAll('[data-lx-command-box]').forEach(function (box) {
      const titleEl = box.querySelector('[data-lx-cmd-title]');
      const metaEl = box.querySelector('[data-lx-cmd-meta]');
      const summaryEl = box.querySelector('[data-lx-cmd-summary]');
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
          if (summaryEl && (chip.dataset.summary || chip.dataset.meta)) {
            summaryEl.textContent = chip.dataset.summary || chip.dataset.meta;
          }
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
      '      <textarea class="lx-fb-textarea" id="lx-fb-message" maxlength="2000" required placeholder="例：解説や音声、画面表示について気づいた点をお書きください。"></textarea>',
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
    if (!document.body) return;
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
    const isTopSpa = !!(document.getElementById('home') && document.getElementById('btn-auth-nav'));
    const authSess = getStoredAuthSession();
    drawerReturnFocus = document.activeElement;
    activeBurgerBtn = burgerBtn;

    const frag = document.createDocumentFragment();

    // 1. This page's own header menu (自己分析・学習記録・Part別練習 など)
    const list1 = document.createElement('div');
    list1.className = 'lx-drawer__links';
    Array.prototype.forEach.call(headerNav.children, function (el) {
      if (el.classList.contains('lx-nav-burger')) return;
      if (el.id === 'btn-auth-nav') return;
      const label = (el.textContent || '').trim();
      if (!label) return;
      const isPrimary = el.classList.contains('cta') || el.classList.contains('lx-brand-cta') || el.classList.contains('brand-cta');
      if (el.tagName === 'A') {
        const a = document.createElement('a');
        a.className = 'lx-drawer__link' + (isPrimary ? ' is-primary' : '');
        a.href = el.getAttribute('href') || '#';
        a.innerHTML = '<span>' + escHtml(label) + '</span><span aria-hidden="true">→</span>';
        a.addEventListener('click', function () { closeMobileDrawer(false); });
        list1.appendChild(a);
      } else if (el.tagName === 'BUTTON') {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'lx-drawer__link' + (isPrimary ? ' is-primary' : '');
        b.innerHTML = '<span>' + escHtml(label) + '</span><span aria-hidden="true">→</span>';
        b.addEventListener('click', function () { closeMobileDrawer(false); el.click(); });
        list1.appendChild(b);
      }
    });
    if (list1.children.length) {
      const sec1 = document.createElement('div');
      sec1.innerHTML = '<p class="lx-drawer__label">このページのメニュー</p>';
      sec1.appendChild(list1);
      frag.appendChild(sec1);
    }

    // 2. Exam Switcher
    const sec2 = document.createElement('div');
    sec2.style.marginTop = '16px';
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

    // 2.5 Popular SS/S Tools & Calculators
    const secTools = document.createElement('div');
    secTools.style.marginTop = '16px';
    secTools.innerHTML = '<p class="lx-drawer__label">人気の診断・計算ツール</p>';
    const listTools = document.createElement('div');
    listTools.className = 'lx-drawer__links';
    [
      { href: '/admissions/', label: '大学入試 英語資格 逆引き検索' },
      { href: '/shukatsu-toeic/', label: '就活TOEIC 企業・業界 逆引き検索' },
      { href: '/vocab/', label: '英単語力チェック（30問・語彙数測定）' },
      { href: '/toeic-score-calculator/', label: 'TOEIC スコア換算シミュレーター' },
      { href: '/toeic-percentile/', label: 'TOEIC 上位何％診断' },
      { href: '/toeic-study-hours/', label: '勉強時間シミュレーター' },
      { href: '/score-gap/', label: 'CEFR・大学基準 不足点診断' },
      { href: '/tools/', label: '無料ツール・診断一覧（全20種）' }
    ].forEach(function (tool) {
      const a = document.createElement('a');
      a.className = 'lx-drawer__link';
      a.href = tool.href;
      a.innerHTML = '<span>' + escHtml(tool.label) + '</span><span aria-hidden="true">→</span>';
      a.addEventListener('click', function () { closeMobileDrawer(false); });
      listTools.appendChild(a);
    });
    secTools.appendChild(listTools);
    frag.appendChild(secTools);

    // 3. Global Learning Records, Analytics & Login
    const sec3 = document.createElement('div');
    sec3.style.marginTop = '16px';
    sec3.innerHTML = '<p class="lx-drawer__label">学習記録・アカウント</p>';
    const list3 = document.createElement('div');
    list3.className = 'lx-drawer__links';

    [
      { href: isTopSpa ? '#analytics' : '/#analytics', label: '自己分析・学習カルテ' },
      { href: '/study-planner/', label: 'TOEIC 学習プランナー' },
      { href: '/dashboard/', label: 'マイ学習ダッシュボード' },
      { href: '/toeic-eiken-ielts/', label: '4試験スコア換算シミュレーター' }
    ].forEach(function (util) {
      const a = document.createElement('a');
      a.className = 'lx-drawer__link';
      a.href = util.href;
      a.innerHTML = '<span>' + escHtml(util.label) + '</span><span aria-hidden="true">→</span>';
      a.addEventListener('click', function () { closeMobileDrawer(false); });
      list3.appendChild(a);
    });

    if (isTopSpa && document.getElementById('btn-auth-nav')) {
      const authBtn = document.createElement('button');
      authBtn.type = 'button';
      authBtn.className = 'lx-drawer__link';
      authBtn.innerHTML = '<span>' + escHtml(authSess ? ('アカウント（' + authSess.label + '）') : 'ログイン / 無料登録') + '</span><span aria-hidden="true">→</span>';
      authBtn.addEventListener('click', function () {
        closeMobileDrawer(false);
        document.getElementById('btn-auth-nav').click();
      });
      list3.appendChild(authBtn);
    } else {
      const authA = document.createElement('a');
      authA.className = 'lx-drawer__link';
      authA.href = '/#auth';
      authA.innerHTML = '<span>' + escHtml(authSess ? ('アカウント（' + authSess.label + '）') : 'ログイン / 無料登録') + '</span><span aria-hidden="true">→</span>';
      authA.addEventListener('click', function () { closeMobileDrawer(false); });
      list3.appendChild(authA);
    }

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

  function mountReadingTimeAndTopBtn() {
    if (!document.body || document.body.classList.contains('lx-hub-body')) return;
    if (!document.getElementById('home') && !document.querySelector('.teap-app') && !document.querySelector('.lx-read-meta')) {
      const mainEl = document.querySelector('main#main, main.container');
      const heroEl = mainEl && mainEl.querySelector('.hero');
      if (mainEl && heroEl) {
        const chars = (mainEl.textContent || '').replace(/\s+/g, '').length;
        if (chars >= 600) {
          const mins = Math.max(1, Math.min(12, Math.round(chars / 550)));
          const meta = document.createElement('p');
          meta.className = 'lx-read-meta';
          meta.textContent = '読了目安：約' + mins + '分';
          const h1 = heroEl.querySelector('h1');
          if (h1 && h1.parentNode === heroEl) {
            h1.insertAdjacentElement('afterend', meta);
          }
        }
      }
    }

    if (document.querySelector('.lx-top-btn')) return;
    const docH = document.documentElement ? document.documentElement.scrollHeight : 0;
    if (docH < 1400) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lx-top-btn';
    btn.setAttribute('aria-label', 'ページ上部へ戻る');
    btn.textContent = '↑ 上へ';
    btn.hidden = true;
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.body.appendChild(btn);
    let ticking = false;
    function syncTopBtn() {
      ticking = false;
      btn.hidden = (window.scrollY || window.pageYOffset || 0) < 420;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(syncTopBtn);
      }
    }, { passive: true });
  }

  /* ---------- Static Practice Grading, Draft Resume, SPA Schema & Cloud Sync ---------- */
  function localTodayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function inferToeicPartFromPath(path) {
    const m = String(path || '').match(/\/toeic-part([567])\b/);
    return m ? Number(m[1]) : null;
  }

  function inferNextStaticPath(path) {
    const p = normalizePath(path);
    if (p === '/toeic-part5/') return '/toeic-part5-20/';
    if (p === '/toeic-part5-20/') return '/toeic-part5-set3/';
    const m5 = p.match(/^\/toeic-part5-set(\d+)\/$/);
    if (m5 && Number(m5[1]) < 5) return '/toeic-part5-set' + (Number(m5[1]) + 1) + '/';
    const m6 = p.match(/^\/toeic-part6-(\d+)\/$/);
    if (m6 && Number(m6[1]) < 7) return '/toeic-part6-' + (Number(m6[1]) + 1) + '/';
    const m7 = p.match(/^\/toeic-part7-(\d+)\/$/);
    if (m7 && Number(m7[1]) < 18) return '/toeic-part7-' + (Number(m7[1]) + 1) + '/';
    return null;
  }

  function appendToeicStreakToday() {
    try {
      const today = localTodayKey();
      const raw = JSON.parse(localStorage.getItem('lexsophia.streak.v1') || '[]');
      const arr = Array.isArray(raw) ? raw.filter(function (s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s); }) : [];
      if (arr.indexOf(today) === -1) arr.push(today);
      arr.sort();
      const trimmed = arr.slice(-120);
      localStorage.setItem('lexsophia.streak.v1', JSON.stringify(trimmed));
      return trimmed;
    } catch (_) {
      return [];
    }
  }

  function saveLastActivity(entry) {
    try {
      localStorage.setItem(LAST_ACTIVITY_KEY, JSON.stringify(Object.assign({ updatedAt: new Date().toISOString() }, entry)));
    } catch (_) {}
  }

  function syncStaticPracticeToCloud(sessionRec, studyDays, lastActivity) {
    const sess = getStoredAuthSession();
    if (!sess) return;
    const headers = {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': 'Bearer ' + sess.accessToken,
      'Content-Type': 'application/json'
    };
    fetch(SUPABASE_URL + '/rest/v1/user_learning_state?user_id=eq.' + encodeURIComponent(sess.userId) + '&select=weak_records,career_key', {
      method: 'GET',
      headers: headers
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rows) {
        const row = Array.isArray(rows) && rows[0] ? rows[0] : null;
        const weakRecords = (row && row.weak_records && typeof row.weak_records === 'object') ? Object.assign({}, row.weak_records) : {};
        const meta = (weakRecords._meta && typeof weakRecords._meta === 'object') ? Object.assign({}, weakRecords._meta) : {};
        const prevDays = Array.isArray(meta.studyDays) ? meta.studyDays : [];
        meta.studyDays = Array.from(new Set(prevDays.concat(studyDays || []))).sort().slice(-120);
        const prevSessions = Array.isArray(meta.practiceSessions) ? meta.practiceSessions : [];
        meta.practiceSessions = [sessionRec].concat(prevSessions.filter(function (s) { return s && s.id !== sessionRec.id; })).slice(0, 50);
        if (lastActivity) meta.lastActivity = lastActivity;
        weakRecords._meta = meta;
        return fetch(SUPABASE_URL + '/rest/v1/user_learning_state?on_conflict=user_id', {
          method: 'POST',
          headers: Object.assign({}, headers, { 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
          body: JSON.stringify({
            user_id: sess.userId,
            weak_records: weakRecords,
            career_key: row ? row.career_key : null,
            updated_at: new Date().toISOString()
          })
        });
      })
      .catch(function () {});
  }

  function recordStaticToeicSession(skill, title, correct, total, attemptId) {
    const acc = total ? Math.round((correct / total) * 100) : 0;
    const path = normalizePath(window.location.pathname || '/');
    const part = inferToeicPartFromPath(path);
    const nowIso = new Date().toISOString();
    const sessionRec = {
      id: attemptId || ('toeic-' + skill + '-' + Date.now()),
      exam: 'toeic',
      skill: skill,
      part: part,
      path: path,
      mode: 'static-practice',
      title: title,
      correct: correct,
      total: total,
      acc: acc,
      weakestPart: null,
      createdAt: nowIso
    };

    if (window.LexSophiaProgress && typeof window.LexSophiaProgress.recordSession === 'function') {
      window.LexSophiaProgress.recordSession(sessionRec);
    } else {
      try {
        const key = 'lexsophia_progress_v1';
        const raw = JSON.parse(localStorage.getItem(key) || 'null') || {};
        const d = new Date();
        const today = localTodayKey();
        const yd = new Date(d.getTime());
        yd.setDate(yd.getDate() - 1);
        const yest = yd.getFullYear() + '-' + String(yd.getMonth() + 1).padStart(2, '0') + '-' + String(yd.getDate()).padStart(2, '0');
        const streak = Object.assign({ count: 0, lastDate: null }, raw.streak || {});
        if (streak.lastDate !== today) {
          streak.count = streak.lastDate === yest ? (streak.count || 0) + 1 : 1;
          streak.lastDate = today;
        }
        const sessions = Array.isArray(raw.sessions) ? raw.sessions.filter(item => item.id !== sessionRec.id) : [];
        sessions.unshift(sessionRec);
        localStorage.setItem(key, JSON.stringify({
          version: 1,
          updatedAt: nowIso,
          streak: streak,
          sessions: sessions.slice(0, 120),
          drafts: raw.drafts && typeof raw.drafts === 'object' ? raw.drafts : {},
          weakItems: raw.weakItems && typeof raw.weakItems === 'object' ? raw.weakItems : {}
        }));
      } catch (_) {}
    }

    const studyDays = appendToeicStreakToday();
    try {
      localStorage.setItem('lexsophia.selfAnalysisPractice.v1', JSON.stringify({
        correct: correct,
        total: total,
        part: part,
        title: title,
        path: path,
        source: 'static',
        topMisses: [],
        completedAt: nowIso
      }));
    } catch (_) {}

    try {
      const drafts = JSON.parse(localStorage.getItem(STATIC_DRAFT_KEY) || '{}') || {};
      delete drafts[path];
      localStorage.setItem(STATIC_DRAFT_KEY, JSON.stringify(drafts));
    } catch (_) {}

    const nextPath = inferNextStaticPath(path);
    const lastActivity = {
      kind: nextPath ? 'static-next' : 'static-done',
      exam: 'toeic',
      title: title,
      path: nextPath || path,
      completedPath: path,
      detail: '前回：' + correct + ' / ' + total + '問正解（' + acc + '%）',
      buttonLabel: nextPath ? '次のセットへ進む →' : 'もう一度演習する →',
      updatedAt: nowIso
    };
    saveLastActivity(lastActivity);
    syncStaticPracticeToCloud(sessionRec, studyDays, lastActivity);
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

    const normPath = normalizePath(path);
    const pageTitleClean = (document.title || 'TOEIC練習問題').split('｜')[0].trim();

    try {
      const drafts = JSON.parse(localStorage.getItem(STATIC_DRAFT_KEY) || '{}') || {};
      const savedDraft = drafts[normPath];
      if (savedDraft && savedDraft.answers && typeof savedDraft.answers === 'object') {
        Object.keys(savedDraft.answers).forEach(function (name) {
          const val = savedDraft.answers[name];
          const radio = form.querySelector('input[type="radio"][name="' + name + '"][value="' + val + '"]');
          if (radio) radio.checked = true;
        });
      }
    } catch (_) {}

    let attemptId = 'toeic-static-' + newSubmissionId();
    let savedAnswers = null;

    form.addEventListener('change', function (ev) {
      if (!ev.target || ev.target.type !== 'radio') return;
      savedAnswers = null;
      try {
        const fd = new FormData(form);
        const map = {};
        let count = 0;
        fieldsets.forEach(function (_, idx) {
          const v = fd.get('q' + idx);
          if (v !== null && v !== '') { map['q' + idx] = String(v); count++; }
        });
        if (count > 0) {
          const drafts = JSON.parse(localStorage.getItem(STATIC_DRAFT_KEY) || '{}') || {};
          drafts[normPath] = { answers: map, answered: count, total: fieldsets.length, updatedAt: new Date().toISOString() };
          localStorage.setItem(STATIC_DRAFT_KEY, JSON.stringify(drafts));
          saveLastActivity({
            kind: 'static-draft',
            exam: 'toeic',
            title: pageTitleClean,
            path: normPath,
            detail: count + ' / ' + fieldsets.length + '問 回答中（途中保存あり）',
            buttonLabel: '続きから再開する →'
          });
        }
      } catch (_) {}
    });

    const resultEl = document.getElementById('practice-result');

    function clearVisualGrades() {
      form.querySelectorAll('.choice.is-correct, .choice.is-wrong').forEach(function (lbl) {
        lbl.classList.remove('is-correct', 'is-wrong');
      });
      form.querySelectorAll('.q-status-pill').forEach(function (pill) {
        pill.remove();
      });
    }

    const finish = form.querySelector('button[type="submit"]');
    const partial = document.createElement('button');
    partial.type = 'submit';
    partial.className = 'btn alt';
    partial.textContent = '回答した問題だけ採点';
    finish.before(partial);
    finish.textContent = '演習を終了して記録';
    function canReveal(card, data) {
      return Array.from(card.querySelectorAll('fieldset input[type=radio]'))
        .every(input => data.has(input.name));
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

      const ending = e.submitter === finish;
      const remaining = fieldsets.length - answeredCount;
      if (ending && remaining && !window.confirm('未回答が' + remaining + '問あります。このセットを終了して記録しますか？')) return;
      clearVisualGrades();

      let correct = 0;
      const missed = [];
      const unanswered = [];

      fieldsets.forEach(function (fs, i) {
        const expected = answers[i];
        const rawVal = data.get('q' + i);
        const hasVal = rawVal !== null && rawVal !== '';
        if (!hasVal && !ending) return;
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
            if (det && (ending || canReveal(card, data))) det.open = true;
          }
        }
      });

      const total = ending ? fieldsets.length : answeredCount;
      const pct = Math.round((correct / Math.max(1, total)) * 100);
      const summaryParts = [correct + ' / ' + total + '問正解（正答率 ' + pct + '%）。'];
      if (!ending) summaryParts.push('途中採点・残り' + remaining + '問。終了時に履歴に記録します。');
      if (missed.length) summaryParts.push('不正解：Q' + missed.join('・') + '。');
      if (unanswered.length) summaryParts.push('未回答：Q' + unanswered.join('・') + '。');
      if (!missed.length && !unanswered.length) summaryParts.push(ending ? '全問正解です！' : '回答した問題はすべて正解です。');

      if (resultEl) {
        resultEl.innerHTML = '';
        const txtSpan = document.createElement('span');
        txtSpan.style.flex = '1';
        txtSpan.textContent = summaryParts.join(' ');
        resultEl.appendChild(txtSpan);

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'lx-tool-pill lx-seo-result-actions';
        const allDetails = Array.from(form.querySelectorAll('details.answer')).filter(d => ending || canReveal(d.closest('article.q'), data));
        const allCurrentlyOpen = allDetails.length > 0 && allDetails.every(function (d) { return d.open; });
        toggleBtn.textContent = allCurrentlyOpen ? '解説をすべて閉じる' : '解説をすべて開く';
        toggleBtn.addEventListener('click', function () {
          const anyClosed = allDetails.some(function (d) { return !d.open; });
          allDetails.forEach(function (d) { d.open = anyClosed; });
          toggleBtn.textContent = anyClosed ? '解説をすべて閉じる' : '解説をすべて開く';
        });
        if (allDetails.length) resultEl.appendChild(toggleBtn);
        resultEl.focus();
      }

      const pageTitle = (document.title || 'TOEIC練習問題').split('｜')[0].trim();
      const skill = form.id === 'listening-form' ? 'listening' : 'reading';
      const signature = JSON.stringify(Array.from(data.entries()));
      if (ending && savedAnswers !== signature) {
        recordStaticToeicSession(skill, pageTitle, correct, total, attemptId);
        savedAnswers = signature;
      }
    }, true);

    form.addEventListener('reset', function () {
      savedAnswers = null;
      attemptId = 'toeic-static-' + newSubmissionId();
      clearVisualGrades();
      if (resultEl) resultEl.innerHTML = '';
      form.querySelectorAll('details.answer').forEach(function (d) { d.open = false; });
      try {
        const drafts = JSON.parse(localStorage.getItem(STATIC_DRAFT_KEY) || '{}') || {};
        const last = JSON.parse(localStorage.getItem(LAST_ACTIVITY_KEY) || 'null');
        if (last?.kind === 'static-draft' && last.path === normPath) localStorage.removeItem(LAST_ACTIVITY_KEY);
        delete drafts[normPath];
        localStorage.setItem(STATIC_DRAFT_KEY, JSON.stringify(drafts));
      } catch (_) {}
    });
  }

  window.LexSophiaShell = {
    confirmExit: confirmExit,
    openFeedback: openFeedbackEntry,
    recordStaticToeicSession: recordStaticToeicSession
  };

  function mountCareerMiniDiagnostic() {
    if (!document.body || document.body.getAttribute('data-exam') !== 'toeic') return;
    if (document.getElementById('home') || document.getElementById('quiz-form') || document.getElementById('listening-form')) return;
    if (document.querySelector('.lx-mini-diag')) return;
    const cta = document.querySelector('main .seo-owl-cta');
    if (!cta || !cta.parentNode) return;

    const presets = [
      { id: 'general', label: '日系大手・一般（600点）', target: '目標 600点目安（200問中おおむね115〜125問正解）', advice: 'Part 1・2とPart 5の基礎文法を固めるのが最短です。まず7分診断で今の差を確認しましょう。', altLabel: '600点突破の勉強法を見る', altHref: '/toeic-600-guide/' },
      { id: 'global', label: '商社・グローバル（730点）', target: '目標 730点目安（200問中おおむね145〜155問正解）', advice: 'Part 3/4の先読みとPart 5の20秒処理でPart 7の時間を確保すると安定して届きます。', altLabel: '730点突破の勉強法を見る', altHref: '/toeic-700-guide/' },
      { id: 'foreign', label: '外資・英語実務（800点+）', target: '目標 800〜860点目安（200問中おおむね160〜175問正解）', advice: 'Part 2間接応答とPart 7の言い換え・複数文書照合の精度が鍵です。', altLabel: '800・860点の勉強法を見る', altHref: '/toeic-800-guide/' },
      { id: 'stem', label: '理系・院試（650点）', target: '目標 650点目安（200問中おおむね125〜135問正解）', advice: '研究と両立するため、通勤・通学の隙間時間でPart 5とリスニングを毎日15分回すのが効率的です。', altLabel: '理系・院試のTOEIC対策へ', altHref: '/toeic-rikei-shukatsu/' },
      { id: 'civil', label: '公務員加算（600/730点）', target: '加算基準 600点・730点（段階別・公開テスト必須が多い）', advice: '教養試験の英文読解と共通するPart 7を伸ばすと一石二鳥です。早めに基準点を超えて専門科目へ集中しましょう。', altLabel: '公務員試験の加算点まとめへ', altHref: '/toeic-koumuin/' }
    ];

    const box = document.createElement('section');
    box.className = 'lx-mini-diag';
    box.setAttribute('aria-label', '志望進路別の目標スコア確認');
    box.innerHTML = [
      '<span class="lx-mini-diag__kicker">30秒クイック確認</span>',
      '<h2 class="lx-mini-diag__title">志望進路・目標を選ぶと、必要な正解数と次の一手がわかります</h2>',
      '<div class="lx-mini-diag__chips" role="tablist" aria-label="志望進路を選択">' +
        presets.map(function (p, i) {
          return '<button type="button" class="lx-mini-diag__chip' + (i === 0 ? ' is-active' : '') + '" role="tab" aria-selected="' + String(i === 0) + '" data-md-idx="' + i + '">' + escHtml(p.label) + '</button>';
        }).join('') +
      '</div>',
      '<div class="lx-mini-diag__panel" role="tabpanel">',
      '  <p class="lx-mini-diag__target" id="lx-md-target"></p>',
      '  <p class="lx-mini-diag__advice" id="lx-md-advice"></p>',
      '  <div class="lx-mini-diag__acts">',
      '    <a class="lx-mini-diag__btn" href="/?mode=quick">7分無料診断で今の差を測る →</a>',
      '    <a class="lx-mini-diag__alt" id="lx-md-alt" href="/toeic-600-guide/">600点突破の勉強法を見る</a>',
      '  </div>',
      '</div>'
    ].join('\n');

    function renderPreset(idx) {
      const p = presets[idx] || presets[0];
      const goals = { general: [600], global: [730], foreign: [800, 860], stem: [650], civil: [600, 730] };
      const model = window.LexSophiaToeicRaw;
      box.querySelector('#lx-md-target').textContent = model?.exampleForTarget
        ? goals[p.id].map(goal => {
          const { lRaw, rRaw } = model.exampleForTarget(goal);
          return goal + '点の配分例：合計' + (lRaw + rRaw) + '問（L ' + lRaw + '問・R ' + rRaw + '問）';
        }).join(' ／ ')
        : p.target;
      box.querySelector('#lx-md-advice').textContent = p.advice;
      const alt = box.querySelector('#lx-md-alt');
      alt.textContent = p.altLabel;
      alt.href = p.altHref;
      box.querySelectorAll('[data-md-idx]').forEach(function (btn) {
        const active = Number(btn.getAttribute('data-md-idx')) === idx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
    }

    box.querySelectorAll('[data-md-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderPreset(Number(btn.getAttribute('data-md-idx')));
      });
    });
    renderPreset(0);
    cta.parentNode.insertBefore(box, cta);
  }

  // Static guides share the same launch targets as the exam hubs.
  function mountGuideLaunch() {
    const hero = document.querySelector('main .hero') || document.querySelector('main > .lede') || document.querySelector('main > h1');
    if (!hero || document.querySelector('form[data-practice]')) return;
    const path = location.pathname.replace(/index\.html$/, '');
    const target = path.match(/^\/toeic-(?:\d{3}-)?(\d{3})-(?:guide|level|gap)\/$/)?.[1];
    let exam, href, label;
    if (/^\/toeic-[^/]+\/$/.test(path)) {
      exam = 'toeic';
      const mode = /^\/toeic-(?:part[1-4]|listening)/.test(path) ? 'listening'
        : /^\/toeic-(?:part[5-7]|reading)/.test(path) ? 'reading' : 'quick';
      href = '/?mode=' + mode;
      label = target ? target + '点を目指す · 無料20問診断'
        : mode === 'quick' ? 'TOEICの現在地を20問で診断' : (mode === 'reading' ? 'Reading' : 'Listening') + 'の弱点を診断';
    } else if (/^\/teap\/[^/]+\/$/.test(path) && !/\/(quick-test|listening|reading|writing|speaking|practice)\/$/.test(path)) {
      exam = 'teap';
      href = '/teap/quick-test/';
      label = 'TEAPのクイック診断へ';
    } else if (/^\/eiken\/[^/]+\/$/.test(path) && !/\/(listening|reading|writing|speaking|practice)\/$/.test(path)) {
      exam = 'eiken';
      href = path.includes('pre1-level') ? '/eiken/practice/?grade=pre1&mode=quick' : '/eiken/';
      label = href === '/eiken/' ? '級を選んで英検の無料診断へ' : '英検準1級の無料診断へ';
    } else if (/^\/ielts\/[^/]+\/$/.test(path) && !path.endsWith('-practice/')) {
      exam = 'ielts';
      const skill = path.match(/^\/ielts\/(listening|reading|writing|speaking)-/)?.[1];
      href = skill ? '/ielts/' + skill + '-practice/' : '/ielts/';
      label = skill ? 'IELTS ' + skill[0].toUpperCase() + skill.slice(1) + 'を練習する' : 'IELTSの技能別練習を選ぶ';
    } else return;

    let link = Array.from(hero.querySelectorAll('a')).find(a => a.getAttribute('href') === href);
    if (!link) {
      const actions = document.createElement('div');
      actions.className = 'actions';
      link = document.createElement('a');
      link.className = 'btn';
      link.href = href;
      link.textContent = label + ' →';
      actions.append(link);
      if (hero.matches('.hero')) hero.append(actions);
      else hero.after(actions);
    }
    document.querySelectorAll('main a[href]').forEach(a => {
      if (a.href !== link.href && !(exam === 'toeic' && a.getAttribute('href') === '/?mode=quick')) return;
      a.addEventListener('click', event => {
        const sameTab = !event.ctrlKey && !event.metaKey && !event.shiftKey && a.target !== '_blank';
        if (exam === 'toeic' && sameTab) {
          // The diagnostic immediately replaces the article URL and activates a test screen.
          const style = document.createElement('style');
          style.textContent = '@view-transition { navigation: none; }';
          document.head.append(style);
          window.addEventListener('pageshow', () => style.remove(), { once: true });
        }
        if (target && sameTab) {
          try {
            sessionStorage.setItem('lx.guideGoal', JSON.stringify({ goal: Number(target), at: Date.now() }));
          } catch {}
        }
        if (typeof gtag === 'function') gtag('event', 'guide_launch', {
          exam, placement: a === link ? 'hero' : 'body',
          page_location: location.origin + path
        });
      });
    });
  }

  function mountSelectPills() {
    document.querySelectorAll('select[data-lx-pills]').forEach(function (sel) {
      if (sel.dataset.lxPillsMounted) return;
      sel.dataset.lxPillsMounted = '1';
      const wrap = document.createElement('div');
      wrap.className = 'lx-seg-pills';
      wrap.setAttribute('role', 'group');
      const btns = [];
      function sync() {
        btns.forEach(function (b) {
          const on = b.dataset.val === sel.value;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      }
      Array.prototype.slice.call(sel.options).forEach(function (opt) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'lx-seg-pill';
        b.dataset.val = opt.value;
        b.textContent = opt.getAttribute('data-label') || opt.textContent;
        b.addEventListener('click', function () {
          if (sel.value === opt.value) return;
          sel.value = opt.value;
          sync();
          sel.dispatchEvent(new Event('change', { bubbles: true }));
          sel.dispatchEvent(new Event('input', { bubbles: true }));
        });
        btns.push(b);
        wrap.appendChild(b);
      });
      sel.hidden = true;
      sel.setAttribute('aria-hidden', 'true');
      sel.parentNode.insertBefore(wrap, sel.nextSibling);
      sel.addEventListener('change', sync);
      sync();
    });
  }

  function init() {
    mountExamBars();
    initCommandBoxes();
    mountSelectPills();
    mountMobileNav();
    mountFeedbackFab();
    enhanceSubpageBackLink();
    mountArticleToc();
    mountReadingTimeAndTopBtn();
    enhanceStaticPractice();
    mountCareerMiniDiagnostic();
    mountGuideLaunch();
    mountUnifiedFooter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
