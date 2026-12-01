import { workshopCopy } from './workshop-copy.js?v=outright-1';

const byId = id => document.getElementById(id);
const replyTitle = byId('reply-title');
const replyDetail = byId('reply-detail');
const replyStatus = byId('reply-status');
const advance = byId('advance');
const copyReply = byId('copy-reply');
const languageButton = byId('language');
let language = 'en';
let phase = 0;
let assignee = 'owner';

function paragraph(text, tag = 'p') {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function showStage() {
  const copy = workshopCopy[language];
  byId('step-label').textContent = copy.stageLabels[phase];
  replyTitle.textContent = copy.stageTitles[phase];
  advance.textContent = copy.actions[phase];
  copyReply.hidden = phase < 2;
  replyStatus.textContent = phase === 3 ? copy.recorded : '';
  replyDetail.replaceChildren();
  if (phase === 0) {
    replyDetail.append(paragraph(copy.initial));
  } else if (phase === 1) {
    const caution = paragraph(copy.draftNote, 'div');
    caution.className = 'draft-review';
    replyDetail.append(paragraph(copy.badDraft, 'blockquote'), caution);
  } else if (phase === 2) {
    const label = paragraph(copy.ownerLabel, 'label');
    label.htmlFor = 'assignee';
    label.className = 'followup-choice';
    const choice = document.createElement('select');
    choice.id = 'assignee';
    for (const value of ['owner', 'coordinator']) choice.add(new Option(copy[value], value));
    choice.value = assignee;
    choice.addEventListener('change', () => { assignee = choice.value; });
    label.append(choice);
    replyDetail.append(paragraph(copy.approvedReply, 'blockquote'), paragraph(copy.approvedNote), label);
  } else {
    const notes = document.createElement('ul');
    notes.className = 'log-list';
    for (const line of [copy.status, copy.assignedTo + ' — ' + copy[assignee], copy.nextAction, copy.pending]) {
      notes.append(paragraph(line, 'li'));
    }
    replyDetail.append(notes);
  }
}

function prompt(copy) {
  return copy.prompt + '\n\n' + copy.sampleText;
}

function render() {
  const copy = workshopCopy[language];
  document.documentElement.lang = language;
  document.title = copy.title + ' | Operator.ink';
  languageButton.textContent = copy.alternate;
  languageButton.lang = copy.alternateLanguage;
  document.querySelectorAll('[data-copy]').forEach(element => {
    element.textContent = copy[element.dataset.copy];
  });
  document.querySelectorAll('[data-alt]').forEach(element => {
    element.alt = copy[element.dataset.alt];
  });
  byId('sample-prompt').textContent = prompt(copy);
  byId('prompt-status').replaceChildren();
  showStage();
}

async function copyText(text, output) {
  const copy = workshopCopy[language];
  try {
    await navigator.clipboard.writeText(text);
    output.textContent = copy.copied;
  } catch {
    const fallback = document.createElement('textarea');
    fallback.readOnly = true;
    fallback.value = text;
    fallback.setAttribute('aria-label', copy.copyHelp);
    output.replaceChildren(copy.copyHelp, fallback);
    fallback.select();
  }
}

advance.addEventListener('click', () => {
  phase = (phase + 1) % 4;
  if (phase === 0) assignee = 'owner';
  showStage();
  replyTitle.focus({ preventScroll: true });
});
replyTitle.tabIndex = -1;
languageButton.addEventListener('click', () => {
  language = language === 'en' ? 'es' : 'en';
  render();
});
copyReply.addEventListener('click', () => copyText(workshopCopy[language].approvedReply, replyStatus));
byId('copy-prompt').addEventListener('click', () => copyText(prompt(workshopCopy[language]), byId('prompt-status')));

render();
