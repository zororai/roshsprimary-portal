// Rose of Sharon Primary School — small site-wide scripts
(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // There is no server backend, so the contact form opens the visitor's
  // email app with their message filled in, addressed to the school.
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var body = 'Name: ' + form.name.value + '\nEmail: ' + form.email.value + '\nPhone: ' + form.phone.value + '\n\n' + form.message.value;
      window.location.href = 'mailto:info@roshs.co.zw?subject=' +
        encodeURIComponent('Primary School enquiry from ' + form.name.value) +
        '&body=' + encodeURIComponent(body);
    });
  }
})();
