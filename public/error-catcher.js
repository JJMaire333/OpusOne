window.addEventListener('error', function(e) {
  fetch('/log-error', { method: 'POST', body: e.message + '\n' + e.error.stack });
});
