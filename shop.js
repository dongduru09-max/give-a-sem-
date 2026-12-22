'use strict';

const allCosmetics = [...cosmeticCatalog, ...childCosmeticCatalog];
const validCosmeticIds = new Set(allCosmetics.map(item => item.id));
state.ownedCosmetics = Array.isArray(state.ownedCosmetics)
  ? [...new Set(state.ownedCosmetics.filter(id => validCosmeticIds.has(id)))] : [];
if (!cosmeticCatalog.some(item => item.id === state.equippedCosmetic && state.ownedCosmetics.includes(item.id))) {
  state.equippedCosmetic = null;
}
if (!childCosmeticCatalog.some(item => item.id === state.equippedChildCosmetic && state.ownedCosmetics.includes(item.id))) {
  state.equippedChildCosmetic = null;
}
const shopMessage = byId('shopMessage');
const formatWon = value => `${value.toLocaleString('ko-KR')}원`;
function childPreview(svg, item) {
  svg.innerHTML = `<path d="M48 140q32-14 64 0l12 70q-44 13-88 0z" fill="${item.cloth}" stroke="${item.shade}" stroke-width="4"/>
    <ellipse cx="80" cy="103" rx="38" ry="40" fill="#f6c9a9" stroke="#a97961" stroke-width="3"/>
    <path d="M42 103q-5-47 38-49 42 0 39 45l-7 4-4-23q-17 5-30-9-16 19-32 21z" fill="${item.hair}" stroke="#654633" stroke-width="3"/>
    <g fill="#594235"><ellipse cx="65" cy="106" rx="4" ry="6"/><ellipse cx="95" cy="106" rx="4" ry="6"/></g>
    <path d="M74 123q6 6 12 0" fill="none" stroke="#965e4d" stroke-width="2.5" stroke-linecap="round"/>
    ${childAccessory(item.accessory, 103, 38, 140)}`;
}
function renderShopSection(catalog, containerId, equippedKey, isChild) {
  const container = byId(containerId);
  container.replaceChildren();
  for (const item of catalog) {
    const card = document.createElement('article');
    card.className = 'shop-card';
    const preview = document.createElement('div');
    preview.className = 'shop-preview';
    preview.setAttribute('aria-hidden', 'true');
    const previewSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    previewSvg.setAttribute('viewBox', isChild ? '20 35 120 190' : '45 0 210 280');
    if (isChild) childPreview(previewSvg, item);
    else drawCosmeticCharacter(previewSvg, item, 0);
    preview.append(previewSvg);
    const title = document.createElement('strong');
    title.textContent = item.name;
    const price = document.createElement('small');
    const coins = item.price / COIN_VALUE;
    const owned = state.ownedCosmetics.includes(item.id);
    const equipped = state[equippedKey] === item.id;
    price.textContent = owned ? '0코인 · 구매 완료' : `${formatWon(item.price)} · ${coins.toLocaleString('ko-KR')}코인`;
    const button = document.createElement('button');
    button.type = 'button';
    button.disabled = equipped;
    button.textContent = equipped ? '장착 중 · 0코인' : owned ? '0코인 장착' : '구매·장착';
    button.addEventListener('click', () => {
      if (!state.ownedCosmetics.includes(item.id)) {
        if (state.coins < coins) {
          shopMessage.textContent = `코인이 부족해요. ${coins - state.coins}코인이 더 필요해요.`;
          return;
        }
        state.coins -= coins;
        state.ownedCosmetics.push(item.id);
      }
      state[equippedKey] = item.id;
      shopMessage.textContent = `${item.name} 외형을 장착했어요.`;
      note(`${item.name} 외형을 장착했어요.`);
      render();
      renderEnhancement();
      renderShop();
      save();
    });
    card.append(preview, title, price, button);
    container.append(card);
  }
}
function renderShop() {
  byId('defaultStyle').disabled = !state.equippedCosmetic;
  byId('defaultChildStyle').disabled = !state.equippedChildCosmetic;
  renderShopSection(cosmeticCatalog, 'shopItems', 'equippedCosmetic', false);
  renderShopSection(childCosmeticCatalog, 'childShopItems', 'equippedChildCosmetic', true);
}
for (const [buttonId, key, message] of [
  ['defaultStyle', 'equippedCosmetic', '세맘이 기본 외형으로 돌아왔어요.'],
  ['defaultChildStyle', 'equippedChildCosmetic', '아이가 기본 외형으로 돌아왔어요.']
]) {
  byId(buttonId).addEventListener('click', () => {
    state[key] = null;
    shopMessage.textContent = message;
    render();
    renderEnhancement();
    renderShop();
    save();
  });
}
renderShop();
renderEnhancement();
