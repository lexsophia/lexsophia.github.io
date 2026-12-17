(() => {
  const form = document.querySelector('#estimate');
  const fields = [...form.querySelectorAll('input')];
  const output = form.querySelector('output');
  function calculate() {
    if (!fields.every(el => el.validity.valid)) {
      output.textContent = '分数は1〜1440、日数は1〜7、周数は1〜100の整数で入力してください。';
      return;
    }
    const [minutes, frequency, rounds] = fields.map(el => el.valueAsNumber);
    const total = 90 * rounds;
    const days = Math.ceil(total / minutes);
    output.textContent = '合計'+total+'分・'+days+'日分（'+Math.ceil(days/frequency)+'週目に終了）';
  }
  form.oninput = calculate;
  form.onsubmit = event => event.preventDefault();
  calculate();
})();
