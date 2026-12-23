document.querySelector('#note').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = document.querySelector('#issue').value.trim();
  document.querySelector('#preview').textContent = text
    ? document.querySelector('#bike').value + ' — ' + text
    : 'Please describe the issue.';
});
