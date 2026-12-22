'use strict';

// Everyday hairstyles and clothing for the caregiver.
const appearanceStyles = [
  ['#765342','#49352e','#563b31','#94ac85','#557b68','편안한 일상복'],
  ['#79513b','#513627','#573b2b','#a5b98a','#64816a','묶은 머리'],
  ['#875e43','#60402d','#65452e','#dfad9a','#ad7868','분홍 카디건'],
  ['#805c42','#543c2b','#60442e','#a5bb8d','#688365','돌봄 앞치마'],
  ['#73503d','#483329','#513629','#b6a8ce','#786c98','머리핀'],
  ['#8d6549','#61432f','#664831','#9ac3cf','#547e91','둥근 안경'],
  ['#75513e','#493328','#54372b','#c7a6be','#88667d','아기띠'],
  ['#896448','#5a3d2a','#60452e','#dfc38c','#a78a51','외출 가방'],
  ['#79543f','#50372a','#573c2d','#d5a0b7','#a26784','챙 넓은 모자'],
  ['#805b43','#533a2c','#5b3d2d','#d9b995','#9f7956','꽃무늬 돌봄 앞치마'],
  ['#91684a','#63432e','#69472e','#d3a16e','#9c724d','돌봄 전문가 의상'],
  ['#c99b69','#855637','#815335','#f5d790','#bd8d42','각성 Lv.1 · 반짝이는 장식'],
  ['#d6a3c3','#89577e','#835675','#d2b4f3','#8865bd','각성 Lv.2 · 빛의 날개'],
  ['#e1b982','#99623a','#94623d','#f6b8c6','#c66f96','각성 Lv.3 · 황금 망토'],
  ['#f0cb84','#b57b35','#996b32','#f2cf76','#b98035','각성 Lv.4 · 보석 왕관'],
  ['#ffe6a2','#c58a35','#a27633','#fff0a8','#d29b44','각성 Lv.5 · 찬란한 후광']
];
const appearanceFront = [
  '',
  '',
  '<g fill="#e6b5a1" stroke="#9d6e61" stroke-width="2"><path d="M115 160l23 12-12 33-13 7zM185 160l-23 12 12 33 13 7z"/></g>',
  '<path d="M129 164l6 1 3 13h24l3-13 6-1-3 23 10 28q-28 9-56 0l10-28z" fill="#f5e3bf" stroke="#ad9069" stroke-width="2.5"/><path d="M139 194h22l-2 12h-18z" fill="#e6cba4" stroke="#ad9069" stroke-width="2"/>',
  '<path d="M192 61l14 6" stroke="#edc275" stroke-width="5" stroke-linecap="round"/><path d="M194 57l12 5" stroke="#f4d795" stroke-width="3" stroke-linecap="round"/>',
  '<g fill="none" stroke="#715345" stroke-width="3"><ellipse cx="119" cy="106" rx="17" ry="15"/><ellipse cx="181" cy="106" rx="17" ry="15"/><path d="M136 104q14-9 28 0M102 103l-15-5M198 103l15-5"/></g>',
  '<path d="M119 163l9-2 42 54-8 6zM172 162l9 3-39 57-9-6z" fill="#8da9b1" stroke="#607e87" stroke-width="2"/><path d="M125 195q25-10 50 0l-5 31q-20 10-40 0z" fill="#96b1b7" stroke="#607e87" stroke-width="2.5"/><circle cx="151" cy="187" r="11" fill="#f5c7aa" stroke="#a67560" stroke-width="2"/><path d="M141 184q4-13 15-7" fill="none" stroke="#765342" stroke-width="3" stroke-linecap="round"/>',
  '<path d="M206 194q7-14 17-4" fill="none" stroke="#86623d" stroke-width="4"/><path d="M210 199l23-4 8 31-28 5z" fill="#d4a96d" stroke="#86623d" stroke-width="3"/><path d="M214 207l22-4" stroke="#ae824d" stroke-width="2"/>',
  '<path d="M90 48q9-29 47-29 39-4 57 24l-8 11-88 3z" fill="#e2c291" stroke="#9b784e" stroke-width="3"/><path d="M85 49q64-15 119 1 12 5 3 10-60-11-119 1-13-4-3-12z" fill="#ecd1a2" stroke="#9b784e" stroke-width="3"/>',
  '<g fill="#d888a0"><circle cx="98" cy="49" r="5"/><circle cx="105" cy="46" r="5"/><circle cx="109" cy="53" r="5"/><circle cx="101" cy="57" r="5"/></g><circle cx="103" cy="51" r="3" fill="#f5d579"/><path d="M135 219l3-5 3 5-3 4zM159 219l3-5 3 5-3 4z" fill="#d888a0"/>',
  '<path d="M112 165l13 8-8 33M188 165l-13 8 8 33" fill="none" stroke="#e4bf82" stroke-width="4"/><circle cx="176" cy="177" r="6" fill="#f3d079" stroke="#9c7435" stroke-width="2"/>',
  '<path d="M102 43q48-35 96 0" fill="none" stroke="#d4a13e" stroke-width="5"/><g fill="#fff0be" stroke="#bf8f36" stroke-width="1.5"><circle cx="121" cy="30" r="5"/><circle cx="137" cy="24" r="5"/><circle cx="153" cy="22" r="6"/><circle cx="169" cy="25" r="5"/><circle cx="185" cy="31" r="5"/></g>',
  '<g fill="#fff1a8" stroke="#c38a31" stroke-width="1.8"><path d="M105 70l3-9 3 9 9 3-9 3-3 9-3-9-9-3zM194 74l3-8 3 8 8 3-8 3-3 8-3-8-8-3z"/><path d="M150 177l7 10-7 11-7-11z" fill="#e6a7df"/></g>',
  '<g fill="#f1ddff" stroke="#a77bd1" stroke-width="2"><path d="M111 159l25 13-9 13-22-13zM189 159l-25 13 9 13 22-13z"/><path d="M147 180l3-7 3 7 7 3-7 3-3 7-3-7-7-3z" fill="#fff1aa"/></g>',
  '<g fill="#f5d177" stroke="#ad7431" stroke-width="2"><path d="M110 162l19 8-9 33-12 8 8-33zM190 162l-19 8 9 33 12 8-8-33z"/><path d="M131 205q19 9 38 0l-3 7q-16 8-32 0z"/></g>',
  '<path d="M112 43l-4-24 21 11 21-26 21 26 21-11-4 24z" fill="#efbb4d" stroke="#a06a25" stroke-width="3" stroke-linejoin="round"/><g fill="#c375ba" stroke="#94568b" stroke-width="1.5"><path d="M150 14l7 11-7 10-7-10z"/><circle cx="127" cy="34" r="3"/><circle cx="173" cy="34" r="3"/></g>',
  '<g class="awaken-spark" fill="#fff3aa" stroke="#d49c31" stroke-width="1.5"><path d="M86 89l4-12 4 12 12 4-12 4-4 12-4-12-12-4zM210 89l4-12 4 12 12 4-12 4-4 12-4-12-12-4z"/><path d="M132 198l4-9 4 9 9 4-9 4-4 9-4-9-9-4zM162 198l4-9 4 9 9 4-9 4-4 9-4-9-9-4z"/></g>'
];
const appearanceBack = {
  1: '<g fill="#72503b" stroke="#563b31" stroke-width="3"><circle cx="150" cy="25" r="17"/><path d="M137 29q13-7 26 0" fill="none" stroke="#c99872"/></g>',
  11: '<g class="awaken-spark" fill="#ffe69a" stroke="#cf9630" stroke-width="2"><path d="M42 90l4-12 4 12 12 4-12 4-4 12-4-12-12-4zM250 117l4-10 4 10 10 4-10 4-4 10-4-10-10-4zM60 204l3-9 3 9 9 3-9 3-3 9-3-9-9-3z"/></g>',
  12: '<g fill="#e6d3ff" stroke="#a482ce" stroke-width="3" stroke-linejoin="round"><path d="M111 164Q59 151 12 95q-1 35 27 58-18-4-31-18 9 34 42 48-15 0-26-8 15 29 78 36z"/><path d="M189 164q52-13 99-69 1 35-27 58 18-4 31-18-9 34-42 48 15 0 26-8-15 29-78 36z"/><path d="M99 183Q51 167 28 131M201 183q48-16 71-52" fill="none" stroke="#fff3ff" stroke-width="4"/></g>',
  13: '<g stroke="#b88138" stroke-width="3" stroke-linejoin="round"><path d="M113 155Q74 179 48 251q37 25 102 13 65 12 102-13-26-72-65-96l-17 25h-40z" fill="#d383a7"/><path d="M103 173q-20 26-40 72M197 173q20 26 40 72" fill="none" stroke="#f5ca71" stroke-width="5"/></g>',
  15: '<g class="awaken-spark" fill="none" stroke="#e6b948" stroke-width="3"><circle cx="150" cy="128" r="112" stroke-dasharray="3 7"/><path d="M150 8v-8M65 40l-7-7M235 40l7-7M37 128H24M263 128h13M70 224l-10 10M230 224l10 10"/><circle cx="150" cy="128" r="103" opacity=".45"/></g>'
};
function renderAppearance(rank) {
  const svg = document.querySelector('.pet');
  const body = svg.querySelector('.pet-body');
  const visualRank = state.awakened && rank >= 10 ? 10 + state.awakeningLevel : rank;
  const palette = appearanceStyles[visualRank];
  for (const [id, colors] of [['body', palette.slice(0, 2)], ['outfit', palette.slice(3, 5)]]) {
    const stops = byId(id).querySelectorAll('stop');
    stops[0].setAttribute('stop-color', colors[0]);
    stops[1].setAttribute('stop-color', colors[1]);
  }
  body.querySelectorAll('[stroke="#ac8060"], [data-pet-outline]').forEach(node => {
    node.setAttribute('data-pet-outline', '');
    node.setAttribute('stroke', palette[2]);
  });
  svg.querySelectorAll('.appearance-layer').forEach(node => node.remove());
  const makeLayer = () => {
    const layer = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    layer.setAttribute('class', 'appearance-layer');
    return layer;
  };
  const back = makeLayer();
  for (const [step, markup] of Object.entries(appearanceBack)) {
    if (visualRank >= Number(step)) back.insertAdjacentHTML('beforeend', markup);
  }
  body.insertBefore(back, body.firstChild);
  const front = makeLayer();
  for (let step = 1; step <= visualRank; step++) front.insertAdjacentHTML('beforeend', appearanceFront[step]);
  body.append(front);
  svg.dataset.rank = rank;
  svg.setAttribute('aria-label', `세맘 ${palette[5]} 외형`);
  byId('appearanceName').textContent = palette[5];
}
