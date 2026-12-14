  (function () {
    var form = document.getElementById('contact-form');
    var status = document.getElementById('form-status');
    var M = {
      en: ['Sending your message...', 'Message sent. I will get back to you soon.', 'Your message was not sent. Please email contact@lezan.org instead.', 'Please complete the captcha check first.'],
      es: ['Enviando tu mensaje...', 'Mensaje enviado. Te responderé pronto.', 'Tu mensaje no se ha enviado. Escríbeme a contact@lezan.org.', 'Completa primero la verificación captcha.'],
      'pt-BR': ['Enviando sua mensagem...', 'Mensagem enviada. Respondo em breve.', 'Sua mensagem não foi enviada. Escreva para contact@lezan.org.', 'Complete primeiro a verificação captcha.']
    };
    var T = M[document.documentElement.lang] || M.en;
    if (!form || !window.fetch) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var captcha = form.querySelector('textarea[name="h-captcha-response"]');
      if (form.querySelector('.h-captcha') && captcha && !captcha.value) {
        status.className = 'form-status error';
        status.textContent = T[3] || T[2];
        return;
      }
      var button = form.querySelector('button[type=submit]');
      button.disabled = true;
      status.className = 'form-status';
      status.textContent = T[0];
      fetch(form.action, { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form) })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data.success) {
            form.reset();
            if (window.hcaptcha) window.hcaptcha.reset();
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
