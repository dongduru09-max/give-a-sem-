'use strict';

const childCosmeticCatalog = [
  { id: 'child-peach', name: '복숭아 리본', price: 10000, hair: '#a8674d', cloth: '#efadad', shade: '#c87983', accessory: 'bow' },
  { id: 'child-mint', name: '민트 모자', price: 50000, hair: '#72503d', cloth: '#a2d9be', shade: '#69a28a', accessory: 'cap' },
  { id: 'child-lavender', name: '라벤더 안경', price: 100000, hair: '#9479bd', cloth: '#c7b1ed', shade: '#8f76bb', accessory: 'glasses' },
  { id: 'child-sky', name: '하늘색 스카프', price: 250000, hair: '#597fa8', cloth: '#a5d2f2', shade: '#6698c2', accessory: 'scarf' },
  { id: 'child-rose', name: '장미 꽃장식', price: 500000, hair: '#b76987', cloth: '#efabc8', shade: '#bf7498', accessory: 'flower' },
  { id: 'child-gold', name: '황금별 축제복', price: 1000000, hair: '#bb8b45', cloth: '#f6d684', shade: '#c59845', accessory: 'star' }
];
function childAccessory(type, cy, r, neck) {
  const y = cy - r + 5;
  return {
    bow: `<path d="M101 ${y+8}l-13-7 1 15 12-6 12 6 1-15z" fill="#eb91a4" stroke="#a85c72" stroke-width="2"/>`,
    cap: `<path d="M${80-r} ${y+6}q${r} -27 ${r*2} 0l-4 5q-${r} -5-${r*2-4} 0z" fill="#85c5a5" stroke="#528970" stroke-width="3"/>`,
    glasses: `<g fill="none" stroke="#765894" stroke-width="2.5"><circle cx="${80-r*.42}" cy="${cy+4}" r="8"/><circle cx="${80+r*.42}" cy="${cy+4}" r="8"/><path d="M74 ${cy+4}h12"/></g>`,
    scarf: `<path d="M62 ${neck}q18 9 36 0l-3 8q-15 7-30 0zM88 ${neck+7}l8-2 2 18-8-2z" fill="#7bb9e4" stroke="#5686b2" stroke-width="2"/>`,
    flower: `<g fill="#e18eaf" stroke="#ad6789" stroke-width="1.5"><circle cx="100" cy="${y+5}" r="5"/><circle cx="107" cy="${y+9}" r="5"/><circle cx="101" cy="${y+15}" r="5"/><circle cx="95" cy="${y+10}" r="5"/></g><circle cx="101" cy="${y+10}" r="3" fill="#ffe094"/>`,
    star: `<path d="M99 ${y+1}l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#f6cb58" stroke="#a8792f" stroke-width="2"/><path d="M75 ${neck+13}l5-7 5 7-5 7z" fill="#ffe29b" stroke="#ad8139" stroke-width="2"/>`
  }[type] || '';
}

