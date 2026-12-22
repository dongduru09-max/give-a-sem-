'use strict';

const SAVE_KEY = 'mongle-garden-v1';
const initial = () => ({ name: '세맘', level: 1, xp: 0, coins: 40, food: 80, happy: 75, energy: 85, logs: ['세맘이 정원에 도착했어요.'] });
let state = initial();
try {
  const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
  if (saved && typeof saved.name === 'string' && Number.isInteger(saved.level) && saved.level >= 1 &&
      ['xp', 'coins', 'food', 'happy', 'energy'].every(k => Number.isFinite(saved[k]) && saved[k] >= 0) &&
      Array.isArray(saved.logs) && saved.logs.every(v => typeof v === 'string')) {
    state = { ...saved, name: saved.name.slice(0, 12), food: Math.min(100, saved.food), happy: Math.min(100, saved.happy), energy: Math.min(100, saved.energy) };
    if (state.name === '몽글이') state.name = '세맘';
  }
} catch (_) { /* Storage may be unavailable in private browsing. */ }

const byId = id => document.getElementById(id);
const limit = n => Math.max(0, Math.min(100, n));
const required = () => 60 + (state.level - 1) * 20;
let speechTimer;
function say(message) {
  byId('speech').textContent = message;
  clearTimeout(speechTimer);
  speechTimer = setTimeout(() => { byId('speech').textContent = '오늘도 같이 놀자!'; }, 3500);
}
function note(message) {
  state.logs.unshift(message);
  state.logs = state.logs.slice(0, 5);
}
function save() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (_) { /* Game remains playable without storage. */ }
}
function render() {
  byId('coins').textContent = state.coins;
  byId('petName').textContent = state.name;
  byId('level').textContent = `레벨 ${state.level}`;
  byId('childAge').textContent = `아이 나이 ${state.level}세`;
  renderChild(state.level, state.equippedChildCosmetic);
  byId('gardenLevel').textContent = `LV. ${state.level}`;
  byId('xpText').textContent = `${state.xp} / ${required()} XP`;
  byId('xpBar').style.width = `${state.xp / required() * 100}%`;
  const percent = Math.floor(state.xp / required() * 100);
  byId('xpPercent').textContent = `${percent}%`;
  byId('xpProgress').setAttribute('aria-valuenow', percent);
  for (const key of ['food', 'happy', 'energy']) {
    byId(`${key}Text`).textContent = `${state[key]} / 100`;
    byId(`${key}Bar`).style.width = `${state[key]}%`;
  }
  const stage = state.level >= 10 ? 3 : state.level >= 5 ? 2 : 1;
  document.querySelector('.garden').dataset.stage = stage;
  byId('stage').textContent = ['','🌱 돌봄 새내기','🌿 익숙한 돌봄','🌸 돌봄 달인'][stage];
  byId('crown').hidden = stage !== 3;
  byId('crown').style.display = stage === 3 ? '' : 'none';
  const list = byId('log');
  list.replaceChildren();
  state.logs.forEach(message => {
    const item = document.createElement('li');
    item.textContent = message;
    list.append(item);
  });
  renderFever();
}
let feverDisplayKey;
function workBaseReward() {
  return 15 * ((state.enhancement || 0) + 1) * (1 + (state.awakeningLevel || (state.awakened ? 1 : 0)));
}
function happinessBonus() {
  return Math.floor(limit(state.happy) / 20);
}
function successChance(base) {
  return Math.min(100, base + happinessBonus());
}
function renderFever() {
  const remaining = Math.max(0, Math.ceil(((state.feverUntil || 0) - Date.now()) / 1000));
  const active = remaining > 0;
  const baseReward = workBaseReward();
  const displayKey = `${remaining}:${baseReward}`;
  if (feverDisplayKey === displayKey) return;
  feverDisplayKey = displayKey;
  byId('feverBanner').classList.toggle('active', active);
  byId('feverTitle').textContent = active ? '🔥 피버타임!' : '⚡ 피버타임 대기 중';
  byId('feverInfo').textContent = active ? '일용직 일당 3배가 적용돼요!' : '일용직 근무 시 20% 확률 · 20초간 일당 3배';
  byId('feverClock').textContent = active ? `${remaining}초` : '';
  byId('workReward').textContent = `코인 +${baseReward * (active ? 3 : 1)} · 체력 −20 · 포만감 −6 · 행복 −5`;
}
function gainXp(amount) {
  state.xp += amount;
  while (state.xp >= required()) {
    state.xp -= required();
    state.level++;
    note(`${state.name} 레벨 업! 레벨 ${state.level} 달성`);
    say(`레벨 ${state.level}이 되었어!`);
  }
}
const actions = {
  feed() {
    if (state.food >= 100) return say('배가 불러!');
    if (state.coins < 5) return say('코인이 부족해. 일용직을 뛰어 보자!');
    state.coins -= 5;
    state.food = limit(state.food + 20);
    note(`${state.name}가 밥을 먹었어요.`);
    say('밥 맛있다!');
    gainXp(3);
    return true;
  },
  rest() {
    if (state.energy >= 100) return say('체력이 가득해!');
    state.energy = limit(state.energy + 25);
    state.food = limit(state.food - 5);
    note(`${state.name}가 잠을 잤어요.`);
    say('쿨쿨…');
    return true;
  },
  train() {
    if (state.energy < 15) return say('아이를 돌보기 전에 쉬고 싶어.');
    state.energy -= 15;
    state.food = limit(state.food - 4);
    state.happy = limit(state.happy + 12);
    note(`${state.name}가 아이를 돌봤어요.`);
    say('아이를 잘 돌봤어!');
    gainXp(18 + (state.enhancement || 0) * 3);
    return true;
  },
  work() {
    if (state.energy < 20) return say('일하기 전에 조금 쉬고 싶어.');
    if (state.food < 6) return say('일하기 전에 밥을 먹고 싶어.');
    const now = Date.now();
    const triggered = !(state.feverUntil > now) && Math.random() < 0.2;
    if (triggered) state.feverUntil = now + 20000;
    const reward = workBaseReward() * (state.feverUntil > now ? 3 : 1);
    state.energy -= 20;
    state.food = limit(state.food - 6);
    state.happy = limit(state.happy - 5);
    state.coins += reward;
    note(`${state.name}가 일용직을 뛰고 ${reward}코인을 벌었어요.`);
    say(triggered ? '피버타임 시작!' : `일당 ${reward}코인을 받았어!`);
    gainXp(8);
    return true;
  }
};
document.querySelectorAll('[data-action]').forEach(button => {
  button.addEventListener('click', () => {
    setScene(button.dataset.action);
    const completed = actions[button.dataset.action]();
    if (completed) maybeTriggerEvent();
    render();
    renderEnhancement();
    save();
  });
});
const dialog = byId('nameDialog');
byId('rename').addEventListener('click', () => {
  byId('nameInput').value = state.name;
  dialog.showModal();
  byId('nameInput').select();
});
byId('cancelName').addEventListener('click', () => dialog.close());
byId('nameForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = byId('nameInput').value.trim();
  if (!name) return;
  state.name = name;
  note(`친구의 이름을 ${name}(으)로 바꿨어요.`);
  dialog.close();
  render();
  save();
  say('새 이름이 마음에 들어!');
});

