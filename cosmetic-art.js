'use strict';

// Each outfit has its own silhouette, hairstyle and accessories.
let cosmeticArtId = 0;
function drawCosmeticCharacter(svg, item, awakening) {
  const artId = `cosArt${++cosmeticArtId}`;
  const hairBack = {
    peach: '<path d="M80 75q-5-49 70-50 75 1 70 50l10 79q-17 20-38 8-42 16-84 0-22 12-38-8z"/>',
    mint: '<path d="M76 89q-6-61 74-64 80 3 74 64l-4 55q-35 24-70 8-35 16-70-8z"/>',
    lavender: '<path d="M79 81q-2-54 71-56 73 2 71 56l-7 71-15 34-13-9 9-39H105l9 39-13 9-15-34z"/>',
    sky: '<path d="M83 82q-4-55 65-58 71 0 72 59l-9 38H89zM193 42q22-29 43-8 20 21-5 54-15 18-11 44-28-22-20-52z"/>',
    rose: '<path d="M85 77q-4-52 64-52 70 0 68 56l-8 54H91z"/><ellipse cx="151" cy="26" rx="27" ry="20"/>',
    gold: '<path d="M81 76q-3-47 69-51 72 4 69 51l-8 65H89z"/><ellipse cx="150" cy="23" rx="26" ry="19"/>'
  };
  const hairFront = {
    peach: '<path d="M80 97q-9-65 64-70 64-8 76 59l-12 16-4-30q-30 6-49-19-15 29-66 35l-4 16z"/>',
    mint: '<path d="M79 98q-8-67 71-72 79 6 71 72l-11 7-5-40q-37 14-67-6-20 25-48 28l-3 20z"/>',
    lavender: '<path d="M79 96q-4-63 69-70 71 2 73 67l-13 10-7-37q-30 1-51-20-24 23-59 24l-4 32z"/>',
    sky: '<path d="M80 97q-10-66 67-71 63 0 73 62l-12 14-5-35q-40 0-64-16-15 26-49 37l-4 15z"/>',
    rose: '<path d="M79 99q-7-62 62-72 69-4 79 58l-10 18-7-32q-36 0-56-23-21 26-57 38l-4 18z"/>',
    gold: '<path d="M80 97q-7-62 69-71 72 5 71 65l-11 12-7-35q-28 3-52-21-23 24-59 36l-5 20z"/>'
  };
  const clothes = {
    peach: '<path d="M115 158q35-9 70 0l-8 32 30 54q-57 21-114 0l30-54z" fill="url(#cosCloth)" stroke="var(--edge)" stroke-width="4"/><path d="M119 186q31 10 62 0l3 8q-34 12-68 0z" fill="#ffe1ac"/><path d="M104 238q46 15 92 0" fill="none" stroke="#ffdfc6" stroke-width="4"/>',
    mint: '<path d="M112 157q38-10 76 0l8 57-46 12-46-12z" fill="url(#cosCloth)" stroke="var(--edge)" stroke-width="4"/><path d="M109 210l-4 35 39 2 6-25 6 25 39-2-4-35z" fill="url(#cosCloth)" stroke="var(--edge)" stroke-width="4"/><path d="M122 159l8 2 6 32h28l6-32 8-2-6 48h-44z" fill="#5d9a85" stroke="#42715f" stroke-width="2"/>',
    lavender: '<path d="M112 157q38-9 76 0l-5 46 23 40q-56 16-112 0l23-40z" fill="url(#cosCloth)" stroke="var(--edge)" stroke-width="4"/><path d="M130 161l20 23 20-23M121 208l-8 31M140 212l-3 31M160 212l3 31M179 208l8 31" fill="none" stroke="#f2dcff" stroke-width="3"/><path d="M150 179v28" stroke="#8366aa" stroke-width="3"/>',
    sky: '<path d="M112 200l-6 48 38 1 6-27 6 27 38-1-6-48z" fill="#577fa8" stroke="#405f80" stroke-width="4"/><path d="M111 157q39-12 78 0l7 52q-46 14-92 0z" fill="url(#cosCloth)" stroke="var(--edge)" stroke-width="4"/><path d="M130 158l20 19 20-19M150 177v37" fill="none" stroke="#e2f3ff" stroke-width="4"/>',
    rose: '<path d="M115 158q35-10 70 0l-7 29q17 22 38 65-66 22-132 0 21-43 38-65z" fill="url(#cosCloth)" stroke="var(--edge)" stroke-width="4"/><path d="M121 187q29 9 58 0l4 8q-33 10-66 0z" fill="#f7cfdf"/><path d="M99 244q51 16 102 0" fill="none" stroke="#ffd3e4" stroke-width="4"/>',
    gold: '<path d="M119 183h62q26 34 37 69-68 22-136 0 11-35 37-69z" fill="url(#cosCloth)" stroke="var(--edge)" stroke-width="4"/><path d="M113 156l37 5 37-5 8 35q-45 13-90 0z" fill="#f5dba3" stroke="var(--edge)" stroke-width="4"/><path d="M130 157l30 35 12-2-31-33z" fill="#c48d39"/><path d="M107 196q43 12 86 0" fill="none" stroke="#ad7530" stroke-width="7"/>'
  };
  const accessories = {
    peach: '<path d="M192 53l-15-10 1 19 15-6 14 6 1-19z" fill="#f4a9a3" stroke="#a96360" stroke-width="2"/>',
    mint: '<path d="M182 48l17 8" stroke="#e7cd85" stroke-width="5" stroke-linecap="round"/><path d="M186 45q5-12 15-9-1 10-15 9z" fill="#78b693"/>',
    lavender: '<g fill="#c0a0ed" stroke="#7558a3" stroke-width="2"><path d="M102 65l-14-7 1 15 13-6 12 7 1-16z"/><path d="M105 174l5 12-6 10-6-10zM195 174l-5 12 6 10 6-10z"/></g>',
    sky: '<path d="M88 51q8-27 48-28 40-4 60 25l-10 8-95 4z" fill="#90c9ed" stroke="#527fa7" stroke-width="3"/><path d="M91 52q68-11 117 4-1 9-15 9-48-10-102-1z" fill="#acd9f3" stroke="#527fa7" stroke-width="3"/>',
    rose: '<g fill="#ee97b7" stroke="#a65d87" stroke-width="2"><circle cx="190" cy="41" r="7"/><circle cx="199" cy="47" r="7"/><circle cx="190" cy="53" r="7"/><circle cx="183" cy="47" r="7"/></g><circle cx="191" cy="47" r="4" fill="#f5d37c"/><path d="M142 169l8 9 8-9" fill="none" stroke="#e9b963" stroke-width="3"/>',
    gold: '<path d="M102 47q48-35 96 0" fill="none" stroke="#e7bd62" stroke-width="6"/><g fill="#edc471" stroke="#a97a31" stroke-width="2"><circle cx="118" cy="33" r="5"/><circle cx="135" cy="26" r="5"/><circle cx="151" cy="23" r="7"/><circle cx="168" cy="26" r="5"/><circle cx="184" cy="33" r="5"/></g><path d="M151 31v12" stroke="#e7bd62" stroke-width="3"/>'
  };
  const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  group.setAttribute('class', 'cosmetic-character');
  group.style.setProperty('--edge', item.outfit[1]);
  group.innerHTML = `
    <defs>
      <linearGradient id="${artId}Hair" x2=".2" y2="1"><stop stop-color="${item.hair[0]}"/><stop offset="1" stop-color="${item.hair[1]}"/></linearGradient>
      <linearGradient id="${artId}Cloth" x2=".2" y2="1"><stop stop-color="${item.outfit[0]}"/><stop offset="1" stop-color="${item.outfit[1]}"/></linearGradient>
    </defs>
    <g fill="url(#cosHair)" stroke="${item.hair[1]}" stroke-width="4" stroke-linejoin="round">${hairBack[item.id]}</g>
    <path d="M119 219l-4 36 19 3 10-39M156 219l10 39 19-3-4-36" fill="#f1bb9d" stroke="#a67560" stroke-width="3"/>
    <path d="M115 248q-12 5-16 13-2 8 13 9l24-1q5-8-2-19zM185 248q12 5 16 13 2 8-13 9l-24-1q-5-8 2-19z" fill="${item.hair[1]}" stroke="#684c3d" stroke-width="3"/>
    <path d="M115 158q-17 2-25 23l-13 26q0 10 12 13 7 1 12-8l17-25M185 158q17 2 25 23l13 26q0 10-12 13-7 1-12-8l-17-25" fill="url(#cosCloth)" stroke="var(--edge)" stroke-width="4" stroke-linejoin="round"/>
    <path d="M78 204q-10 8-7 16 4 8 13 4l11-10M222 204q10 8 7 16-4 8-13 4l-11-10" fill="#f5c5a7" stroke="#a67560" stroke-width="3"/>
    ${clothes[item.id]}
    <path d="M133 143v19q17 13 34 0v-19" fill="#f4c4a6" stroke="#a67560" stroke-width="3"/>
    <g fill="#f5c5a7" stroke="#a67560" stroke-width="3"><ellipse cx="82" cy="106" rx="10" ry="14"/><ellipse cx="218" cy="106" rx="10" ry="14"/><path d="M83 92q0-50 67-51 67 1 67 51v24q-4 41-67 48-63-7-67-48z"/></g>
    <g fill="#e99487" opacity=".7"><ellipse cx="101" cy="124" rx="12" ry="6"/><ellipse cx="199" cy="124" rx="12" ry="6"/></g>
    <g class="eyes" fill="#594437"><ellipse cx="119" cy="105" rx="8" ry="12"/><ellipse cx="181" cy="105" rx="8" ry="12"/><g fill="#fff8e7"><circle cx="121" cy="101" r="2.5"/><circle cx="183" cy="101" r="2.5"/></g></g>
    <path d="M141 131q9 9 18 0" fill="none" stroke="#91594c" stroke-width="3" stroke-linecap="round"/>
    <g fill="url(#cosHair)" stroke="${item.hair[1]}" stroke-width="4" stroke-linejoin="round">${hairFront[item.id]}</g>
    ${accessories[item.id]}
    ${awakening > 0 ? '<g class="awaken-spark" fill="#ffe29a" stroke="#be8a32" stroke-width="1.5"><path d="M58 90l4-12 4 12 12 4-12 4-4 12-4-12-12-4zM237 131l4-12 4 12 12 4-12 4-4 12-4-12-12-4z"/></g>' : ''}
  `;
  group.innerHTML = group.innerHTML.replaceAll('url(#cosHair)', `url(#${artId}Hair)`).replaceAll('url(#cosCloth)', `url(#${artId}Cloth)`);
  svg.append(group);
}
