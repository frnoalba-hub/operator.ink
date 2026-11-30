const buttons = [...document.querySelectorAll('[data-wheel]')];
const wheelStatus = document.querySelector('#wheel-status');
const wheelResult = document.querySelector('#wheel-result');
const wheelDiscs = [...document.querySelectorAll('.wheel-display span')];
let state = 'empty';
const transitions = { empty:'receive', pending:'approve', approved:'spin' };
const captions = { empty:'Queue empty · 0 credits', pending:'Demo Viewer · 1 earned credit · approval pending', approved:'Demo Viewer · 1 credit · approved', spun:'Demo Viewer · 0 credits · one credit consumed' };
function updateWheel() {
  for (const button of buttons) button.disabled = button.dataset.wheel !== 'reset' && button.dataset.wheel !== transitions[state];
  wheelStatus.textContent = captions[state];
  wheelResult.textContent = state === 'spun' ? 'Demo Viewer · Tell a 10-second ghost story' : 'Waiting for the host';
  for (const disc of wheelDiscs) disc.classList.toggle('spinning', state === 'spun');
}
for (const button of buttons) button.addEventListener('click', () => {
  const action = button.dataset.wheel;
  if (action === 'reset') state = 'empty';
  else if (action === transitions[state]) state = {receive:'pending',approve:'approved',spin:'spun'}[action];
  updateWheel();
});
const miss = document.querySelector('#english-miss');
const repair = document.querySelector('#english-repair');
const word = document.querySelector('#english-word');
const result = document.querySelector('#english-result');
miss.addEventListener('click',()=>{word.classList.add('active-word');repair.disabled=false;result.textContent='One word is pending: like';});
repair.addEventListener('click',()=>{word.classList.remove('active-word');repair.disabled=true;result.textContent='Phrase complete after correcting one word';});
const creator = document.querySelector('#creator-list');
const creatorReplays = [
  ['operator-live', 'Operator Live', 'Choose a sample event in the catalog.', 'Preview selected · Top Taps'],
  ['xylothia', 'Xylothia', 'Replay two large gifts arriving together.', 'First gift enters · second gift waits'],
  ['top-taps', 'Top Taps', 'Send three taps from Demo Viewer.', 'Demo Viewer · 3 taps · rank 1'],
  ['tap-tap', 'Tap Tap', 'Trigger the reminder manually.', 'Tap to support the stream'],
  ['quiereme', 'Quiéreme', 'Replay the timed call to action.', '♥ → Follow the stream'],
  ['blender', 'Blender character development', 'Preview the animation-preservation check.', 'Lighting changed · 13 actions retained'],
  ['fireworks', 'Fireworks', 'Trigger the host finale.', '✦  ✧  ✦  Finale triggered'],
  ['battle-strength', 'Battle Strength', 'Add a fictional contribution to the local side.', 'Demo contribution +50 · local score 50'],
  ['gift-cinematics', 'Gift Cinematics', 'Trigger one supported gift.', 'Gift received · cinematic cue played'],
  ['rose-curtain', 'Rose Curtain', 'Replay a gift combo from Demo Viewer.', '❀  ❀  ❀  Demo Viewer · floral effect capped'],
  ['moonstone-cascade', 'Moonstone Cascade', 'Replay the themed stone cascade.', '◆  ◇  ◆  Demo Viewer · stone cascade'],
  ['mimic-curtain', 'Mimic Curtain', 'Trigger the sample higher-tier response.', 'Treasure curtain · scroll finale'],
  ['batallas', 'Batallas', 'Replay a contribution and an alert.', 'Battle display updates · gift alert appears'],
];

for (const [id, title, description, reaction] of creatorReplays) {
  const card = document.createElement('article');
  const heading = document.createElement('h3');
  const text = document.createElement('p');
  const preview = document.createElement('output');
  const button = document.createElement('button');
  card.id = id;
  heading.textContent = title;
  text.textContent = description;
  preview.className = 'creator-preview';
  preview.setAttribute('aria-live', 'polite');
  preview.textContent = 'Ready';
  button.textContent = 'Replay sample';
  button.setAttribute('aria-label', 'Replay ' + title + ' sample');
  button.addEventListener('click', () => {
    const active = preview.classList.toggle('active');
    preview.textContent = active ? reaction : 'Ready';
    button.textContent = active ? 'Reset sample' : 'Replay sample';
    button.setAttribute('aria-label', (active ? 'Reset ' : 'Replay ') + title + ' sample');
  });
  card.append(heading, text, preview, button);
  creator.append(card);
}
const fragment = location.hash.slice(1);
const linkedReplay = creatorReplays.some(([id]) => id === fragment) && document.getElementById(fragment);
if (linkedReplay) linkedReplay.scrollIntoView();
