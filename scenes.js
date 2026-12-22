'use strict';

const sceneNames = { home: '집', feed: '식당', rest: '침실', train: '놀이터', work: '공사 현장' };
const sceneArt = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
sceneArt.setAttribute('viewBox', '0 0 700 490');
sceneArt.setAttribute('preserveAspectRatio', 'xMidYMid slice');
sceneArt.setAttribute('class', 'scene-art');
sceneArt.setAttribute('aria-hidden', 'true');
const gardenScene = document.querySelector('.garden');
gardenScene.querySelector('.landscape').style.display = 'none';
gardenScene.prepend(sceneArt);

const windowView = `<g stroke="#976e50" stroke-width="7" stroke-linejoin="round">
  <rect x="45" y="36" width="180" height="139" rx="5" fill="#c6e2dc"/>
  <path d="M49 126q37-48 83-8 42-43 89-10v63H49z" fill="#9ab88a" stroke="none"/>
  <path d="M49 145q45-29 91-7t81-13v46H49z" fill="#76996e" stroke="none"/>
  <circle cx="184" cy="65" r="15" fill="#ffedb9" stroke="none"/>
  <path d="M135 40v130M49 103h171" fill="none" stroke-width="5"/>
  <path d="M39 176h192" stroke-width="9" stroke-linecap="round"/>
</g>`;
const plant = `<g stroke="#58744f" stroke-width="3" stroke-linecap="round">
  <path d="M0 0q-7-48-25-62M0 0q5-51 27-76M0 0q-1-45 0-84" fill="none"/>
  <g fill="#83a76c"><ellipse cx="-21" cy="-56" rx="9" ry="19" transform="rotate(-42 -21 -56)"/><ellipse cx="23" cy="-68" rx="9" ry="19" transform="rotate(40 23 -68)"/><ellipse cy="-80" rx="9" ry="17"/></g>
  <path d="M-21-4h42l-6 33h-30z" fill="#bd805f" stroke="#996344"/><path d="M-23-6h46v8h-46z" fill="#d59b74" stroke="#996344"/>
</g>`;
function room(wall, floor, extra) {
  return `<rect width="700" height="490" fill="${wall}"/>
    <path d="M0 270h700v220H0z" fill="${floor}"/>
    <path d="M0 269h700" stroke="#9f795f" stroke-width="8"/>
    <g stroke="#936b50" stroke-width="2" opacity=".25">
      <path d="M0 323h700M0 392h700M0 470h700M110 273L35 490M254 273l-22 217M410 273l22 217M568 273l83 217"/>
    </g>${extra}`;
}
const scenePictures = {
  home: room('#efdbc0', '#c79a74', `
    <path d="M0 0h700v14H0z" fill="#dfc3a4"/>
    ${windowView}
    <g stroke="#9f725c" stroke-width="4" stroke-linejoin="round">
      <rect x="443" y="102" width="218" height="145" rx="20" fill="#c88f80"/>
      <rect x="455" y="114" width="93" height="87" rx="15" fill="#dfa99a"/>
      <rect x="552" y="114" width="96" height="87" rx="15" fill="#dfa99a"/>
      <path d="M435 207q12-16 24-3h185q14-15 24 2v49H435z" fill="#d79b8d"/>
      <path d="M452 254v18M650 254v18" stroke-width="8"/>
      <path d="M470 155l27-13 16 34-30 12z" fill="#edc6a0"/>
    </g>
    <ellipse cx="351" cy="399" rx="245" ry="62" fill="#e0b59b" stroke="#b88169" stroke-width="3"/>
    <ellipse cx="351" cy="399" rx="217" ry="49" fill="none" stroke="#f0ceaf" stroke-width="4"/>
    <g transform="translate(48 244)">${plant}</g>
    <g stroke="#976c4d" stroke-width="4" fill="#bb906b"><rect x="270" y="55" width="72" height="67" rx="3"/><rect x="279" y="64" width="54" height="49" fill="#e9cf9f"/><path d="M281 103l17-22 15 14 9-15 10 23z" fill="#94ab7e" stroke="none"/></g>`),
  feed: room('#f0d2ad', '#bd8e69', `
    <path d="M0 31h700v16H0z" fill="#bd8c64"/>
    <g stroke="#8c6147" stroke-width="4">
      <path d="M124 0v61M575 0v61" fill="none"/>
      <path d="M99 64q24-25 50 0l9 17H90zM550 64q24-25 50 0l9 17h-68z" fill="#ddaa62"/>
      <path d="M96 82h56M545 82h58" stroke="#ffe0a1" stroke-width="7"/>
      <rect x="279" y="40" width="142" height="109" rx="5" fill="#65785c"/>
      <path d="M299 65h100M299 83h65M299 101h91M299 120h48" stroke="#e6d9b5" stroke-width="3"/>
      <path d="M0 189h213v68H0zM487 189h213v68H487z" fill="#b76e57"/>
      <path d="M0 236h220v24H0zM480 236h220v24H480z" fill="#d18e6d"/>
      <path d="M15 209h180M506 209h180" stroke="#db9775"/>
      <path d="M33 227h148l-8 17H40zM519 227h148l-7 17H526z" fill="#e0b88b"/>
      <path d="M86 244v54M610 244v54" stroke-width="9"/>
    </g>
    <g fill="#f6e9cf" stroke="#b38d68" stroke-width="2"><ellipse cx="110" cy="228" rx="29" ry="6"/><ellipse cx="582" cy="228" rx="29" ry="6"/></g>
    <g fill="#d39b55"><ellipse cx="110" cy="225" rx="15" ry="5"/><ellipse cx="582" cy="225" rx="15" ry="5"/></g>
    <path d="M0 336h700" stroke="#d1aa85" stroke-width="5" opacity=".5"/>`),
  rest: room('#d9d8e5', '#b8a0a2', `
    <rect x="468" y="35" width="174" height="144" rx="5" fill="#7986a6" stroke="#86768a" stroke-width="7"/>
    <path d="M475 140q44-31 79-5t82-9v47H475z" fill="#687b91"/>
    <path d="M565 58a21 21 0 1 0 21 27 22 22 0 0 1-21-27z" fill="#f6e3a6"/>
    <path d="M555 40v132M475 104h161" stroke="#b1a4af" stroke-width="5"/>
    <g stroke="#88788a" stroke-width="4" stroke-linejoin="round">
      <rect x="27" y="139" width="242" height="104" rx="18" fill="#ac91a2"/>
      <path d="M25 216l224-8 74 65-256 16z" fill="#eee1d8"/>
      <path d="M68 250l199-17 56 40-256 16z" fill="#a49fcb"/>
      <path d="M67 287v24M305 275v22" stroke-width="8"/>
      <path d="M51 202q35-16 77-3l13 21q-47 15-83 3z" fill="#f9ebd8"/>
    </g>
    <g stroke="#987f77" stroke-width="4"><path d="M348 191v65M326 258h44" fill="none"/><path d="M326 157h44l10 35h-64z" fill="#eed49e"/></g>
    <ellipse cx="390" cy="406" rx="222" ry="54" fill="#c5adc3" stroke="#a28da6" stroke-width="3"/>`),
  train: `<rect width="700" height="490" fill="#c5e0df"/>
    <circle cx="565" cy="68" r="32" fill="#f9e5a9"/>
    <g fill="#f7f0d8"><path d="M42 75q0-15 18-17 9-21 31-4 20-4 27 16z"/><path d="M302 48q3-13 17-13 12-18 30-1 18-1 22 13z"/></g>
    <path d="M0 206q89-66 176-17t170-3q100-46 190 5t164-20v319H0z" fill="#a4c290"/>
    <path d="M0 250q145-37 283-7t417-15v262H0z" fill="#87ad7c"/>
    <g stroke="#a17e5e" stroke-width="5" stroke-linecap="round">
      <path d="M0 220h700M0 235h700" stroke="#bd9c77"/>
      <path d="M10 212v35M42 212v35M74 212v35M106 212v35M600 212v35M632 212v35M664 212v35M696 212v35"/>
    </g>
    <g stroke="#9c6d4c" stroke-width="8" stroke-linecap="round" fill="none">
      <path d="M59 260l25-130 28 130M205 260l-25-130-28 130M84 130h96"/>
      <path d="M113 135v67M153 135v67" stroke-width="3"/>
      <path d="M108 205h50" stroke="#d17c57" stroke-width="9"/>
    </g>
    <g stroke="#986e4e" stroke-width="5" stroke-linejoin="round">
      <path d="M507 256v-91h43v91M513 177h30M513 193h30M513 209h30" fill="none"/>
      <path d="M508 165q28-34 48 1l-2 17q-21-22-46 0z" fill="#e6a661"/>
      <path d="M551 176q23 53 80 68l-3 15q-67-9-92-77z" fill="#dc9761"/>
    </g>
    <ellipse cx="351" cy="414" rx="215" ry="55" fill="#c4af82" opacity=".75"/>
    <g fill="#669564"><circle cx="14" cy="194" r="27"/><circle cx="38" cy="193" r="20"/><circle cx="683" cy="190" r="31"/></g>`,
  work: `<rect width="700" height="490" fill="#c9dce0"/>
    <g fill="#f1ead9"><path d="M38 72q1-15 19-16 11-18 30-5 18-3 28 17z"/><path d="M427 55q0-14 17-16 13-16 32-1 18 0 23 15z"/></g>
    <path d="M0 210h700v280H0z" fill="#c5a784"/>
    <g fill="#a99d8c"><path d="M0 145h72v65H0zM82 123h65v87H82zM156 160h91v50h-91zM595 128h105v82H595z"/></g>
    <g stroke="#94724b" stroke-width="5" stroke-linejoin="round">
      <path d="M491 222V51h19v171z" fill="#dfae5c"/>
      <path d="M482 51h168v16H482zM392 51h99v16h-99z" fill="#e0b365"/>
      <path d="M492 65l18 25-18 23 18 24-18 25 18 24M412 52l24 14 23-14 24 14M514 52l24 14 24-14 24 14 24-14" fill="none" stroke-width="3"/>
      <path d="M627 67v86" fill="none" stroke-width="3"/><path d="M627 153q-10 16 2 20" fill="none"/>
    </g>
    <g stroke="#987d61" stroke-width="3" fill="#b99a78"><path d="M0 264l49-47 64 47zM557 270l60-45 83 45z"/></g>
    <g fill="#dd9b5e" stroke="#a3693c" stroke-width="3">
      <path d="M57 296l13-42 13 42zM44 296h52v9H44zM590 326l13-42 13 42zM577 326h52v9h-52z"/>
      <path d="M64 276h13M597 306h13" stroke="#f8e4b9" stroke-width="6"/>
    </g>
    <g stroke="#92734e" stroke-width="5" fill="#e6bc73"><path d="M25 353v-42M148 353v-42" fill="none"/><path d="M18 313h137v17H18z"/><path d="M25 329l17-15m14 15l17-15m14 15l17-15m14 15l17-15" stroke="#715941" stroke-width="6"/></g>
    <path d="M0 409q160-46 314-14t386-22v117H0z" fill="#b99b78" opacity=".6"/>`
};
function setScene(action = 'home') {
  const scene = Object.hasOwn(scenePictures, action) ? action : 'home';
  sceneArt.innerHTML = scenePictures[scene];
  gardenScene.dataset.scene = scene;
  document.getElementById('sceneLabel').textContent = sceneNames[scene];
}
setScene();
