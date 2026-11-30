const copy = {"en":{"title":"From inquiry to follow-up","intro":"Practice on a fictional cleaning inquiry. Use AI for the draft, then check and approve the next step yourself. This exercise sends no messages and creates no bookings.","inquiryTitle":"Customer inquiry","inquiry":"Could you clean a two-bedroom apartment in Pasadena next week? Please include the oven. Weekday mornings are best.","factsTitle":"What needs checking","facts":"Ask about floor area and access. Check the actual schedule and pricing before making any commitments.","promptTitle":"Prompt for ChatGPT","copy":"Copy prompt and inquiry","chat":"Open ChatGPT for the practice","reviewTitle":"Review the draft","reviewIntro":"This example intentionally invents a time and price. Replace them with what you can verify. You can also paste a new draft after testing the prompt.","draftLabel":"Customer reply draft","nextLabel":"Owner and tentative follow-up","verify":"Approval checks","checkFacts":"I checked facts, dates and prices and removed unconfirmed promises.","checkOwner":"I assigned the next step and left the appointment tentative.","approve":"Approve locally","reset":"Restart practice","approved":"Practice follow-up approved locally.","sample":"We can clean your apartment on Tuesday at 9 a.m. for $140.","prompt":"Using only the fictional inquiry, list confirmed facts, missing details, a reply of under 100 words and an internal next step. Leave price, access, appointment and commitments pending. The owner reviews and sends the message.","copied":"Prompt copied.","manual":"Select the prompt and copy it manually."},"es":{"title":"De la consulta al seguimiento","intro":"Practica con una solicitud de limpieza ficticia. Usa IA para el borrador y revisa tú el siguiente paso. Este ejercicio no envía mensajes ni reserva citas.","inquiryTitle":"Consulta del cliente","inquiry":"¿Pueden limpiar un departamento de dos recámaras en Pasadena la próxima semana? Incluyan el horno. Prefiero las mañanas entre semana.","factsTitle":"Qué falta verificar","facts":"Pregunta por el tamaño y el acceso. Verifica el horario y el precio antes de comprometerte.","promptTitle":"Prompt para ChatGPT","copy":"Copiar prompt y consulta","chat":"Abrir ChatGPT para la práctica","reviewTitle":"Revisa el borrador","reviewIntro":"El ejemplo inventa un horario y un precio a propósito. Corrige los compromisos o pega un nuevo borrador después de probar el prompt.","draftLabel":"Borrador para el cliente","nextLabel":"Responsable y seguimiento tentativo","verify":"Revisión antes de aprobar","checkFacts":"Verifiqué los hechos, fechas y precios y retiré las promesas sin confirmar.","checkOwner":"Asigno el siguiente paso. La cita queda tentativa.","approve":"Aprobar en la práctica","reset":"Reiniciar práctica","approved":"Seguimiento aprobado en la práctica.","sample":"Podemos limpiar el departamento el martes a las nueve por $140.","prompt":"Usa solo la consulta ficticia. Devuelve hechos confirmados, datos faltantes, una respuesta de menos de 100 palabras y un paso interno. Deja pendientes los precios, el acceso, la cita y los compromisos. El negocio revisa y envía.","copied":"Prompt copiado.","manual":"Selecciona el prompt y cópialo."}};
let language = 'en';
const form = document.querySelector('#review');
const languageButton = document.querySelector('#lang');
const prompt = document.querySelector('#prompt');
const status = document.querySelector('#status');
const draft = document.querySelector('#draft');
const clipboardStatus = document.querySelector('#copy-status');
function render(preserveDraft = false) {
  const text = copy[language];
  document.documentElement.lang = language;
  languageButton.textContent = language === 'en' ? 'Español' : 'English';
  languageButton.lang = language === 'en' ? 'es' : 'en';
  for (const node of document.querySelectorAll('[data-copy]')) node.textContent = text[node.dataset.copy];
  prompt.textContent = text.prompt + '\n\n' + text.inquiry;
  if (!preserveDraft) draft.value = text.sample;
  status.textContent = '';
  clipboardStatus.textContent = '';
}
languageButton.addEventListener('click',()=> {
  const edited = draft.value !== copy[language].sample;
  language = language === 'en' ? 'es' : 'en';
  render(edited);
});
document.querySelector('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(prompt.textContent); clipboardStatus.textContent=copy[language].copied; }
  catch { clipboardStatus.textContent=copy[language].manual; }
});
form.addEventListener('submit', event => {event.preventDefault(); status.textContent = copy[language].approved;});
form.addEventListener('input', () => {status.textContent='';});
document.querySelector('#restart-practice').addEventListener('click',()=>{form.reset();render();});
render();
