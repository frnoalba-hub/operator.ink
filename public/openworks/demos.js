import { creatorCaptures } from './creator-captures.js?v=2';

const miss = document.querySelector('#english-miss');
const repair = document.querySelector('#english-repair');
const word = document.querySelector('#english-word');
const result = document.querySelector('#english-result');
miss.addEventListener('click',()=>{word.classList.add('active-word');repair.disabled=false;result.textContent='One word is pending: like';});
repair.addEventListener('click',()=>{word.classList.remove('active-word');repair.disabled=true;result.textContent='Phrase complete after correcting one word';});
const creator = document.querySelector('#creator-list');
for (const { id, title, description, alt, poster, video, type } of creatorCaptures) {
  const card = document.createElement('article');
  const heading = document.createElement('h3');
  const text = document.createElement('p');
  card.id = id;
  heading.textContent = title;
  text.textContent = description;
  text.id = id + '-description';

  const capture = document.createElement('figure');
  capture.className = 'creator-capture';
  if (video) {
    const player = document.createElement('video');
    player.controls = true;
    player.playsInline = true;
    player.preload = 'none';
    player.poster = poster;
    player.setAttribute('aria-label', alt);
    player.setAttribute('aria-describedby', text.id);
    const source = document.createElement('source');
    source.src = video;
    source.type = type;
    player.append(source);
    capture.append(player);
  } else {
    const link = document.createElement('a');
    const image = document.createElement('img');
    link.href = poster;
    image.src = poster;
    image.alt = alt;
    image.loading = 'lazy';
    link.append(image);
    capture.append(link);
  }
  card.append(heading, capture, text);
  creator.append(card);
}
const fragment = location.hash.slice(1);
const linkedCapture = creatorCaptures.some(({ id }) => id === fragment) && document.getElementById(fragment);
if (linkedCapture) linkedCapture.scrollIntoView();
