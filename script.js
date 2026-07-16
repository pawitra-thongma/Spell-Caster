/* ================== ตัวละครแบบเวกเตอร์ (SVG) ไม่ต้องใช้ไฟล์รูป ================== */
/* อัปเกรด: ใส่ gradient แสงเงา ดวงตาเรืองแสง เงาใต้ตัว ให้ดูมีมิติ/สมจริงขึ้น */

let svgUidCounter = 0;
function nextSvgUid() {
  svgUidCounter += 1;
  return 'u' + svgUidCounter;
}

function buildWizardSVG() {
  const id = nextSvgUid();
  const robe = 'wRobe' + id, hat = 'wHat' + id, glow = 'wGlow' + id, skin = 'wSkin' + id;
  return `
  <svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${robe}" x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0%" stop-color="#8b5cf6"/>
        <stop offset="55%" stop-color="#5b21b6"/>
        <stop offset="100%" stop-color="#2e1065"/>
      </linearGradient>
      <linearGradient id="${hat}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#a78bfa"/>
        <stop offset="100%" stop-color="#4c1d95"/>
      </linearGradient>
      <radialGradient id="${glow}">
        <stop offset="0%" stop-color="#fff7d6"/>
        <stop offset="40%" stop-color="#d8b4fe" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="#a855f7" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${skin}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fcdcae"/>
        <stop offset="100%" stop-color="#e3ab7c"/>
      </linearGradient>
    </defs>
    <ellipse cx="100" cy="230" rx="55" ry="9" fill="#000" opacity="0.28"/>
    <path d="M100,90 L150,225 L50,225 Z" fill="url(#${robe})" stroke="#1e0a3d" stroke-width="4"/>
    <path d="M100,90 L118,225 L82,225 Z" fill="#000" opacity="0.18"/>
    <path d="M62,215 L138,215 L143,225 L57,225 Z" fill="#f6c453" stroke="#7c2d12" stroke-width="1.5"/>
    <rect x="72" y="156" width="56" height="15" rx="4" fill="#f6c453" stroke="#7c2d12" stroke-width="2"/>
    <circle cx="100" cy="163.5" r="6" fill="#a8710f"/>
    <circle cx="100" cy="68" r="30" fill="url(#${skin})" stroke="#7c2d12" stroke-width="2.5"/>
    <path d="M74,58 Q100,38 126,58 Q118,48 100,48 Q82,48 74,58 Z" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="90" cy="67" r="3.5" fill="#241040"/>
    <circle cx="112" cy="67" r="3.5" fill="#241040"/>
    <circle cx="91.5" cy="65.5" r="1.1" fill="#fff"/>
    <circle cx="113.5" cy="65.5" r="1.1" fill="#fff"/>
    <path d="M76,84 Q100,116 124,84 Q116,100 100,103 Q84,100 76,84 Z" fill="#f8fafc"/>
    <ellipse cx="100" cy="42" rx="42" ry="10" fill="url(#${hat})" stroke="#241040" stroke-width="3"/>
    <path d="M100,-18 L132,44 L68,44 Z" fill="url(#${hat})" stroke="#241040" stroke-width="3"/>
    <path d="M100,-18 L110,22 L90,24 Z" fill="#fff" opacity="0.12"/>
    <polygon points="100,-18 107,-6 93,-6" fill="#fde68a"/>
    <line x1="152" y1="95" x2="166" y2="230" stroke="#4a2e14" stroke-width="8" stroke-linecap="round"/>
    <line x1="151" y1="95" x2="165" y2="230" stroke="#7c4a24" stroke-width="3" stroke-linecap="round"/>
    <circle cx="152" cy="87" r="26" fill="url(#${glow})"/>
    <circle cx="152" cy="87" r="9" fill="#fef3c7"/>
    <circle cx="152" cy="87" r="4" fill="#fff"/>
  </svg>`;
}

