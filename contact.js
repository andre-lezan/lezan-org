  (function () {
    var form = document.getElementById('contact-form');
    var status = document.getElementById('form-status');
    var M = {
      en: ['Sending your message...', 'Message sent. I will get back to you soon.', 'Your message was not sent. Please email contact@lezan.org instead.'],
      es: ['Enviando tu mensaje...', 'Mensaje enviado. Te responderé pronto.', 'Tu mensaje no se ha enviado. Escríbeme a contact@lezan.org.'],
      'pt-BR': ['Enviando sua mensagem...', 'Mensagem enviada. Respondo em breve.', 'Sua mensagem não foi enviada. Escreva para contact@lezan.org.']
    };
    var T = M[document.documentElement.lang] || M.en;
    if (!form || !window.fetch) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var button = form.querySelector('button[type=submit]');
      button.disabled = true;
      status.className = 'form-status';
      status.textContent = T[0];
      fetch(form.action, { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form) })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data.success) {
            form.reset();
            status.textContent = T[1];
          } else { if (window.console) console.warn('Form error:', data.message); throw new Error(data.message); }
        })
        .catch(function () {
          status.className = 'form-status error';
          status.textContent = T[2];
        })
        .then(function () {
          button.disabled = false;
        });
    });
  })();
