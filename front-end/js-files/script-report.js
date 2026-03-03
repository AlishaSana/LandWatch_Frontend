document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('reportForm');
  if (!form) return;

  // Modal elements
  const modal = document.getElementById('submissionModal');
  const backToMapBtn = document.getElementById('modal-back-map');
  const newReportBtn = document.getElementById('modal-new-report');

  function openModal() {
    if (modal) modal.classList.add('open');
  }

  function closeModal() {
    if (modal) modal.classList.remove('open');
  }

  // Always-required fields
  const alwaysRequired = {
    incidentAddress: 'Please provide the location or address of the incident.',
    locationType: 'Please select the type of location.',
    incidentDate: 'Please select the date of the incident.',
    incidentTime: 'Please select the time of the incident.',
    activityType: 'Please select the type of activity.',
    severity: 'Please select how severe the threat is.',
    description: 'Please describe the incident.',
    evidence: 'Please upload any evidence to support your report.'
  };

  // Personal info – required only when NOT anonymous
  const personalRequired = {
    fullName: 'Please enter your full name.',
    email: 'Please provide your email address.'
  };

  form.addEventListener('submit', event => {
    event.preventDefault(); 

    let hasErrors = false;

    // Check anonymity choice
    const anonymousRadio = document.querySelector('input[name="anonymous"]:checked');
    const isAnonymous = anonymousRadio && anonymousRadio.value === 'yes';

    // Clear previous errors 
    [...Object.keys(alwaysRequired), ...Object.keys(personalRequired)].forEach(fieldId => {
      const input = document.getElementById(fieldId);
      if (!input) return;

      const group = input.closest('.form-group');
      if (!group) return;

      const errorSpan = group.querySelector('.error-message');

      input.classList.remove('input-error');
      if (errorSpan) errorSpan.textContent = '';
    });

    // Validation forrequired fields
    Object.entries(alwaysRequired).forEach(([fieldId, message]) => {
      const input = document.getElementById(fieldId);
      if (!input) return;

      const group = input.closest('.form-group');
      if (!group) return;

      const errorSpan = group.querySelector('.error-message');

      //  File upload
      if (input.type === 'file') {
        if (input.files.length === 0) {
          hasErrors = true;
          input.classList.add('input-error');
          if (errorSpan) errorSpan.textContent = message;
        }
        return; 
      }

      // Normal inputs
      let value =
        input.tagName === 'SELECT'
          ? input.value
          : input.value.trim();

      if (!value) {
        hasErrors = true;
        input.classList.add('input-error');
        if (errorSpan) errorSpan.textContent = message;
      }
    });

    // Validate personal info if not anonymous
    if (!isAnonymous) {
      Object.entries(personalRequired).forEach(([fieldId, message]) => {
        const input = document.getElementById(fieldId);
        if (!input) return;

        const group = input.closest('.form-group');
        if (!group) return;

        const errorSpan = group.querySelector('.error-message');
        const value = input.value.trim();

        if (!value) {
          hasErrors = true;
          input.classList.add('input-error');
          if (errorSpan) errorSpan.textContent = message;
        }
      });
    }

    if (hasErrors) {
      const firstError = form.querySelector('.input-error');
      if (firstError) firstError.focus();
      return;
    }

    // If everything is valid show modal and reset form
    form.reset();
    openModal();
  });

  // Modal button 
  if (backToMapBtn) {
    backToMapBtn.addEventListener('click', () => {
      window.location.href = 'index.html';
    });
  }

  if (newReportBtn) {
    newReportBtn.addEventListener('click', () => {
      closeModal();t
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // close the modal when clicking outside the card
  if (modal) {
    modal.addEventListener('click', event => {
      if (event.target === modal) {
        closeModal();
      }
    });
  }
});
