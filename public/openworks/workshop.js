import { workshopCopy } from './workshop-copy.js?v=1';

const scenarios = [
  { events: ['gift-1', 'gift-1'], expected: { turns: 1, saved: 0, phase: 'waiting' } },
  { events: ['gift-1', 'select'], expected: { turns: 1, saved: 0, phase: 'selected' } },
  { events: ['gift-1', 'select', 'start'], expected: { turns: 0, saved: 1, phase: 'result' } },
  { events: ['gift-1', 'gift-2', 'select', 'start', 'replay'], expected: { turns: 1, saved: 1, phase: 'replayed' } },
];

function startSpin(state) {
  if (state.phase !== 'selected' || state.turns < 1) return;
  state.turns--;
  state.saved++;
  state.phase = 'result';
}

function trace(events, rules) {
  const state = { turns: 0, saved: 0, phase: 'waiting' };
  const gifts = new Set();
  for (const event of events) {
    if (event.startsWith('gift-')) {
      if (rules.duplicate === 'apply' || !gifts.has(event)) state.turns++;
      gifts.add(event);
    }
    if (event === 'select' && state.turns > 0) {
      state.phase = 'selected';
      if (rules.trigger === 'select') startSpin(state);
    }
    if (event === 'start') startSpin(state);
    if (event === 'replay' && state.phase === 'result') {
      if (rules.replay === 'charge' && state.turns > 0) state.turns--;
      state.phase = 'replayed';
    }
  }
  return state;
}

const select = id => document.getElementById(id);
const rulesForm = select('rules-form');
const resultSection = select('results');
const resultRows = select('result-rows');
const status = select('check-status');
const handoff = select('copy-handoff');
const languageButton = select('language');
let language = 'en';
let results;
let changed = false;

function prompt(copy) {
  return [copy.briefTitle, ...copy.brief.map(rule => '– ' + rule), '', copy.promptTask].join('\n');
}

function stateLabel(state, copy) {
  return [copy.phase[state.phase], copy.turns(state.turns), copy.saved(state.saved)].join(' · ');
}

function renderResults() {
  const copy = workshopCopy[language];
  resultSection.hidden = !results;
  resultRows.replaceChildren();
  handoff.disabled = true;
  status.textContent = changed ? copy.changed : '';
  if (!results) return;

  results.forEach(({ expected, observed, passed }, index) => {
    const row = document.createElement('tr');
    const name = document.createElement('th');
    name.scope = 'row';
    name.textContent = copy.testNames[index];
    row.append(name);
    for (const state of [expected, observed]) {
      const cell = document.createElement('td');
      cell.textContent = stateLabel(state, copy);
      row.append(cell);
    }
    const result = document.createElement('td');
    result.textContent = passed ? copy.pass : copy.fail;
    result.className = passed ? 'pass' : 'fail';
    row.append(result);
    resultRows.append(row);
  });
  const passed = results.filter(result => result.passed).length;
  const allPassed = passed === results.length;
  status.textContent = copy.score(passed, results.length) + ' ' + (allPassed ? copy.ready : copy.tryAgain);
  handoff.disabled = !allPassed;
}

function render() {
  const copy = workshopCopy[language];
  document.documentElement.lang = language;
  document.title = copy.title + ' | Operator.ink';
  languageButton.textContent = copy.alternate;
  languageButton.lang = copy.alternateLang;
  document.querySelectorAll('[data-copy]').forEach(element => {
    element.textContent = copy[element.dataset.copy];
  });
  document.querySelectorAll('[data-label]').forEach(element => {
    element.setAttribute('aria-label', copy[element.dataset.label]);
  });
  document.querySelectorAll('[data-placeholder]').forEach(element => {
    element.placeholder = copy[element.dataset.placeholder];
  });
  select('brief-list').replaceChildren(...copy.brief.map(rule => {
    const item = document.createElement('li');
    item.textContent = rule;
    return item;
  }));
  select('ai-prompt').textContent = prompt(copy);
  select('prompt-status').replaceChildren();
  select('handoff-status').replaceChildren();
  renderResults();
}

function run() {
  changed = false;
  const rules = Object.fromEntries(new FormData(rulesForm));
  results = scenarios.map(({ events, expected }) => {
    const observed = trace(events, rules);
    const passed = expected.turns === observed.turns && expected.saved === observed.saved && expected.phase === observed.phase;
    return { expected, observed, passed };
  });
  select('handoff-status').replaceChildren();
  renderResults();
}

async function copyText(value, target) {
  const copy = workshopCopy[language];
  try {
    await navigator.clipboard.writeText(value);
    target.textContent = copy.copied;
  } catch {
    const text = document.createElement('textarea');
    text.readOnly = true;
    text.value = value;
    text.setAttribute('aria-label', copy.copyHelp);
    target.replaceChildren(copy.copyHelp, text);
    text.select();
  }
}

languageButton.addEventListener('click', () => {
  language = language === 'en' ? 'es' : 'en';
  render();
});
rulesForm.addEventListener('submit', event => {
  event.preventDefault();
  run();
});
rulesForm.addEventListener('change', () => {
  results = undefined;
  changed = true;
  select('handoff-status').replaceChildren();
  renderResults();
});
rulesForm.addEventListener('reset', () => {
  results = undefined;
  changed = false;
  select('handoff-status').replaceChildren();
  renderResults();
});
select('use-rules').addEventListener('click', () => {
  select('trigger').value = 'start';
  select('duplicate').value = 'ignore';
  select('replay').value = 'visual';
  run();
});
select('copy-prompt').addEventListener('click', () => copyText(prompt(workshopCopy[language]), select('prompt-status')));
handoff.addEventListener('click', () => {
  if (!results?.every(result => result.passed)) return;
  const copy = workshopCopy[language];
  const tests = results.map(({ expected, observed }, index) =>
    [copy.testNames[index], copy.expected + ' — ' + stateLabel(expected, copy),
      copy.observed + ' — ' + stateLabel(observed, copy), copy.pass].join(' | ')
  );
  const lines = [copy.handoffHeading, copy.workshopOnly, '', ...copy.brief, '', ...tests, '', copy.nextStep];
  const note = select('transfer').value.trim();
  if (note) lines.push('', copy.transferLabel, note);
  copyText(lines.join('\n'), select('handoff-status'));
});

render();
