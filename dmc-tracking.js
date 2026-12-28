(function () {
  'use strict';

  var dl = (window.dataLayer = window.dataLayer || []);
  var form = document.getElementById('enquiryForm');

  if (form) {
    var storageKey = 'dmc_form_start_enquiryForm';

    function pushFormStart() {
      var alreadyStarted = false;
      try {
        alreadyStarted = sessionStorage.getItem(storageKey) === '1';
      } catch (error) {
        alreadyStarted = false;
      }
      if (alreadyStarted) return;

      try {
        sessionStorage.setItem(storageKey, '1');
      } catch (error) {}

      dl.push({
        event: 'dmc_form_start',
        form_id: 'enquiryForm',
        enquiry_type: 'dmc_enquiry'
      });
    }

    function handleFormInteraction(event) {
      var field = event.target;
      if (!field || !field.matches || !field.matches('input, select, textarea')) return;
      if (field.name === '_gotcha') return;
      pushFormStart();
    }

    // Delegated listeners reliably cover current and dynamically updated fields.
    form.addEventListener('focusin', handleFormInteraction);
    form.addEventListener('input', handleFormInteraction);
    form.addEventListener('change', handleFormInteraction);

    var validationBurstActive = false;
    form.addEventListener('invalid', function () {
      if (validationBurstActive) return;
      validationBurstActive = true;
      dl.push({
        event: 'dmc_form_error',
        form_id: 'enquiryForm',
        error_type: 'validation'
      });
      window.setTimeout(function () {
        validationBurstActive = false;
      }, 0);
    }, true);
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    var link = target && target.closest ? target.closest('a') : null;
    if (!link) return;

    var href = (link.getAttribute('href') || '').toLowerCase();
    var eventName = '';

    if (href.indexOf('wa.me') !== -1 || href.indexOf('whatsapp') !== -1) {
      eventName = 'click_whatsapp';
    } else if (href.indexOf('mailto:') === 0) {
      eventName = 'click_email';
    } else if (href.indexOf('tel:') === 0) {
      eventName = 'click_phone';
    }

    if (eventName) {
      dl.push({
        event: eventName,
        link_context: 'contact'
      });
    }
  }, false);
})();