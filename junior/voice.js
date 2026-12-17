(() => {
  const synth = window.speechSynthesis;
  const notice = document.querySelector('#voice');
  const fallback = () => { notice.textContent = '音声を利用できません。端末の英語音声設定をご確認ください。'; };
  if (!synth || !window.SpeechSynthesisUtterance) return fallback();
  let active;
  function stop() {
    if (!active) return;
    active.setAttribute('aria-pressed','false');
    active = null;
    synth.cancel();
  }
  window.addEventListener('pagehide',stop);
  document.querySelectorAll('.phrase').forEach(button => {
    button.disabled = false;
    button.setAttribute('aria-pressed','false');
    button.onclick = () => {
      const same = active === button;
      stop();
      if (same) return;
      notice.textContent = '';
      const speech = new SpeechSynthesisUtterance(button.textContent);
      speech.lang = 'en-US';
      active = button;
      button.setAttribute('aria-pressed','true');
      speech.onend = speech.onerror = event => {
        if (active !== button) return;
        active = null;
        button.setAttribute('aria-pressed','false');
        if (event.type === 'error') fallback();
      };
      synth.speak(speech);
    };
  });
})();
