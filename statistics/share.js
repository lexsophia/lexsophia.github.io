document.querySelectorAll('[data-copy]').forEach(button => {
  const field = document.getElementById(button.dataset.copy);
  button.hidden = false;
  button.addEventListener('click', async () => {
    const message = button.nextElementSibling;
    try {
      await navigator.clipboard.writeText(field.value);
      message.textContent = ' コピーしました。';
    } catch {
      field.focus();
      field.select();
      message.textContent = ' 選択した内容を手動でコピーしてください。';
    }
  });
});
