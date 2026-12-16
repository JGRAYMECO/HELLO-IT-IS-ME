// Newsletter sign-up (Kit form 10339992).
// Submits in the background and shows a message in place. If the background
// request fails for any reason, the form falls back to a normal submit, which
// takes the reader to Kit's own confirmation page.
document.querySelectorAll('form.nl-form').forEach(function (form) {
  var note = form.parentNode.querySelector('.nl-note');
  var button = form.querySelector('button');
  form.addEventListener('submit', function (e) {
    if (form.dataset.fallback) return; // let the normal submit go through
    e.preventDefault();
    button.disabled = true;
    button.textContent = 'Sending…';
    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (res) { return res.json().then(function (data) { return { ok: res.ok, data: data }; }); })
      .then(function (r) {
        if (r.ok && r.data && r.data.status === 'success') {
          form.hidden = true;
          note.textContent = 'Thank you. Please check your inbox and confirm your subscription.';
          note.classList.add('nl-done');
        } else {
          button.disabled = false;
          button.textContent = 'Subscribe';
          note.textContent = 'That didn’t work. Please check your email address and try again.';
        }
      })
      .catch(function () {
        form.dataset.fallback = '1';
        form.submit();
      });
  });
});
