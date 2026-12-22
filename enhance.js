'use strict';

const chances = [100, 85, 70, 60, 50, 40, 35, 30, 25, 20, 15];
const maxEnhancement = chances.length;
state.enhancement = Number.isInteger(state.enhancement) ? Math.max(0, Math.min(maxEnhancement, state.enhancement)) : 0;
state.recoveryRank = Number.isInteger(state.recoveryRank) ? Math.max(0, Math.min(maxEnhancement, state.recoveryRank)) : 0;
const awakeningChances = [100, 80, 60, 40, 20];
const maxAwakening = awakeningChances.length;
state.awakeningLevel = Number.isInteger(state.awakeningLevel)
  ? Math.max(0, Math.min(maxAwakening, state.awakeningLevel))
  : (state.awakened === true ? 1 : 0);
if (state.enhancement < 10) state.awakeningLevel = 0;
state.awakened = state.awakeningLevel > 0;
const enhanceButton = byId('enhanceButton');
const garden = document.querySelector('.garden');
const aura = document.createElement('div');
aura.className = 'enhance-aura';
aura.setAttribute('aria-hidden', 'true');
for (let i = 0; i < 8; i++) {
  const spark = document.createElement('span');
  spark.textContent = '✦';
  spark.style.setProperty('--i', i);
  aura.append(spark);
}
byId('petArea').prepend(aura);
function enhanceCost() { return 10 + state.enhancement * 5; }
function recoveryCost() { return 100 * state.recoveryRank; }
function awakeningCost() { return 100 * (state.awakeningLevel + 1); }
function renderEnhancement() {
  const rank = state.enhancement;
  const complete = rank >= maxEnhancement;
  byId('enhanceBadge').textContent = `+${rank}`;
  byId('enhanceChance').textContent = complete ? 'MAX' : `${successChance(chances[rank])}%`;
  byId('successBonus').textContent = `행복 성공률 보너스 +${happinessBonus()}%p · 성공률 최대 100%`;
  byId('enhanceCost').textContent = complete ? '—' : `${enhanceCost()} 코인`;
  byId('enhanceBonus').textContent = `+${rank * 3}`;
  enhanceButton.disabled = complete;
  enhanceButton.textContent = complete ? '✨ 최대 강화 달성' : `✨ +${rank + 1} 강화하기`;
  if (state.recoveryRank <= rank) state.recoveryRank = 0;
  byId('recoverButton').disabled = !state.recoveryRank || state.coins < recoveryCost();
  byId('recoverButton').textContent = state.recoveryRank
    ? `↩ +${state.recoveryRank} 강화 복구 · ${recoveryCost()}코인`
    : '↩ 강화 복구';
  byId('recoverInfo').textContent = state.recoveryRank
    ? `이전 강화 +${state.recoveryRank}로 복구할 수 있어요. 필요 코인은 ${recoveryCost()}개예요.`
    : '강화 실패 후 복구할 수 있어요. 복구 가격은 이전 강화 단계 × 100코인이에요.';
  garden.dataset.enhance = rank === 0 ? '0' : rank < 4 ? '1' : rank < 7 ? '2' : '3';
  garden.classList.toggle('awakened', state.awakened);
  garden.dataset.awakening = state.awakeningLevel;
  const awakening = state.awakeningLevel;
  byId('awakenButton').disabled = rank < 10 || awakening >= maxAwakening;
  byId('awakenButton').textContent = awakening >= maxAwakening
    ? '✦ 각성 최대 달성'
    : `✦ 각성 Lv.${awakening + 1} 도전`;
  byId('awakenInfo').textContent = rank < 10
    ? `각성 Lv.${awakening} / 5 · 강화 +10 달성 시 도전할 수 있어요.`
    : awakening >= maxAwakening
      ? '각성 Lv.5 / 5 · 일당 6배'
      : `각성 Lv.${awakening} / 5 · 성공률 ${successChance(awakeningChances[awakening])}% · ${awakeningCost()}코인 · 실패 시 각성 Lv.0, 복구 불가`;
  renderAppearance(rank);
  const trainDescription = document.querySelector('[data-action="train"] small');
  trainDescription.textContent = `경험치 +${18 + rank * 3} · 행복 +12 · 체력 −15`;
}
let enhanceTimer;
enhanceButton.addEventListener('click', () => {
  const rank = state.enhancement;
  const result = byId('enhanceResult');
  if (rank >= maxEnhancement) return;
  if (state.coins < enhanceCost()) {
    result.dataset.result = 'warning';
    result.textContent = '코인이 부족해요. 일용직 뛰기로 코인을 모아주세요.';
    return;
  }
  state.coins -= enhanceCost();
  const success = Math.random() * 100 < successChance(chances[rank]);
  if (success) {
    state.enhancement++;
    result.dataset.result = 'success';
    result.textContent = `강화 성공! +${state.enhancement} 달성 · 아이 돌보기 XP가 3 증가했어요.`;
    note(`✨ ${state.name} 강화 성공! +${state.enhancement} 달성`);
    say(`강화 성공! +${state.enhancement}`);
  } else {
    if (rank > 1) state.recoveryRank = Math.max(state.recoveryRank, rank);
    state.level = 1;
    state.xp = 0;
    state.enhancement = 1;
    result.dataset.result = 'failure';
    result.textContent = '세맘 가져가~! 레벨 1, 강화 +1로 초기화됐어요.';
    note(`${state.name} 강화 실패 · 레벨 1, 강화 +1로 초기화`);
    say('세맘 가져가~!');
  }
  garden.classList.remove('enhance-success', 'enhance-failure');
  clearTimeout(enhanceTimer);
  void garden.offsetWidth;
  garden.classList.add(success ? 'enhance-success' : 'enhance-failure');
  enhanceTimer = setTimeout(() => garden.classList.remove('enhance-success', 'enhance-failure'), 1100);
  render();
  renderEnhancement();
  save();
});
byId('awakenButton').addEventListener('click', () => {
  const level = state.awakeningLevel;
  if (state.enhancement < 10 || level >= maxAwakening) return;
  const result = byId('enhanceResult');
  if (state.coins < awakeningCost()) {
    result.dataset.result = 'warning';
    result.textContent = '각성에 필요한 코인이 부족해요.';
    return;
  }
  state.coins -= awakeningCost();
  const success = Math.random() * 100 < successChance(awakeningChances[level]);
  state.awakeningLevel = success ? level + 1 : 0;
  state.awakened = state.awakeningLevel > 0;
  result.dataset.result = success ? 'success' : 'failure';
  result.textContent = success
    ? `각성 Lv.${state.awakeningLevel} 달성! 일당 ${state.awakeningLevel + 1}배가 적용돼요.`
    : '각성 실패! 각성 Lv.0으로 초기화됐어요. 각성 단계는 복구할 수 없어요.';
  note(success ? `✦ ${state.name} 각성 Lv.${state.awakeningLevel} 달성` : `${state.name} 각성 실패 · Lv.0 초기화`);
  say(success ? '각성했어!' : '다시 도전할게!');
  garden.classList.remove('enhance-success', 'enhance-failure');
  void garden.offsetWidth;
  garden.classList.add(success ? 'enhance-success' : 'enhance-failure');
  clearTimeout(enhanceTimer);
  enhanceTimer = setTimeout(() => garden.classList.remove('enhance-success', 'enhance-failure'), 1100);
  render();
  renderEnhancement();
  save();
});
byId('recoverButton').addEventListener('click', () => {
  if (!state.recoveryRank || state.recoveryRank <= state.enhancement || state.coins < recoveryCost()) return;
  const cost = recoveryCost();
  state.coins -= cost;
  state.enhancement = state.recoveryRank;
  state.recoveryRank = 0;
  const result = byId('enhanceResult');
  result.dataset.result = 'success';
  result.textContent = `강화 +${state.enhancement} 복구 완료! 외형도 복구됐어요.`;
  note(`${state.name} 강화 +${state.enhancement} 복구 · ${cost}코인 사용`);
  say('강화가 복구됐어!');
  garden.classList.remove('enhance-success', 'enhance-failure');
  void garden.offsetWidth;
  garden.classList.add('enhance-success');
  clearTimeout(enhanceTimer);
  enhanceTimer = setTimeout(() => garden.classList.remove('enhance-success'), 1100);
  render();
  renderEnhancement();
  save();
});
renderEnhancement();
