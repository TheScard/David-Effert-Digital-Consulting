// Anfrageformular: öffnet einen E-Mail-Entwurf im lokalen Mailprogramm.
// Die Adresse wird zur Laufzeit zusammengesetzt (Schutz vor Adress-Scraping).
(function () {
  'use strict';

  var email = 'david.effert' + '@' + 'outlook.de';
  var form = document.querySelector('#inquiry');
  var result = document.querySelector('#result');
  if (!form || !result) return;

  document.querySelectorAll('[data-topic]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      form.elements.topic.value = event.currentTarget.dataset.topic;
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var subject = 'Anfrage: ' + data.get('topic');
    var body = [
      'Hallo David,',
      '',
      data.get('details'),
      '',
      'Viele Grüße',
      data.get('name'),
      data.get('email')
    ].join('\r\n');
    result.textContent = 'Falls sich kein E-Mail-Programm öffnet, kannst du den Text hier kopieren und an ' + email + ' senden.\n\n' + body;
    result.hidden = false;
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
