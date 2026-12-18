window.dataLayer = window.dataLayer || [];
const YM_ID = 115164917;

function sendAnalyticsEvent(eventName, params = {}) {
  // 1. Отправка в Google Tag Manager / Google Analytics 4
  window.dataLayer.push({
    event: eventName,
    ...params
  });

  // 2. Отправка в Яндекс Метрику
  if (typeof ym === 'function') {
    ym(YM_ID, 'reachGoal', eventName, params);
  }
}

function openModal(planName) {
  document.getElementById('modal-plan-badge').textContent = planName;
  document.getElementById('modal-form-container').classList.remove('hidden');
  document.getElementById('modal-success-container').classList.add('hidden');
  document.getElementById('modal-register').classList.add('active');

  // Фиксируем микроконверсию открытия формы
  sendAnalyticsEvent('open_registration_modal', { selected_plan: planName });

  // Если пользователь нажал на кнопку переноса базы (Критическая точка № 1 из CJM)
  if (planName.includes('Растущая клиника')) {
    sendAnalyticsEvent('view_migration_block');
  }
}

function closeModal() {
  document.getElementById('modal-register').classList.remove('active');
}

function handleModalSubmit(event) {
  event.preventDefault();
  document.getElementById('modal-form-container').classList.add('hidden');
  document.getElementById('modal-success-container').classList.remove('hidden');

  // Главная макроконверсия из дерева KPI (CR Visit -> Trial_Start)
  sendAnalyticsEvent('trial_start');
}

function handleFormSubmit(event, formName) {
  event.preventDefault();
  document.getElementById('lead-magnet-success').classList.remove('hidden');

  // Макроконверсия скачивания чек-листа
  sendAnalyticsEvent('submit_lead_magnet', { form_name: formName });
}