// Small illustrated flowers and grass tufts across the meadow.
const ns = 'http://www.w3.org/2000/svg';
let seed = 29;
function random() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
function shape(tag, attrs) {
  const node = document.createElementNS(ns, tag);
  Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
  return node;
}
for (let i = 0; i < 65; i++) {
  const x = random() * 700, y = 285 + random() * 200, scale = .55 + (y - 280) / 250;
  const group = shape('g', { transform: `translate(${x} ${y}) scale(${scale})` });
  if (i % 3 === 0) {
    group.append(shape('path', { d: 'M0 0q-2-7 0-12', stroke: '#547b50', 'stroke-width': 1.5, fill: 'none' }));
    const color = ['#fff2ca', '#f2c4bd', '#ead6ef'][i % 4];
    for (let j = 0; j < 5; j++) {
      const angle = j * Math.PI * 2 / 5;
      group.append(shape('circle', { cx: Math.cos(angle) * 3, cy: -13 + Math.sin(angle) * 3, r: 2.6, fill: color }));
    }
    group.append(shape('circle', { cx: 0, cy: -13, r: 2, fill: '#dfad58' }));
  } else {
    group.append(shape('path', { d: 'M-5 0l-2-5M0 0l1-8M4 0l3-4', stroke: '#5e8358', 'stroke-width': 1.6, 'stroke-linecap': 'round', fill: 'none', opacity: .65 }));
  }
  byId('flowers').append(group);
}
render();
setInterval(renderFever, 250);
