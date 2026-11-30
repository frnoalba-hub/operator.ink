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