const MONSTER_BUILDERS = {
  forest: () => {
    const id = nextSvgUid();
    const body = 'mBodyF' + id, glow = 'mGlowF' + id;
    return `
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="${body}" cx="40%" cy="30%">
          <stop offset="0%" stop-color="#5cb86a"/>
          <stop offset="65%" stop-color="#2f6d3a"/>
          <stop offset="100%" stop-color="#173d20"/>
        </radialGradient>
        <radialGradient id="${glow}"><stop offset="0%" stop-color="#fff7cc"/><stop offset="60%" stop-color="#facc15" stop-opacity="0.7"/><stop offset="100%" stop-color="#facc15" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="110" cy="205" rx="70" ry="10" fill="#000" opacity="0.25"/>
      <path d="M110,25 C165,25 195,70 190,120 C186,168 148,198 110,198 C72,198 34,168 30,120 C25,70 55,25 110,25 Z" fill="url(#${body})" stroke="#0f2a15" stroke-width="4"/>
      <polygon points="55,55 30,15 70,40" fill="#3f8a4a" stroke="#163a1e" stroke-width="3"/>
      <polygon points="165,55 190,15 150,40" fill="#3f8a4a" stroke="#163a1e" stroke-width="3"/>
      <path d="M60,120 Q110,145 160,120" stroke="#0f2a15" stroke-width="5" fill="none" opacity="0.4"/>
      <circle cx="85" cy="105" r="20" fill="url(#${glow})"/>
      <circle cx="135" cy="105" r="20" fill="url(#${glow})"/>
      <ellipse cx="85" cy="105" rx="13" ry="17" fill="#fef9c3"/>
      <ellipse cx="135" cy="105" rx="13" ry="17" fill="#fef9c3"/>
      <ellipse cx="87" cy="109" rx="6" ry="9" fill="#111"/>
      <ellipse cx="133" cy="109" rx="6" ry="9" fill="#111"/>
      <path d="M80,150 Q110,178 140,150 L134,162 L86,162 Z" fill="#0f2a15"/>
      <polygon points="88,150 95,136 102,150" fill="#fff"/>
      <polygon points="118,150 125,136 132,150" fill="#fff"/>
    </svg>`;
  },
  city: () => {
    const id = nextSvgUid();
    const body = 'mBodyC' + id, eye = 'mEyeC' + id;
    return `
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${body}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#9ca3af"/>
          <stop offset="55%" stop-color="#6b7280"/>
          <stop offset="100%" stop-color="#374151"/>
        </linearGradient>
        <radialGradient id="${eye}"><stop offset="0%" stop-color="#fff7ae"/><stop offset="60%" stop-color="#facc15" stop-opacity="0.85"/><stop offset="100%" stop-color="#facc15" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="110" cy="205" rx="80" ry="10" fill="#000" opacity="0.25"/>
      <rect x="35" y="55" width="150" height="140" rx="18" fill="url(#${body})" stroke="#1f2937" stroke-width="4"/>
      <rect x="55" y="20" width="110" height="55" rx="14" fill="url(#${body})" stroke="#1f2937" stroke-width="4"/>
      <rect x="70" y="45" width="24" height="16" fill="#111827"/>
      <rect x="126" y="45" width="24" height="16" fill="#111827"/>
      <circle cx="82" cy="53" r="8" fill="url(#${eye})"/>
      <circle cx="138" cy="53" r="8" fill="url(#${eye})"/>
      <circle cx="82" cy="53" r="4" fill="#facc15"/>
      <circle cx="138" cy="53" r="4" fill="#facc15"/>
      <rect x="80" y="100" width="60" height="14" fill="#1f2937"/>
      <rect x="50" y="130" width="30" height="30" fill="url(#${body})" stroke="#1f2937" stroke-width="3"/>
      <rect x="140" y="130" width="30" height="30" fill="url(#${body})" stroke="#1f2937" stroke-width="3"/>
      <rect x="60" y="140" width="10" height="10" fill="#111827"/>
      <rect x="150" y="140" width="10" height="10" fill="#111827"/>
    </svg>`;
  },
  night: () => {
    const id = nextSvgUid();
    const body = 'mBodyN' + id, eye = 'mEyeN' + id;
    return `
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${body}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f5f3ff"/>
          <stop offset="100%" stop-color="#a5b4fc"/>
        </linearGradient>
        <radialGradient id="${eye}"><stop offset="0%" stop-color="#fecaca"/><stop offset="60%" stop-color="#ef4444" stop-opacity="0.8"/><stop offset="100%" stop-color="#ef4444" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="110" cy="195" rx="65" ry="9" fill="#000" opacity="0.18"/>
      <path d="M110,20 C165,20 190,65 190,110 L190,170 L172,150 L154,170 L136,150 L118,170 L100,150 L82,170 L64,150 L46,170 L46,110 C46,65 55,20 110,20 Z" fill="url(#${body})" opacity="0.92" stroke="#818cf8" stroke-width="3"/>
      <circle cx="88" cy="95" r="17" fill="url(#${eye})"/>
      <circle cx="132" cy="95" r="17" fill="url(#${eye})"/>
      <ellipse cx="88" cy="95" rx="10" ry="14" fill="#1e1b4b"/>
      <ellipse cx="132" cy="95" rx="10" ry="14" fill="#1e1b4b"/>
      <ellipse cx="110" cy="130" rx="14" ry="9" fill="#1e1b4b"/>
    </svg>`;
  },
  desert: () => {
    const id = nextSvgUid();
    const body = 'mBodyD' + id;
    return `
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${body}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e0a868"/>
          <stop offset="60%" stop-color="#c2874a"/>
          <stop offset="100%" stop-color="#8a5a2b"/>
        </linearGradient>
      </defs>
      <ellipse cx="110" cy="200" rx="65" ry="9" fill="#000" opacity="0.25"/>
      <path d="M110,30 C160,30 185,75 178,120 C172,165 140,195 110,195 C80,195 48,165 42,120 C35,75 60,30 110,30 Z" fill="url(#${body})" stroke="#5c3611" stroke-width="4"/>
      <path d="M70,50 Q110,8 150,50 Q130,33 110,40 Q90,33 70,50 Z" fill="#5c3611"/>
      <ellipse cx="90" cy="100" rx="13" ry="17" fill="#fff7e6"/>
      <ellipse cx="130" cy="100" rx="13" ry="17" fill="#fff7e6"/>
      <circle cx="92" cy="105" r="6" fill="#111"/>
      <circle cx="128" cy="105" r="6" fill="#111"/>
      <circle cx="94" cy="102" r="1.6" fill="#fff"/>
      <circle cx="130" cy="102" r="1.6" fill="#fff"/>
      <path d="M85,145 Q110,168 135,145 L129,158 L91,158 Z" fill="#5c3611"/>
      <polygon points="94,145 100,133 106,145" fill="#fff"/>
      <polygon points="114,145 120,133 126,145" fill="#fff"/>
    </svg>`;
  },
  castle: () => {
    const id = nextSvgUid();
    const body = 'mBodyK' + id, eye = 'mEyeK' + id, wing = 'mWingK' + id;
    return `
    <svg viewBox="0 0 240 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${wing}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7a1740"/>
          <stop offset="100%" stop-color="#2e0818"/>
        </linearGradient>
        <radialGradient id="${body}" cx="42%" cy="30%">
          <stop offset="0%" stop-color="#a855c9"/>
          <stop offset="60%" stop-color="#7c2d92"/>
          <stop offset="100%" stop-color="#4a1660"/>
        </radialGradient>
        <radialGradient id="${eye}"><stop offset="0%" stop-color="#fff1f2"/><stop offset="55%" stop-color="#ef4444" stop-opacity="0.9"/><stop offset="100%" stop-color="#ef4444" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="120" cy="205" rx="85" ry="11" fill="#000" opacity="0.3"/>
      <path d="M40,120 C10,90 20,50 50,55 C55,40 75,35 80,50 C90,35 110,40 110,60 L100,100 Z" fill="url(#${wing})" stroke="#1a0410" stroke-width="3"/>
      <path d="M200,120 C230,90 220,50 190,55 C185,40 165,35 160,50 C150,35 130,40 130,60 L140,100 Z" fill="url(#${wing})" stroke="#1a0410" stroke-width="3"/>
      <path d="M120,30 C170,30 195,75 188,120 C182,168 150,198 120,198 C90,198 58,168 52,120 C45,75 70,30 120,30 Z" fill="url(#${body})" stroke="#2c0a3d" stroke-width="4"/>
      <polygon points="95,45 100,12 112,42" fill="#f6c453" stroke="#7c2d12" stroke-width="1"/>
      <polygon points="145,45 140,12 128,42" fill="#f6c453" stroke="#7c2d12" stroke-width="1"/>
      <circle cx="99" cy="107" r="19" fill="url(#${eye})"/>
      <circle cx="141" cy="107" r="19" fill="url(#${eye})"/>
      <ellipse cx="98" cy="105" rx="13" ry="17" fill="#fee2e2"/>
      <ellipse cx="142" cy="105" rx="13" ry="17" fill="#fee2e2"/>
      <ellipse cx="100" cy="110" rx="6" ry="8" fill="#7f1d1d"/>
      <ellipse cx="140" cy="110" rx="6" ry="8" fill="#7f1d1d"/>
      <path d="M90,150 Q120,182 150,150 L142,164 L98,164 Z" fill="#2c0a3d"/>
      <polygon points="100,150 106,136 112,150" fill="#fff"/>
      <polygon points="128,150 134,136 140,150" fill="#fff"/>
    </svg>`;
  }
};

