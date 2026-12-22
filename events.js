'use strict';

const surpriseEvents = [
  {
    title: '갑자기 내리는 비',
    description: '밖에 나섰는데 비가 내려요. 세맘은 어떻게 할까요?',
    choices: [
      { label: '처마 밑에서 쉬기 · 체력 +15', effects: { energy: 15 }, result: '비를 피하며 잠깐 쉬었어요.' },
      { label: '빗속 산책하기 · 행복 +12, 체력 −5', effects: { happy: 12, energy: -5 }, result: '빗소리를 들으며 걸었어요.' }
    ]
  },
  {
    title: '아이의 그림 선물',
    description: '아이가 세맘에게 직접 그린 그림을 건넸어요.',
    choices: [
      { label: '그림을 칭찬하기 · 행복 +18', effects: { happy: 18 }, result: '그림을 칭찬하며 함께 웃었어요.' },
      { label: '함께 그림 그리기 · 경험치 +12, 체력 −5', effects: { xp: 12, energy: -5 }, result: '아이와 그림을 그리며 배웠어요.' }
    ]
  },
  {
    title: '따뜻한 도시락',
    description: '이웃이 정성껏 만든 도시락을 나눠 줬어요.',
    choices: [
      { label: '맛있게 먹기 · 포만감 +20', effects: { food: 20 }, result: '도시락을 맛있게 먹었어요.' },
      { label: '함께 나누기 · 행복 +15, 포만감 +8', effects: { happy: 15, food: 8 }, result: '이웃과 도시락을 나눴어요.' }
    ]
  },
  {
    title: '뜻밖의 휴식 시간',
    description: '잠깐 여유가 생겼어요. 무엇을 할까요?',
    choices: [
      { label: '잠깐 눈 붙이기 · 체력 +20', effects: { energy: 20 }, result: '짧은 낮잠으로 기운을 냈어요.' },
      { label: '오늘 일 정리하기 · 경험치 +10', effects: { xp: 10 }, result: '하루를 돌아보며 배움을 얻었어요.' }
    ]
  },
  {
    title: '새로운 놀이 발견',
    description: '놀이터에서 재미있는 놀이를 발견했어요.',
    choices: [
      { label: '신나게 놀아 주기 · 행복 +15, 체력 −5', effects: { happy: 15, energy: -5 }, result: '즐거운 놀이 시간을 보냈어요.' },
      { label: '놀이 방법 익히기 · 경험치 +12', effects: { xp: 12 }, result: '새로운 놀이 방법을 익혔어요.' }
    ]
  }
];
const eventPanel = byId('randomEvent');
if (!Number.isInteger(state.pendingEvent) || !surpriseEvents[state.pendingEvent]) state.pendingEvent = null;

function renderEvent() {
  const event = state.pendingEvent === null ? null : surpriseEvents[state.pendingEvent];
  eventPanel.hidden = !event;
  if (!event) return;
  byId('eventTitle').textContent = `✨ ${event.title}`;
  byId('eventDescription').textContent = event.description;
  const choices = byId('eventChoices');
  choices.replaceChildren();
  event.choices.forEach(choice => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = choice.label;
    button.addEventListener('click', () => {
      if (state.pendingEvent === null) return;
      for (const key of ['food', 'happy', 'energy']) {
        state[key] = limit(state[key] + (choice.effects[key] || 0));
      }
      state.pendingEvent = null;
      note(choice.result);
      say(choice.result);
      if (choice.effects.xp) gainXp(choice.effects.xp);
      renderEvent();
      render();
      renderEnhancement();
      save();
    });
    choices.append(button);
  });
}
function maybeTriggerEvent() {
  if (state.pendingEvent !== null || Math.random() >= 0.15) return;
  state.pendingEvent = Math.floor(Math.random() * surpriseEvents.length);
  renderEvent();
  eventPanel.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}
renderEvent();
