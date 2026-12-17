window.dataLayer = window.dataLayer || [];

function openModal(planName) {
  document.getElementById('modal-plan-badge').textContent = planName;
  document.getElementById('modal-form-container').classList.remove('hidden');
  document.getElementById('modal-success-container').classList.add('hidden');
  document.getElementById('modal-register').classList.add('active');

  window.dataLayer.push({
    event: 'open_registration_modal',
    selected_plan: planName
  });
}

function closeModal() {
  document.getElementById('modal-register').classList.remove('active');
}

function handleModalSubmit(event) {
  event.preventDefault();
  document.getElementById('modal-form-container').classList.add('hidden');
  document.getElementById('modal-success-container').classList.remove('hidden');

  window.dataLayer.push({
    event: 'submit_registration_form'
  });
}

function handleFormSubmit(event, formName) {
  event.preventDefault();
  document.getElementById('lead-magnet-success').classList.remove('hidden');

  window.dataLayer.push({
    event: 'submit_lead_magnet',
    form_name: formName
  });
}