// สร้าง sprite จริงจากไฟล์ "เดิน" ไฟล์เดียว (ไม่ต้องมีไฟล์ idle แยก)
// ตอนยืนนิ่ง = ค้างเฟรมแรกของภาพเดิน, ตอนเดิน = เล่นแอนิเมชันขยับเฟรม
function buildRealSpriteArt(walkUrl, walkFrames) {
  const wrap = document.createElement('div');
  wrap.style.width = '100%';
  wrap.style.height = '100%';
  wrap.style.position = 'relative';

  const play = document.createElement('div');
  play.className = 'sprite-play frames-' + walkFrames;
  play.style.backgroundImage = "url('" + walkUrl + "')";

  wrap.appendChild(play);
  return wrap;
}

// เช็คว่าไฟล์รูปโหลดได้จริงไหม ก่อนจะใช้งาน (กันจอว่างเปล่าถ้าไฟล์หาย/วางผิดที่)
function checkImage(url, callback) {
  const img = new Image();
  img.onload = () => callback(true);
  img.onerror = () => callback(false);
  img.src = url;
}

function injectCharacterArt() {
  // นักเวทย์: เช็คไฟล์ก่อน ถ้าโหลดไม่ได้ ใช้ SVG สำรองแทนอัตโนมัติ กันจอว่างเปล่า
  checkImage('images/wizard-walk.png', (walkOk) => {
    document.querySelectorAll('.wizard-sprite').forEach(wizardEl => {
      const artEl = wizardEl.querySelector('.sprite-art');
      artEl.innerHTML = '';
      if (walkOk) {
        wizardEl.classList.add('has-real-art');
        artEl.appendChild(buildRealSpriteArt('images/wizard-walk.png', 8));
      } else {
        wizardEl.classList.remove('has-real-art');
        artEl.innerHTML = buildWizardSVG();
        console.warn('SpellQuest: ไม่พบ images/wizard-walk.png — ใช้ภาพวาด SVG สำรองแทน');
      }
    });
  });

  // อสูร: เช็คไฟล์ก่อนเช่นกัน ถ้าไม่มีใช้ SVG สำรองตามธีมแต่ละด่านแทน
  checkImage('images/demon-walk.png', (walkOk) => {
    document.querySelectorAll('.monster-sprite').forEach(monsterEl => {
      const type = monsterEl.dataset.monster;
      const artEl = monsterEl.querySelector('.sprite-art');
      artEl.innerHTML = '';
      if (walkOk) {
        monsterEl.classList.add('has-real-art');
        artEl.appendChild(buildRealSpriteArt('images/demon-walk.png', 9));
      } else {
        monsterEl.classList.remove('has-real-art');
        if (MONSTER_BUILDERS[type]) artEl.innerHTML = MONSTER_BUILDERS[type]();
        console.warn('SpellQuest: ไม่พบ images/demon-walk.png — ใช้ภาพวาด SVG สำรองแทน');
      }
    });
  });
}
injectCharacterArt();