const childStages = [
  { max: 1, cy: 151, head: 29, shoulder: 19, hip: 205, color: '#efb5c6', shade: '#cb829d', name: '아기' },
  { max: 3, cy: 118, head: 29, shoulder: 20, hip: 192, color: '#f4c67d', shade: '#ca9255', name: '유아' },
  { max: 6, cy: 94, head: 27, shoulder: 22, hip: 174, color: '#9acbb4', shade: '#609980', name: '어린이' },
  { max: 10, cy: 75, head: 25, shoulder: 24, hip: 163, color: '#8fb8e2', shade: '#587fa9', name: '초등학생' },
  { max: 14, cy: 61, head: 23, shoulder: 26, hip: 155, color: '#c3ace8', shade: '#8c72b5', name: '청소년' },
  { max: 17, cy: 50, head: 21, shoulder: 28, hip: 149, color: '#e9a584', shade: '#b9755a', name: '청소년' },
  { max: Infinity, cy: 43, head: 20, shoulder: 30, hip: 145, color: '#a7bc91', shade: '#71885f', name: '성인' }
];
let lastChildAge;
function renderChild(age, cosmeticId = null) {
  const cacheKey = `${age}:${cosmeticId || ''}`;
  if (lastChildAge === cacheKey) return;
  lastChildAge = cacheKey;
  const index = childStages.findIndex(stage => age <= stage.max);
  const s = childStages[index];
  const cosmetic = childCosmeticCatalog.find(item => item.id === cosmeticId);
  const { cy, head: r, shoulder: w, hip } = s;
  const neck = cy + r - 2, top = cy - r - 12;
  const baby = index === 0;
  const legs = baby
    ? '<path d="M65 199q-12 3-15 12 0 7 10 5l18-11M95 199q12 3 15 12 0 7-10 5l-18-11" fill="#f1bf9d" stroke="#a97961" stroke-width="3"/>'
    : `<path d="M${80-w+3} ${hip-5}l4 ${214-hip}h14l5-${214-hip}M${80+w-3} ${hip-5}l-4 ${214-hip}h-14l-5-${214-hip}" fill="#637a89" stroke="#475e6a" stroke-width="3" stroke-linejoin="round"/>
       <path d="M${80-w+5} 208q-11 1-14 9 1 6 23 4l5-9zM${80+w-5} 208q11 1 14 9-1 6-23 4l-5-9z" fill="#806154" stroke="#60483e" stroke-width="3"/>`;
  const pack = index >= 2 && index <= 4
    ? `<rect x="${80+w-5}" y="${neck+9}" width="15" height="${Math.max(16,hip-neck-16)}" rx="7" fill="#d6a16c" stroke="#9b724c" stroke-width="2.5"/>` : '';
  const hair = baby
    ? `<path d="M72 ${cy-r+5}q-2-10 7-12 8 0 8 8" fill="none" stroke="${cosmetic?.hair || '#79563f'}" stroke-width="3" stroke-linecap="round"/>`
    : `<path d="M${80-r-2} ${cy+1}q-4-${r+12} ${r+2}-${r+12} 12-8 ${r+3} 7 4 ${r+8}-2 ${r+14}l-4-13q-${r-3} 2-${r-8}-12-10 14-${r-5} 18z" fill="${cosmetic?.hair || '#78533d'}" stroke="#573c2c" stroke-width="3" stroke-linejoin="round"/>`;
  const container = document.getElementById('childFigure');
  container.dataset.growth = index;
  container.innerHTML = `<svg viewBox="0 ${top} 160 ${230-top}" role="img" aria-label="아이 ${age}세, ${s.name}">
    <defs><linearGradient id="childClothes" x2=".2" y2="1"><stop stop-color="${cosmetic?.cloth || s.color}"/><stop offset="1" stop-color="${cosmetic?.shade || s.shade}"/></linearGradient></defs>
    <ellipse cx="80" cy="220" rx="${w+11}" ry="6" fill="#59483b" opacity=".22"/>
    ${pack}${legs}
    <path d="M${80-w} ${neck+5}q-9 8-14 26-3 10 5 12 6 1 10-7l13-22M${80+w} ${neck+5}q9 8 14 26 3 10-5 12-6 1-10-7l-13-22" fill="url(#childClothes)" stroke="${s.shade}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="${65-w}" cy="${neck+39}" r="6" fill="#f3c2a2" stroke="#ad7b61" stroke-width="2"/><circle cx="${95+w}" cy="${neck+39}" r="6" fill="#f3c2a2" stroke="#ad7b61" stroke-width="2"/>
    <path d="M${80-w} ${neck+4}q${w} -8 ${w*2} 0l5 ${hip-neck-4}q-${w+5} 9-${w*2+10} 0z" fill="url(#childClothes)" stroke="${s.shade}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M69 ${neck+1}q11 13 22 0" fill="none" stroke="#fff0d7" stroke-width="3"/>
    <ellipse cx="80" cy="${cy}" rx="${r}" ry="${r+2}" fill="#f6c9a9" stroke="#a97961" stroke-width="3"/>
    ${hair}
    ${cosmetic ? childAccessory(cosmetic.accessory, cy, r, neck) : ''}
    <g fill="#594235"><ellipse cx="${80-r*.42}" cy="${cy+4}" rx="3.5" ry="5"/><ellipse cx="${80+r*.42}" cy="${cy+4}" rx="3.5" ry="5"/></g>
    <g fill="#e99b8d" opacity=".7"><ellipse cx="${80-r*.67}" cy="${cy+13}" rx="5" ry="3"/><ellipse cx="${80+r*.67}" cy="${cy+13}" rx="5" ry="3"/></g>
    <path d="M75 ${cy+15}q5 5 10 0" fill="none" stroke="#965e4d" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
}
