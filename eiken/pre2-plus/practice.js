(() => {
  const box = document.querySelector('#plus-practice');
  const task = box.querySelector('select');
  const answer = box.querySelector('textarea');
  const drafts = ['', ''];
  function count() {
    const [min, max] = task.selectedIndex ? [50, 60] : [25, 35];
    drafts[task.selectedIndex] = answer.value;
    const n = (answer.value.match(/[a-z0-9]+(?:[-’'][a-z0-9]+)*/gi) || []).length;
    box.querySelector('output').textContent = n + '語 ／ ' +
      (n < min ? 'あと' + (min - n) + '語' : n > max ? (n - max) + '語超過' : '目安の範囲内');
  }
  task.addEventListener('change', () => {
    box.querySelectorAll('p[lang=en]').forEach((p,i) => p.hidden = i % 2 !== task.selectedIndex);
    box.querySelector('details').open = false;
    answer.value = drafts[task.selectedIndex];
    count();
  });
  answer.addEventListener('input', count);
  count();
})();