// เพิ่มแถบพื้นเลื่อน (ground-scroll) เข้าไปในสนามต่อสู้ทุกด่านอัตโนมัติ
document.querySelectorAll('.battle-field').forEach(field => {
  const ground = document.createElement('div');
  ground.className = 'ground-scroll';
  field.appendChild(ground);
});

// เพิ่มบรรยากาศเฉพาะแต่ละด่าน (ดาวระยิบตอนกลางคืน หิ่งห้อยในป่า ประกายไฟที่ปราสาท ไอร้อนในทะเลทราย)
// ทำตรงนี้ก่อนพื้นหลังภาพจริง เพื่อให้ลำดับชั้น (stacking) ถูกต้อง: พื้นหลังอยู่ล่างสุด บรรยากาศลอยอยู่เหนือมัน
const stageAmbience = {
  'scene-forest': 'fireflies',
  'scene-night': 'stars',
  'scene-desert': 'haze',
  'scene-castle': 'embers'
};
Object.keys(stageAmbience).forEach(sceneId => {
  const scene = document.getElementById(sceneId);
  if (!scene) return;
  const layer = document.createElement('div');
  layer.className = 'ambience ' + stageAmbience[sceneId];
  scene.insertBefore(layer, scene.firstChild);
});

// เพิ่มพื้นหลังภาพจริง (จากรูปที่ผู้ใช้อัปโหลด) ที่เลื่อนได้ไม่มีรอยต่อ
// tileNaturalWidth/Height = ขนาดจริงของไฟล์ภาพ (ต่อกระจกแล้ว 2 เท่าของภาพต้นฉบับ)
// ถ้าไฟล์รูปโหลดไม่ได้ จะไม่แตะ .scenery เลย ปล่อยให้ทรงเงา CSS เดิมโชว์แทน (กันฉากว่างเปล่า)
function setupParallaxBackground(sceneId, imageUrl, tileNaturalWidth, tileNaturalHeight) {
  const scene = document.getElementById(sceneId);
  if (!scene) return;

  checkImage(imageUrl, (ok) => {
    if (!ok) {
      console.warn('SpellQuest: ไม่พบไฟล์พื้นหลัง ' + imageUrl + ' — ใช้ทรงเงา CSS สำรองแทน');
      return;
    }

    const layer = document.createElement('div');
    layer.className = 'parallax-bg';
    layer.style.backgroundImage = "url('" + imageUrl + "')";
    scene.insertBefore(layer, scene.firstChild);

    // มีรูปจริงแล้ว ไม่ต้องใช้ทรงเงา (scenery) ที่วาดด้วย CSS ซ้อนทับอีก
    const scenery = scene.querySelector('.scenery');
    if (scenery) scenery.style.display = 'none';

    let offsetPx = 0;
    let tileWidthPx = 0;

    function recalcTileWidth() {
      const h = scene.clientHeight || window.innerHeight;
      layer.style.backgroundSize = 'auto ' + h + 'px';
      tileWidthPx = h * (tileNaturalWidth / tileNaturalHeight);
    }
    recalcTileWidth();
    window.addEventListener('resize', recalcTileWidth);

    function tick() {
      // เดินตอน bg-walk (นักเวทย์/อสูรกำลังเดิน) ให้ไหลเร็วขึ้น ปกติไหลช้าๆ ให้ฉากมีชีวิตอยู่ตลอด
      const speed = scene.classList.contains('bg-walk') ? 2.4 : 0.3;
      if (tileWidthPx > 0) {
        offsetPx = (offsetPx + speed) % tileWidthPx;
        layer.style.backgroundPositionX = (-offsetPx) + 'px';
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

// ทั้ง 5 ด่าน มีรูปจริงจากผู้ใช้ครบแล้ว (ขนาดไฟล์คือภาพต้นฉบับต่อกระจกกัน 2 เท่า)
setupParallaxBackground('scene-forest', 'images/bg-forest.jpg', 2558, 720);
setupParallaxBackground('scene-city',   'images/bg-city.jpg',   2558, 720);
setupParallaxBackground('scene-desert', 'images/bg-desert.jpg', 2580, 720);
setupParallaxBackground('scene-night',  'images/bg-night.jpg',  2558, 720);
setupParallaxBackground('scene-castle', 'images/bg-castle.jpg', 2558, 720);

/* ================== สลับฉาก ================== */

function goToScene(sceneId) {
  document.querySelectorAll('.scene').forEach(scene => {
    scene.classList.remove('active');
  });
  document.getElementById(sceneId).classList.add('active');
}

/* ================== คัตซีน (เปิด/ปิดเรื่อง) ================== */

let cutsceneTimeoutId = null;
const CUTSCENE_PANEL_MS = 4200;

function playCutscene(sceneId, onComplete) {
  const panels = Array.from(document.querySelectorAll('#' + sceneId + ' .cutscene-panel'));
  let idx = 0;
  panels.forEach((p, i) => p.classList.toggle('active', i === 0));

  function next() {
    idx += 1;
    if (idx >= panels.length) {
      if (onComplete) onComplete();
      return;
    }
    panels.forEach((p, i) => p.classList.toggle('active', i === idx));
    cutsceneTimeoutId = setTimeout(next, CUTSCENE_PANEL_MS);
  }

  cutsceneTimeoutId = setTimeout(next, CUTSCENE_PANEL_MS);
}

document.querySelectorAll('.cutscene-skip').forEach(btn => {
  btn.addEventListener('click', () => {
    if (cutsceneTimeoutId) {
      clearTimeout(cutsceneTimeoutId);
      cutsceneTimeoutId = null;
    }
    const target = btn.dataset.skipTarget;
    goToScene(target);
    if (target === 'scene-map') renderStageMap();
  });
});

const outroRestartBtn = document.getElementById('outro-restart-btn');
if (outroRestartBtn) {
  outroRestartBtn.addEventListener('click', () => {
    goToScene('scene-start');
  });
}

// คลิกปุ่ม START GAME -> เล่นคัตซีนเปิดเรื่องก่อน แล้วค่อยไปหน้าเลือกด่าน
document.getElementById('start-btn').addEventListener('click', () => {
  goToScene('scene-intro');
  playCutscene('scene-intro', () => {
    goToScene('scene-map');
    renderStageMap();
  });
});

// คลิกปุ่มปิด (⏻) -> ถามยืนยันก่อนออกจากเกม
document.getElementById('exit-btn').addEventListener('click', () => {
  const confirmExit = confirm('ต้องการออกจากเกมหรือไม่?');
  if (confirmExit) {
    window.close();
    setTimeout(() => {
      alert('ขอบคุณที่เล่น SpellQuest! ปิดแท็บนี้ได้เลย');
    }, 200);
  }
});

/* ================== ระบบความคืบหน้าของด่าน ================== */

const TOTAL_STAGES = 5;

function loadProgress() {
  const saved = localStorage.getItem('spellquest-progress');
  if (saved) return JSON.parse(saved);
  return { unlockedStage: 1, clearedStages: [] };
}

function saveProgress(progress) {
  localStorage.setItem('spellquest-progress', JSON.stringify(progress));
}

let progress = loadProgress();
let selectedStage = null;

function renderStageMap() {
  document.querySelectorAll('.stage-node').forEach(node => {
    const stageNum = parseInt(node.dataset.stage, 10);
    node.classList.remove('locked', 'selected', 'cleared');

    if (stageNum > progress.unlockedStage) {
      node.classList.add('locked');
    } else {
      if (progress.clearedStages.includes(stageNum)) {
        node.classList.add('cleared');
      }
      if (stageNum === selectedStage) {
        node.classList.add('selected');
      }
    }
  });
}

document.querySelectorAll('.stage-node').forEach(node => {
  node.addEventListener('click', () => {
    const stageNum = parseInt(node.dataset.stage, 10);
    if (stageNum > progress.unlockedStage) return;

    selectedStage = stageNum;
    renderStageMap();
    initStage(stageNum);
  });
});

function completeStage(stageNum) {
  if (!progress.clearedStages.includes(stageNum)) {
    progress.clearedStages.push(stageNum);
  }
  if (stageNum === progress.unlockedStage && stageNum < TOTAL_STAGES) {
    progress.unlockedStage = stageNum + 1;
  }
  saveProgress(progress);
  renderStageMap();
}

document.getElementById('reset-progress-btn').addEventListener('click', () => {
  const confirmReset = confirm('ล้างความคืบหน้าทั้งหมด กลับไปเริ่มด่าน 1 ใหม่?');
  if (!confirmReset) return;

  progress = { unlockedStage: 1, clearedStages: [] };
  saveProgress(progress);
  selectedStage = null;
  renderStageMap();
});

renderStageMap();

/* ================== ระบบต่อสู้/คำศัพท์ในแต่ละด่าน ================== */

const stageScenes = {
  1: 'scene-forest',
  2: 'scene-city',
  3: 'scene-night',
  4: 'scene-desert',
  5: 'scene-castle'
};

const stageWordBank = {
  1: [
    { thai: 'ต้นไม้', correct: 'Tree',     wrong: 'Mountain' },
    { thai: 'ภูเขา',   correct: 'Mountain', wrong: 'River' },
    { thai: 'แม่น้ำ',  correct: 'River',    wrong: 'Forest' },
    { thai: 'ป่า',     correct: 'Forest',   wrong: 'Bird' },
    { thai: 'นก',      correct: 'Bird',     wrong: 'Tree' }
  ],
  2: [
    { thai: 'บ้าน',    correct: 'House',    wrong: 'Market' },
    { thai: 'ตลาด',    correct: 'Market',   wrong: 'Bridge' },
    { thai: 'สะพาน',   correct: 'Bridge',   wrong: 'Fountain' },
    { thai: 'น้ำพุ',   correct: 'Fountain', wrong: 'Shop' },
    { thai: 'ร้านค้า', correct: 'Shop',     wrong: 'House' }
  ],
  3: [
    { thai: 'ผี',       correct: 'Ghost',     wrong: 'Bone' },
    { thai: 'กระดูก',   correct: 'Bone',      wrong: 'Bat' },
    { thai: 'ค้างคาว',  correct: 'Bat',       wrong: 'Spider' },
    { thai: 'แมงมุม',   correct: 'Spider',    wrong: 'Graveyard' },
    { thai: 'สุสาน',    correct: 'Graveyard', wrong: 'Ghost' }
  ],
  4: [
    { thai: 'ทะเลทราย', correct: 'Desert',  wrong: 'Camel' },
    { thai: 'อูฐ',       correct: 'Camel',   wrong: 'Cactus' },
    { thai: 'กระบองเพชร', correct: 'Cactus', wrong: 'Pyramid' },
    { thai: 'พีระมิด',   correct: 'Pyramid', wrong: 'Sand' },
    { thai: 'ทราย',      correct: 'Sand',    wrong: 'Desert' }
  ],
  5: [
    { thai: 'ปราสาท', correct: 'Castle',  wrong: 'Sword' },
    { thai: 'ดาบ',     correct: 'Sword',   wrong: 'Crown' },
    { thai: 'มงกุฎ',   correct: 'Crown',   wrong: 'Dragon' },
    { thai: 'มังกร',   correct: 'Dragon',  wrong: 'Princess' },
    { thai: 'เจ้าหญิง', correct: 'Princess', wrong: 'Castle' }
  ]
};

const MAX_HEARTS = 3;

// เวลาต่อคำ (วินาที) ลดลงทีละนิดตามคำถัดไป เพิ่มความตื่นเต้น
const WORD_BASE_TIME = 7;
const WORD_TIME_STEP = 0.7;
const WORD_MIN_TIME = 3;

function timeForWord(wordIndex) {
  return Math.max(WORD_MIN_TIME, WORD_BASE_TIME - wordIndex * WORD_TIME_STEP);
}

let stageState = {
  stageNum: null,
  wordIndex: 0,
  hearts: MAX_HEARTS,
  words: []
};

let wordTimerId = null;
let wordResolved = false;

// ตำแหน่งนักเวทย์ (ซ้าย คงที่) และอสูร (ขวา เคลื่อนที่ได้) แยกอิสระจากกัน
// wizardRatio: 0 = จุดยืนปกติ, 1 = ชิดกลาง | monsterRatio: 0 = จุดเริ่มไกลสุด, 1 = ประชิดตัวนักเวทย์
function positionSprites(sceneId, wizardRatio, monsterRatio) {
  const field = document.querySelector('#' + sceneId + ' .battle-field');
  const wizard = document.querySelector('#' + sceneId + ' .wizard-sprite');
  const monster = document.querySelector('#' + sceneId + ' .monster-sprite');

  const fieldWidth = field.clientWidth;
  const wizardWidth = wizard.offsetWidth || 260;
  const monsterWidth = monster.offsetWidth || 260;

  const startGapPx = fieldWidth * 0.08;
  const maxOffsetPx = Math.max(
    startGapPx,
    (fieldWidth - wizardWidth - monsterWidth) / 2
  );

  const wR = Math.min(Math.max(wizardRatio, 0), 1);
  const mR = Math.min(Math.max(monsterRatio, 0), 1);

  wizard.style.left = (startGapPx + wR * (maxOffsetPx - startGapPx)) + 'px';
  monster.style.right = (startGapPx + mR * (maxOffsetPx - startGapPx)) + 'px';
}

// เริ่มจับเวลาของคำถามปัจจุบัน: อสูรเดินไล่เข้ามาเรื่อยๆ พร้อมแถบเวลาที่ค่อยๆ หมดไป
function startWordTimer(sceneId, seconds) {
  wordResolved = false;

  const monster = document.querySelector('#' + sceneId + ' .monster-sprite');
  const ground = document.querySelector('#' + sceneId + ' .ground-scroll');
  const scene = document.getElementById(sceneId);
  const timeFill = document.querySelector('#' + sceneId + ' .time-bar-fill');

  monster.style.transition = 'none';
  positionSprites(sceneId, 0, 0);
  void monster.offsetWidth;
  monster.style.transition = '';

  timeFill.style.transition = 'none';
  timeFill.style.transform = 'scaleX(1)';
  void timeFill.offsetWidth;
  timeFill.style.transition = 'transform ' + seconds + 's linear';

  monster.classList.add('walking');
  if (ground) ground.classList.add('scrolling');
  scene.classList.add('bg-walk');

  monster.style.transitionDuration = seconds + 's';

  requestAnimationFrame(() => {
    positionSprites(sceneId, 0, 1);
    timeFill.style.transform = 'scaleX(0)';
  });

  wordTimerId = setTimeout(() => {
    if (!wordResolved) handleTimeout(sceneId);
  }, seconds * 1000);
}

function stopWordTimer(sceneId) {
  wordResolved = true;
  if (wordTimerId) {
    clearTimeout(wordTimerId);
    wordTimerId = null;
  }
  const monster = document.querySelector('#' + sceneId + ' .monster-sprite');
  const ground = document.querySelector('#' + sceneId + ' .ground-scroll');
  const scene = document.getElementById(sceneId);
  monster.classList.remove('walking');
  monster.style.transitionDuration = '';
  if (ground) ground.classList.remove('scrolling');
  scene.classList.remove('bg-walk');
}

function initStage(stageNum) {
  const sceneId = stageScenes[stageNum];
  if (!sceneId) {
    alert('ด่านนี้ยังไม่ได้สร้างฉาก (กำลังจะทำต่อไป)');
    return;
  }

  stageState = {
    stageNum: stageNum,
    wordIndex: 0,
    hearts: MAX_HEARTS,
    words: stageWordBank[stageNum]
  };

  document.querySelector('#' + sceneId + ' .stage-clear-overlay').classList.remove('show');
  document.querySelector('#' + sceneId + ' .stage-fail-overlay').classList.remove('show');

  const monster = document.querySelector('#' + sceneId + ' .monster-sprite');
  const wizard = document.querySelector('#' + sceneId + ' .wizard-sprite');
  monster.classList.remove('monster-die');

  goToScene(sceneId);

  wizard.style.transition = 'none';
  monster.style.transition = 'none';
  positionSprites(sceneId, 0, 0);
  const wizardHomeLeft = wizard.style.left;

  wizard.style.left = '-40%';
  void wizard.offsetWidth;
  void monster.offsetWidth;
  wizard.style.transition = '';
  monster.style.transition = '';

  const ground = document.querySelector('#' + sceneId + ' .ground-scroll');
  const scene = document.getElementById(sceneId);

  wizard.classList.add('walking');
  if (ground) ground.classList.add('scrolling');
  scene.classList.add('bg-walk');
  wizard.style.transitionDuration = '1s';

  requestAnimationFrame(() => {
    wizard.style.left = wizardHomeLeft;
  });

  setTimeout(() => {
    wizard.classList.remove('walking');
    wizard.style.transitionDuration = '';
    if (ground) ground.classList.remove('scrolling');
    scene.classList.remove('bg-walk');
    renderStageBattle();
  }, 1000);
}

function renderStageBattle() {
  const sceneId = stageScenes[stageState.stageNum];
  const currentWord = stageState.words[stageState.wordIndex];

  const heartsEl = document.querySelector('#' + sceneId + ' .hearts');
  heartsEl.innerHTML = '';
  for (let i = 0; i < MAX_HEARTS; i++) {
    const span = document.createElement('span');
    span.className = 'heart' + (i < stageState.hearts ? '' : ' heart-lost');
    span.textContent = '❤';
    heartsEl.appendChild(span);
  }

  const totalWords = stageState.words.length;
  const hpRatio = 1 - (stageState.wordIndex / totalWords);
  document.querySelector('#' + sceneId + ' .monster-hp-fill').style.width = (hpRatio * 100) + '%';

  document.querySelector('#' + sceneId + ' .thai-word').textContent = currentWord.thai;

  const options = Math.random() < 0.5
    ? [currentWord.correct, currentWord.wrong]
    : [currentWord.wrong, currentWord.correct];

  const btns = document.querySelectorAll('#' + sceneId + ' .answer-btn');
  btns.forEach((btn, i) => {
    btn.textContent = options[i];
    btn.dataset.correct = options[i] === currentWord.correct ? 'true' : 'false';
    btn.disabled = false;
    btn.classList.remove('correct-flash', 'wrong-flash');
  });

  startWordTimer(sceneId, timeForWord(stageState.wordIndex));
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('.answer-btn');
  if (!btn || btn.disabled) return;
  handleAnswer(btn);
});

// ยิงลูกแสงคาถาจากปลายไม้เท้านักเวทย์พุ่งไปใส่อสูร (ตอนตอบถูก)
function spawnSpellBolt(sceneId) {
  const field = document.querySelector('#' + sceneId + ' .battle-field');
  const wizardEl = document.querySelector('#' + sceneId + ' .wizard-sprite');
  const monsterEl = document.querySelector('#' + sceneId + ' .monster-sprite');
  if (!field || !wizardEl || !monsterEl) return;

  const fieldRect = field.getBoundingClientRect();
  const wizardRect = wizardEl.getBoundingClientRect();
  const monsterRect = monsterEl.getBoundingClientRect();

  // จุดเริ่ม: ปลายไม้เท้า (ประมาณค่อนไปทางขวาบนของตัวนักเวทย์)
  const startX = wizardRect.left + wizardRect.width * 0.8 - fieldRect.left;
  const startY = wizardRect.top + wizardRect.height * 0.32 - fieldRect.top;
  // จุดหมาย: กลางตัวอสูรค่อนไปทางบนเล็กน้อย
  const endX = monsterRect.left + monsterRect.width * 0.45 - fieldRect.left;
  const endY = monsterRect.top + monsterRect.height * 0.4 - fieldRect.top;

  const bolt = document.createElement('div');
  bolt.className = 'spell-bolt';
  bolt.style.left = startX + 'px';
  bolt.style.top = startY + 'px';
  field.appendChild(bolt);

  void bolt.offsetWidth; // บังคับ reflow ก่อนเริ่ม transition
  bolt.style.transform = 'translate(' + (endX - startX) + 'px,' + (endY - startY) + 'px) scale(1.3)';
  bolt.style.opacity = '0.95';

  setTimeout(() => {
    bolt.remove();
    const burst = document.createElement('div');
    burst.className = 'spell-burst';
    burst.style.left = endX + 'px';
    burst.style.top = endY + 'px';
    field.appendChild(burst);
    setTimeout(() => burst.remove(), 420);
  }, 260);
}

function handleAnswer(btn) {
  const sceneId = stageScenes[stageState.stageNum];
  stopWordTimer(sceneId);

  const isCorrect = btn.dataset.correct === 'true';

  document.querySelectorAll('#' + sceneId + ' .answer-btn').forEach(b => b.disabled = true);

  const monsterEl = document.querySelector('#' + sceneId + ' .monster-sprite');
  const wizardEl = document.querySelector('#' + sceneId + ' .wizard-sprite');

  if (isCorrect) {
    btn.classList.add('correct-flash');
    wizardEl.classList.add('wizard-cast');
    spawnSpellBolt(sceneId);

    const isLastWord = stageState.wordIndex >= stageState.words.length - 1;

    // รอให้แสงพุ่งไปถึงตัวอสูรก่อน (~260ms) แล้วค่อยเล่นเอฟเฟกต์โดนโจมตี
    setTimeout(() => {
      monsterEl.classList.add('monster-hit');
      monsterEl.style.transitionDuration = '0.4s';
      positionSprites(sceneId, 0, 0.12);

      setTimeout(() => {
        monsterEl.classList.remove('monster-hit');
        wizardEl.classList.remove('wizard-cast');
        monsterEl.style.transitionDuration = '';

        if (isLastWord) {
          document.querySelector('#' + sceneId + ' .monster-hp-fill').style.width = '0%';
          monsterEl.classList.add('monster-die');
          setTimeout(() => {
            goToNextWord(sceneId);
          }, 500);
        } else {
          goToNextWord(sceneId);
        }
      }, 300);
    }, 260);

  } else {
    btn.classList.add('wrong-flash');
    wizardEl.classList.add('wizard-hit');
    monsterEl.classList.add('monster-lunge');

    monsterEl.style.transitionDuration = '0.2s';
    positionSprites(sceneId, 0, 1);
    stageState.hearts -= 1;

    setTimeout(() => {
      wizardEl.classList.remove('wizard-hit');
      monsterEl.classList.remove('monster-lunge');
      monsterEl.style.transitionDuration = '';

      if (stageState.hearts <= 0) {
        document.querySelector('#' + sceneId + ' .stage-fail-overlay').classList.add('show');
      } else {
        goToNextWord(sceneId);
      }
    }, 450);
  }
}

function handleTimeout(sceneId) {
  stopWordTimer(sceneId);
  document.querySelectorAll('#' + sceneId + ' .answer-btn').forEach(b => b.disabled = true);

  const monsterEl = document.querySelector('#' + sceneId + ' .monster-sprite');
  const wizardEl = document.querySelector('#' + sceneId + ' .wizard-sprite');

  wizardEl.classList.add('wizard-hit');
  monsterEl.classList.add('monster-lunge');
  stageState.hearts -= 1;

  setTimeout(() => {
    wizardEl.classList.remove('wizard-hit');
    monsterEl.classList.remove('monster-lunge');

    if (stageState.hearts <= 0) {
      document.querySelector('#' + sceneId + ' .stage-fail-overlay').classList.add('show');
    } else {
      goToNextWord(sceneId);
    }
  }, 450);
}

function goToNextWord(sceneId) {
  stageState.wordIndex += 1;

  if (stageState.wordIndex >= stageState.words.length) {
    completeStage(stageState.stageNum);

    const clearTitle = document.querySelector('#' + sceneId + ' .stage-clear-title');
    if (stageState.stageNum === 5) {
      clearTitle.textContent = 'ช่วยเจ้าหญิงสำเร็จ! 🎉';
    } else {
      clearTitle.textContent = 'ผ่านด่านสำเร็จ!';
    }

    document.querySelector('#' + sceneId + ' .stage-clear-overlay').classList.add('show');
  } else {
    renderStageBattle();
  }
}

document.querySelectorAll('.back-to-map-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (stageState.stageNum === 5 && progress.clearedStages.includes(5)) {
      goToScene('scene-outro');
      playCutscene('scene-outro', () => {});
    } else {
      goToScene('scene-map');
      renderStageMap();
    }
  });
});

document.querySelectorAll('.back-to-map-btn-fail').forEach(btn => {
  btn.addEventListener('click', () => {
    goToScene('scene-map');
    renderStageMap();
  });
});