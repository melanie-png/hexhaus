/* ═══════════════════════════════════════════
   HEXHAUS — game.js  v4 (multi-room)
   Babylon.js first-person 3D engine
   © 2026 Melanie Mizzi. All rights reserved.
   ═══════════════════════════════════════════ */

'use strict';

// ─── ITEMS ──────────────────────────────────────────────────────────────────
const ITEMS = {
  cloak:     { name:'The Black Cloak',    icon:'🧥', collectible:true,  desc:'Heavy wool, charcoal-black. A silver clasp shaped like a moth. It smells of woodsmoke and something older.' },
  staff:     { name:'Gnarled Staff',      icon:'🪄', collectible:true,  desc:'Twisted hawthorn wood, taller than you. Three runes carved near the tip. One is still warm.' },
  key:       { name:'Iron Key',           icon:'🗝️', collectible:true,  desc:'Heavy old iron. The bow is shaped like a crescent moon. It opens something important.' },
  letter:    { name:'Sealed Letter',      icon:'📜', collectible:true,  desc:'Black wax seal, pressed with a hexagon. The wax broke at your touch, as if it had been waiting. Her handwriting inside: "What I keep below, the books keep above."' },
  rosemary:  { name:'Dried Rosemary',     icon:'🌿', collectible:true,  desc:"Tied with red thread. Hung above a doorway, rosemary keeps what shouldn't enter from entering." },
  spellbook: { name:'Spell Book',        icon:'📓', collectible:true,  desc:'Leather-bound, locked with a clasp. The pages whisper when you open it. They whisper your name.' },
  crystalball:{ name:'Crystal Ball',     icon:'🔮', collectible:false, desc:'Swirling mist inside. You see yourself — but younger. Or older. The image is not clear.' },
  grimoire:  { name:'The Open Grimoire', icon:'📖', collectible:false, desc:'The margins are crowded with herbs, measurements and warnings. Several pages have been torn out.' },
  tea:       { name:'Tea Set',           icon:'☕', collectible:false,  desc:'Two cups. One still warm. The other has a film of dust. She was expecting someone.' },
  raven:     { name:'The Raven',         icon:'🦅', collectible:false, desc:'It watches you. It has watched everyone who has entered this room. It does not blink.' },
  helga_portrait:{ name:'Portrait of the Lady', icon:'🖼️', collectible:false, desc:'She is young here. Younger than the house. The white in her hair was already there when this was painted. The cat on her shoulders looks at you. Nothing else in the frame does.' },
  helga_apparition:{ name:'Helga', icon:'🕯️', collectible:false, desc:'She is mid-scream and no sound comes out. Her hands are black to the knuckle, the hands of someone who has worked this house for two hundred years. The candle has not burned down. She is closer than she was.' },
  helga_cat:{ name:'Hans', icon:'\u{1F408}', collectible:false, desc:'Green eyes, older than the cat wearing them. Hans looks at you the way she does. By the time you blink, he is already somewhere else in the house.' },
  owl:       { name:'The Owl',           icon:'\u{1F989}', collectible:false, desc:'Mounted on a plaque above the west shelves, wings folded, beak hooked. The eyes are glass and they take whatever light is in the room and keep it. It is turned towards the desk, not the door. She sat where it could watch her work.' },
  portrait:  { name:'Family Portrait',    icon:'🖼️', collectible:false, desc:'Four figures. Three look outward. One — the smallest — faces the wall. The paint is old. The posture is not.' },
  mirror:    { name:'Standing Mirror',    icon:'🪞', collectible:false, desc:"Your reflection is a half-second slow. It catches up when you stop moving. When you look away, it doesn't." },
  clock:     { name:'Grandfather Clock',  icon:'🕰️', collectible:false, desc:'Stopped at 3:17. The pendulum is still. But you heard it tick when you entered the room.' },
  bookshelf: { name:'The Bookshelves',    icon:'📚', collectible:false, desc:"Hundreds of volumes. Herbalism, astronomy, law, names. One shelf is labelled in a language you almost recognise. They do not stay still. A book has already come off this case and gone past your head, and it is back on the shelf now." },
  fireplace: { name:'The Fireplace',      icon:'🔥', collectible:false, desc:"The fire is lit. The hearth is cold. The wood isn't burning — it just looks that way." },
  cauldron:  { name:'The Cauldron',       icon:'🫕', collectible:false, desc:'Cast iron, thicker than your fist. Something is still warm inside. The smell is botanical — but wrong.' },
  herbwall:  { name:'Drying Herbs',       icon:'🌾', collectible:false, desc:'Dozens of bundles. Wormwood, yarrow, henbane, rue. She dried them herself. This week.' },
  jars:      { name:'Specimen Jars',     icon:'🫙', collectible:false, desc:'Newt eyes. Mandrake root. Dragon scale. Powdered hooves. Each labelled in her careful hand.' },
  still:     { name:'Alchemy Still',     icon:'⚗️', collectible:false, desc:'Copper and glass, connected by thin tubes. Something distils slowly. It has been distilling for a very long time.' },
  pentagram: { name:'Carved Pentagram',   icon:'⭐', collectible:false, desc:'Cut deep into the floorboards. The grooves are dark — not with age. With use.' },
  broom:     { name:"Witch's Broom",     icon:'🧹', collectible:false, desc:'Straw and ash wood. The bristles are worn. It has been used — but not for sweeping.' },
  bones:     { name:'Scattered Bones',    icon:'🦴', collectible:false, desc:'Small bones. Bird? Or not. They are arranged in a pattern. You do not want to know what it means.' },
  herbs_dried:{ name:'Hanging Garlic',   icon:'🧄', collectible:false, desc:'Plaited and hung from the ceiling. Some bulbs are fresh. Some are dust. The smell keeps other things away.' },
  spider:    { name:'Spider Web',        icon:'🕸️', collectible:false, desc:'The web spans the entire corner. The spider is somewhere in it. It is bigger than your hand.' },
  attic_box: { name:'Storage Box',       icon:'📦', collectible:false, desc:'Dusty, unlabelled. Something shifts inside when you tilt it. You decide not to tilt it.' },
  locked_door:{ name:'The Basement Door', icon:'🔒', collectible:false, desc:'Heavy oak, bound in iron. The keyhole is shaped like a crescent moon. It does not rattle. It does not want to.' },
  secretshelf:{ name:'The Whispering Shelf', icon:'📖', collectible:false, desc:'Every book here is named, not titled. The shelf hums, very faintly, like paper about to speak.' },
  windowlamp:{ name:'The Porch Lamp', icon:'🏮', collectible:false, desc:'Lit before you arrived. There is no switch on this side of the door, and it has not gone out once while you have been standing here.' },
  helga_final:{ name:'Helga', icon:'🕯️', collectible:false, desc:'She is not screaming now. She is standing where the light does not reach, and she has been waiting long enough that she no longer looks impatient. The house was never the thing keeping her here.' },
  // ─── HER HISTORY, IN PIECES ─────────────────────────────────────────────────
  // Eight things left around the house that add up to who she is. Each one is
  // found in the order the house is walked, so the story arrives in sequence.
  village_letter: { name:'The Returned Letter', icon:'✉️', collectible:false, desc:'Unopened, and sent back. The address on the front is this house. Across the corner, in another hand: "We do not need her kind here." The postmark is sixty-one years old.' },
  photographs: { name:'The Photographs', icon:'🖼️', collectible:false, desc:'Nine frames in a row. The same four people in each, taken years apart. They get older. She does not. The last three frames are empty.' },
  remedy_ledger: { name:'The Remedy Ledger', icon:'📒', collectible:false, desc:'What she made, and who it went to. Fevers, a birth, a bad winter. Beside each name, the payment: refused, refused, left on the step, refused. Her handwriting stays level the whole way down.' },
  memorial_jars: { name:'The Memorial Jars', icon:'🫙', collectible:false, desc:'Shelf after shelf, and not one of them holds food. Each jar has something small in it, a button or a lock of hair or a pressed flower, and a label with a name and two dates. The oldest labels have gone brown.' },
  book_of_names: { name:'The Book of Names', icon:'📖', collectible:false, desc:'One page for each person she has outlived. A name, the year they came into this house, and one line about them. Four hundred and six pages. The next one is ruled and blank.' },
  unsent_letters: { name:'The Unsent Letters', icon:'📜', collectible:false, desc:'Bundled by decade and tied with string. Every envelope is addressed and sealed and not one has a stamp. The top bundle is from last winter. It is addressed to a name in the Book of Names.' },
  hans_bowl: { name:"Hans's Bowl", icon:'🥣', collectible:false, desc:'A shallow bowl of water and a cushion worn flat in the middle. Scratched into the stone beside it, in her hand: "He does not get older. I have checked every year since 1809."' },
  carved_names: { name:'The Names in the Wall', icon:'🕯️', collectible:false, desc:'Cut into the brick, a name for each of them, in the order they went. Candles at the foot of the wall, burned down and replaced many times over. There is no grave here and no door here. She has not tried to bring any of them back.' },

  helga_bed: { name:'Her Bed', icon:'🛏️', collectible:false, desc:'Made for two. She sleeps on the left, and has slept on the left for two hundred years, and the right side is still turned down and still made up, which is worse than if it were not. The quilt is patched with the same cloth in three places and the patches are older than the quilt.' },
  helga_bedside: { name:'Her Table', icon:'🕯️', collectible:false, desc:'A candle burned down and replaced so many times the brass holder has gone black, a comb with hair in it that is not grey, a cup, and a small book with no title on the spine. The book is a diary and the last entry is not a date, it is a name, and it is not hers.' },
  helga_wardrobe: { name:'Her Wardrobe', icon:'🚪', collectible:false, desc:'Her clothes, all of them dark, all of them mended. At the back, on a hanger she has not touched in a long time, a man\'s coat with the collar still holding the shape of somebody taller than her. It has been aired. Somebody has been airing it.' },
  hans_bed: { name:'Hans\'s Basket', icon:'🧺', collectible:false, desc:'A basket by the bed with a blanket folded small inside it, and a second blanket folded at the foot of the bed, and the same basket in every room of the house. He does not get older, so she keeps making them the same size, and she has never once had to make them bigger.' },
  insect_frame: { name:'The Insect Cases', icon:'🦋', collectible:false, desc:'Six to a case, pinned through the back and labelled in a hand that gets smaller as it goes on. Some of them she caught in this kitchen. Two of them are not from anywhere near here, and the pins in those are longer than they need to be.' },
  haunted_mirror: { name:'The Covered Mirror', icon:'🪞', collectible:false, desc:'A sheet over a mirror, tucked in at the corners, and the dust has settled on the cloth. The glass behind it is cold before you touch anything. Whatever is under there has been under there a long time, and nobody covered it in a hurry.' },
  hall_mirror: { name:'The Hall Mirror', icon:'🪞', collectible:false, desc:'Tall, gilt, and cracked from one corner to the other. It shows the hall correctly, and it shows it a half second late. Stand still and watch your own shoulder.' },
  landing_mirror: { name:'The Landing Mirror', icon:'🪞', collectible:false, desc:'Silvered badly at the edges, so everything within a hand of the frame has gone brown. You are in it. Nothing else in the landing is.' },
  wired_fox: { name:'The Fox, Wired', icon:'🦴', collectible:false, desc:'She found it on the road in the winter of 1841, whole except for the jaw, and wired it back together over four evenings. It hangs at the height her eye falls when she comes down the stairs, which is not an accident. The wire is the same gauge she uses on the herb bundles, and she has never once dusted it.' },
  crystal_cluster: { name:'The Crystal She Grew', icon:'🔮', collectible:false, desc:'Not bought and not mined. Amethyst grown round a bent nail she left in the wet corner, because that is how it happens if you are patient and the house is damp enough. She has let it take the wall. The tallest point is as long as a forearm, and the base of it holds the shape of two fingers.' },
  tarot_moon: { name:'The Moon, from Her Deck', icon:'🌙', collectible:false, desc:'Hand-painted, and not well. The ink is the same brown as her ledger. A moon with one eye shut, two towers, and a path that does not go where it appears to. The corner is soft from being turned.' },
  tarot_death: { name:'The Thirteenth Card', icon:'💀', collectible:false, desc:'A rider in black, a fallen crown, the sun coming up behind. The varnish has worn through at the top corner, the way a card wears when one thumb keeps coming back to it. In a deck of seventy-eight, this is the one she has handled most.' },
};

const state = { inventory:[], activeModal:null, currentRoom:'entrance', passageOpen:false, basementUnlocked:false, helgaSeen:false, kJarDropped:false, lBookDropped:false, lightsOn:{}, roomsVisited:{}, atticOpen:false };

// ─── THE ATTIC STAYS SHUT ────────────────────────────────────────────────────
// Mel's storyline: you go through every room in the house, and only then does
// the door at the top of the stairs open and let you up to meet Helga.
const ATTIC_ROOMS = ['entrance','living','kitchen','pantry','landing','library','bedroom','bathroom','basement'];
function atticUnlocked(){
  if(state.atticOpen) return true;
  return ATTIC_ROOMS.every(r => state.roomsVisited[r]);
}

// Review bypass, so the house can be inspected without touring it first:
//   ?unlock=1  opens the attic from the start and remembers it on this device
//   ?unlock=0  puts the lock back
try {
  const q = new URLSearchParams(location.search);
  if (q.get('unlock') === '1') localStorage.setItem('hex_atticOpen', '1');
  if (q.get('unlock') === '0') localStorage.removeItem('hex_atticOpen');
  if (localStorage.getItem('hex_atticOpen') === '1') state.atticOpen = true;
} catch (e) {}
const $ = id => document.getElementById(id);

// ─── LOADING ──────────────────────────────────────────────────────────────────
const STEPS = [
  [10,'Unlocking the front door…'],[30,'Lighting the candles…'],
  [55,'Placing the furniture…'],[75,'Listening for footsteps…'],
  [92,'She knows you are here…'],[100,'Welcome.'],
];
let si = 0;
function advanceLoad(){
  if(si>=STEPS.length) return;
  const [p,m]=STEPS[si++];
  $('load-bar').style.width=p+'%'; $('load-text').textContent=m;
  if(si<STEPS.length) setTimeout(advanceLoad,500+Math.random()*400);
  else setTimeout(()=>{ $('loading-screen').classList.add('hidden'); $('title-screen').classList.remove('hidden'); },900);
}
setTimeout(advanceLoad,300);

$('btn-enter').addEventListener('click',()=>{
  if(window.SFX) SFX.unlock();   // audio needs a user gesture
  $('title-screen').classList.add('hidden');
  $('game-canvas').classList.remove('hidden');
  $('hud').classList.remove('hidden');
  requestAnimationFrame(() => requestAnimationFrame(() => {
    try { initEngine(); }
    catch(e) {
      console.error('Engine init failed:', e);
      document.body.innerHTML = '<div style="color:#fff;padding:2rem;font-family:sans-serif;background:#0a0a0a;min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center"><div><h2 style="color:#c9a96e">Could not start 3D engine</h2><p style="margin-top:1rem;color:#aaa">' + e.message + '</p></div></div>';
    }
  }));
});

// ─── REAL TEXTURE URLS (CC0 — PolyHaven) ─────────────────────────────────────
const TEX = {
  stone_d:   'textures/stone_wall_diff_1k.webp',
  stone_n:   'textures/stone_wall_nor_gl_1k.webp',
  plaster_d: 'textures/plastered_stone_wall_diff_1k.webp',
  plaster_n: 'textures/plastered_stone_wall_nor_gl_1k.webp',
  wood_d:    'textures/wood_planks_dirt_diff_1k.webp',
  wood_n:    'textures/wood_planks_dirt_nor_gl_1k.webp',
  darkwood_d:'textures/wood_cabinet_worn_long_diff_1k.webp',
  darkwood_n:'textures/wood_cabinet_worn_long_nor_gl_1k.webp',
  rock_d:    'textures/rock_wall_07_diff_1k.webp',
  rock_n:    'textures/rock_wall_07_nor_gl_1k.webp',
  beam_d:    'textures/wood_planks_diff_1k.webp',
  beam_n:    'textures/wood_planks_nor_gl_1k.webp',
  mstone_d:  'textures/medieval_blocks_02_diff_1k.webp',
  mstone_n:  'textures/medieval_blocks_02_nor_gl_1k.webp',
  helga_p:   'textures/helga_portrait.webp?v=20260928p13',
};

// ─── ENGINE GLOBALS ──────────────────────────────────────────────────────────
let engine = null;
let scene  = null;
let camera = null;
let camYaw = 0, camPitch = 0;
let isDragging = false, dragStartX = 0, dragStartY = 0, lastClientX = 0, lastClientY = 0;
let tid = null;
let interactables = new Map();
const TAP = 10, SENS = 0.0025, PMIN = -0.52, PMAX = 0.52;

// ─── SHARED HELPERS ───────────────────────────────────────────────────────────
function mat(name){ const m=new BABYLON.StandardMaterial(name,scene); m.maxSimultaneousLights=8; m.specularColor=new BABYLON.Color3(0.04,0.04,0.04); return m; }

function pbr(name, diffUrl, norUrl, usc=2, vsc=2, tint=null, alpha=1.0) {
  const m = new BABYLON.StandardMaterial(name, scene);
  m.maxSimultaneousLights = 8;
  const dt = new BABYLON.Texture(diffUrl, scene);
  dt.uScale = usc; dt.vScale = vsc;
  m.diffuseTexture = dt;
  const nt = new BABYLON.Texture(norUrl, scene);
  nt.uScale = usc; nt.vScale = vsc;
  m.bumpTexture = nt;
  m.specularColor = new BABYLON.Color3(0.06, 0.06, 0.08);
  m.specularPower = 12;
  if (tint) m.diffuseColor = tint;
  if (alpha < 1) { m.alpha = alpha; m.transparencyMode = BABYLON.Material.MATERIAL_ALPHABLEND; }
  return m;
}

function emitM(name,r,g,b,ei=0.8){ const m=mat(name); m.diffuseColor=new BABYLON.Color3(r,g,b); m.emissiveColor=new BABYLON.Color3(r*ei,g*ei,b*ei); return m; }


// ─── DOORS & WINDOWS ─────────────────────────────────────────────────────────
// Doors that behave like doors: real wall openings, framed hinged panels with
// knobs that swing open on click. Windows: framed night glass with a cold glow.
let DOORS = {};   // mesh name -> {hinge, open}
let LIDS  = {};   // mesh name -> {hinge, open, angle}  chests and boxes that lift

function cloneWallMat(base, name, wRatio, hRatio){
  const m = base.clone(name);
  try {
    if(base.diffuseTexture){ m.diffuseTexture = base.diffuseTexture.clone(); m.diffuseTexture.uScale = base.diffuseTexture.uScale*wRatio; m.diffuseTexture.vScale = base.diffuseTexture.vScale*hRatio; }
    if(base.bumpTexture){ m.bumpTexture = base.bumpTexture.clone(); m.bumpTexture.uScale = base.bumpTexture.uScale*wRatio; m.bumpTexture.vScale = base.bumpTexture.vScale*hRatio; }
  } catch(e){}
  m.backFaceCulling = false;
  return m;
}

// A wall with real doorways: side fills between openings + a header above each.
// doors: [{dx,dz,dw,dh}] — doorway centres in WORLD coords, so rooms can pass
// the same coordinates they gave the old door slabs.
function doorwayWall(baseName, wallW, wallH, wx, wz, rotY, baseMat, doors){
  const lx=Math.cos(rotY), lz=-Math.sin(rotY);
  const offs=doors.map(d=>({off:(d.dx-wx)*lx+(d.dz-wz)*lz, dw:d.dw, dh:d.dh})).sort((a,b)=>a.off-b.off);
  const node=new BABYLON.TransformNode(baseName+'_wn',scene);
  node.position.set(wx,0,wz); node.rotation.y=rotY;
  const half=wallW/2;
  const fills=[]; let prev=-half;
  for(const o of offs){
    fills.push([prev,o.off-o.dw/2,wallH,0]);          // fill from the previous edge to this opening
    fills.push([o.off-o.dw/2,o.off+o.dw/2,wallH-o.dh,o.dh]);   // header above the opening, centered on it like the side fills
    prev=o.off+o.dw/2;
  }
  fills.push([prev,half,wallH,0]);
  fills.forEach((f,i)=>{
    const [c0,c1,sh,y0]=f;
    if(c1-c0<0.01||sh<0.01) return;
    const m=BABYLON.MeshBuilder.CreatePlane(baseName+'_seg'+i,{width:c1-c0,height:sh},scene);
    m.parent=node; m.position.set((c0+c1)/2,y0+sh/2,0);
    m.material=cloneWallMat(baseMat,baseName+'_seg'+i+'_m',(c1-c0)/wallW,sh/wallH);
  });
  return node;
}

// A floor slab cut around a stairwell. Every piece carries its own texture
// scaling so the texel density stays constant across the seams; sharing one
// material across pieces of different sizes is what produced the grey bands.
function floorPiece(name, w, d, cx, cz, baseM, ru, rv){
  const g = BABYLON.MeshBuilder.CreateGround(name, {width:w, height:d, subdivisions:2}, scene);
  const m = baseM.clone(name+'_m');
  if (baseM.diffuseTexture) {
    const t = baseM.diffuseTexture.clone();
    t.uScale = w * ru; t.vScale = d * rv;
    m.diffuseTexture = t;
  }
  if (baseM.bumpTexture) {
    const b = baseM.bumpTexture.clone();
    b.uScale = w * ru; b.vScale = d * rv;
    m.bumpTexture = b;
  }
  g.material = m;
  g.position.set(cx, 0, cz);
  g.receiveShadows = true;
  return g;
}

// The door itself: jambs, lintel, a hinged panel with inset faces and a knob.
// The panel keeps the historic mesh name so ray-picking and QA carry over.
function buildDoor(name, wx, wz, rotY, dw, dh, y0=0){
  const node=new BABYLON.TransformNode(name+'_wn',scene);
  node.position.set(wx,y0,wz); node.rotation.y=rotY;
  const frameM=mat(name+'_frameM'); frameM.diffuseColor=new BABYLON.Color3(0.11,0.075,0.045); frameM.specularColor=new BABYLON.Color3(0.02,0.02,0.02);
  for(const side of [-1,1]){
    const j=BABYLON.MeshBuilder.CreateBox(name+'_jamb'+(side<0?'L':'R'),{width:0.12,height:dh+0.24,depth:0.2},scene);
    j.parent=node; j.position.set(side*(dw/2+0.06),(dh+0.24)/2,0); j.material=frameM;
  }
  const lintel=BABYLON.MeshBuilder.CreateBox(name+'_lintel',{width:dw+0.36,height:0.14,depth:0.2},scene);
  lintel.parent=node; lintel.position.set(0,dh+0.17,0); lintel.material=frameM;
  const hinge=new BABYLON.TransformNode(name+'_hinge',scene);
  hinge.parent=node; hinge.position.set(-dw/2+0.045,0.05,0);
  const pw=dw-0.09, ph=dh-0.08;
  const panel=BABYLON.MeshBuilder.CreateBox(name,{width:pw,height:ph,depth:0.055},scene);
  panel.parent=hinge; panel.position.set(pw/2,ph/2,0);
  const doorM=mat(name+'_m'); doorM.diffuseColor=new BABYLON.Color3(0.16,0.105,0.06); doorM.specularColor=new BABYLON.Color3(0.04,0.04,0.05); doorM.specularPower=24;
  panel.material=doorM;
  const insetM=mat(name+'_inM'); insetM.diffuseColor=new BABYLON.Color3(0.125,0.08,0.045); insetM.specularColor=new BABYLON.Color3(0.02,0.02,0.02);
  [[ph*0.17,ph*0.34],[-ph*0.25,ph*0.40]].forEach(([cy,ch],i)=>{
    for(const s of [1,-1]){
      const q=BABYLON.MeshBuilder.CreateBox(name+'_inset'+i+(s>0?'f':'b'),{width:pw-0.18,height:ch,depth:0.014},scene);
      q.parent=panel; q.position.set(0,cy,s*0.033); q.material=insetM;
    }
  });
  const knobM=mat(name+'_knobM'); knobM.diffuseColor=new BABYLON.Color3(0.32,0.24,0.12); knobM.specularColor=new BABYLON.Color3(0.5,0.42,0.28); knobM.specularPower=48;
  const knobY=1.02-(0.05+ph/2);
  for(const s of [1,-1]){
    const k=BABYLON.MeshBuilder.CreateSphere(name+(s>0?'_knob':'_knobB'),{diameter:0.07},scene);
    k.parent=panel; k.position.set(pw-0.11,knobY,s*0.055); k.material=knobM;
  }
  interactables.set(name,name);
  interactables.set(name+'_knob',name);
  for(const s of [1,-1]) for(const i of [0,1]) interactables.set(name+'_inset'+i+(s>0?'f':'b'),name);   // the raised inset faces are part of the door
  DOORS[name]={hinge,open:false};
  return node;
}

// The swing: opens away from you, and you walk through as it passes halfway.
function swingDoor(d, target, spawn){
  if(window.SFX) SFX.doorCreak();   // the creak rides the swing
  if(new URLSearchParams(location.search).has('qa')){ if(target) transitionToRoom(target, spawn); return; }   // QA asserts instantly
  const t0=performance.now(), T=650; let walked=false;
  const obs=scene.onBeforeRenderObservable.add(()=>{
    const k=Math.min(1,(performance.now()-t0)/T);
    d.hinge.rotation.y=1.9*(1-Math.pow(1-k,3));
    if(target&&k>0.55&&!walked){walked=true;setTimeout(()=>{if(!state.activeModal)transitionToRoom(target, spawn)},60);}
    if(k>=1)scene.onBeforeRenderObservable.remove(obs);
  });
}

// A lid: lifts back on its hinge, and the things inside are their own click.
function swingLid(L){
  const target = L.open ? -L.angle : 0;
  if(L.face) L.face.isPickable = L.open;
  if(window.SFX && SFX.doorCreak) SFX.doorCreak();
  if(new URLSearchParams(location.search).has('qa')){ L.hinge.rotation.x = target; return; }
  const from = L.hinge.rotation.x, t0 = performance.now(), T = 700;
  const obs = scene.onBeforeRenderObservable.add(()=>{
    const k = Math.min(1,(performance.now()-t0)/T);
    const e = 1 - Math.pow(1-k,3);
    L.hinge.rotation.x = from + (target-from)*e;
    if(k>=1) scene.onBeforeRenderObservable.remove(obs);
  });
}

// A window: frame, muntins, night glass, and a faint cold glow inside.
function makeWindow(name, x, y, z, rotY, ww=1.1, wh=1.7){
  const node=new BABYLON.TransformNode(name+'_wn',scene);
  node.position.set(x,y,z); node.rotation.y=rotY;
  const woodM=mat(name+'_frM'); woodM.diffuseColor=new BABYLON.Color3(0.13,0.09,0.055); woodM.specularColor=new BABYLON.Color3(0.02,0.02,0.02);
  const bar=(n,w,h,cx,cy,cz)=>{const b=BABYLON.MeshBuilder.CreateBox(n,{width:w,height:h,depth:0.12},scene);b.parent=node;b.position.set(cx,cy,cz);b.material=woodM;return b;};
  bar(name+'_t',ww+0.18,0.09,0,wh/2+0.045,0);
  bar(name+'_b',ww+0.18,0.09,0,-wh/2-0.045,0);
  bar(name+'_l',0.09,wh+0.18,-ww/2-0.045,0,0);
  bar(name+'_r',0.09,wh+0.18,ww/2+0.045,0,0);
  bar(name+'_mv',0.05,wh,0,0,0.005);
  bar(name+'_mh',ww,0.05,0,0,0.005);
  const sill=BABYLON.MeshBuilder.CreateBox(name+'_sill',{width:ww+0.34,height:0.07,depth:0.24},scene);
  sill.parent=node; sill.position.set(0,-wh/2-0.1,0.03); sill.material=woodM;
  const glass=BABYLON.MeshBuilder.CreatePlane(name+'_glass',{width:ww,height:wh},scene);
  glass.parent=node; glass.position.z=-0.04;
  const gm=mat(name+'_glM');
  gm.diffuseColor=new BABYLON.Color3(0.01,0.01,0.02);
  gm.emissiveColor=new BABYLON.Color3(0.07,0.10,0.17);
  gm.specularColor=new BABYLON.Color3(0.1,0.1,0.1);
  gm.backFaceCulling=false;
  glass.material=gm;
  const moon=new BABYLON.PointLight(name+'_L',new BABYLON.Vector3(0,0,0.55),scene);
  moon.parent=node;
  moon.diffuse=new BABYLON.Color3(0.45,0.55,0.75); moon.specular=new BABYLON.Color3(0.1,0.1,0.15);
  moon.intensity=0.25; moon.range=4.5;
  return node;
}


// ─── STAIRCASES ──────────────────────────────────────────────────────────────
// Stairs between floors. The landing (or threshold) carries the historic
// interactable name, so clicking the stairs routes through the door handler.
// mode 'down': treads descend THROUGH a wall opening, into the floor below.
// mode 'up':   treads rise INSIDE the room toward the opening in the wall.
function makeStairs(name, wx, wz, rotY, opts={}){
  const mode=opts.mode||'down', steps=opts.steps??5, rise=opts.rise??0.18, run=opts.run??0.32, width=opts.width??1.9, clickKey=opts.clickKey||name;
  const node=new BABYLON.TransformNode(name+'_stwn',scene);
  node.position.set(wx,0,wz); node.rotation.y=rotY;
  const stM=mat(name+'_stM'); stM.diffuseColor=new BABYLON.Color3(0.19,0.13,0.075); stM.specularColor=new BABYLON.Color3(0.03,0.03,0.03);
  const railM=mat(name+'_railM'); railM.diffuseColor=new BABYLON.Color3(0.14,0.095,0.055); railM.specularColor=new BABYLON.Color3(0.02,0.02,0.02);
  if(mode==='downIn'){
    // The stairwell mouth: treads descend from the room's floor level toward the
    // wall opening. The room floor must be cut around the hole (see room files).
    for(let i=0;i<steps;i++){
      const t=BABYLON.MeshBuilder.CreateBox(name+'_tread'+i,{width:width,height:0.06,depth:run},scene);
      t.parent=node; t.position.set(0,-rise*(i+1),run*(steps-i-0.5)+0.15); t.material=stM;
      interactables.set(t.name,clickKey);
      const r=BABYLON.MeshBuilder.CreateBox(name+'_riser'+i,{width:width,height:rise,depth:0.03},scene);
      r.parent=node; r.position.set(0,-rise*(i+1)-rise/2,run*(steps-i-1)+0.15); r.material=stM; interactables.set(r.name,clickKey);
    }
    const L=BABYLON.MeshBuilder.CreateBox(name,{width:width,height:0.06,depth:0.3},scene);
    L.parent=node; L.position.set(0,0.03,run*steps+0.2); L.material=stM;   // threshold where the floor ends
    interactables.set(name,clickKey);
    // guard rails flanking the hole, newel post at the mouth. Rooms that build
    // their own balustrade round the opening pass rails:false, otherwise you get
    // two different railings standing on the same edge.
    if(opts.rails!==false){
      for(const sd of [-1,1]){
        const g=BABYLON.MeshBuilder.CreateBox(name+'_grail'+(sd<0?'L':'R'),{width:0.05,height:0.9,depth:run*steps+0.5},scene);
        g.parent=node; g.position.set(sd*(width/2+0.04),0.45,(run*steps+0.5)/2+0.1); g.material=railM;
      }
      const post=BABYLON.MeshBuilder.CreateBox(name+'_newel',{width:0.09,height:1.05,depth:0.09},scene);
      post.parent=node; post.position.set(width/2-0.05,0.525,run*steps+0.25); post.material=railM;
    }
    const glow=new BABYLON.PointLight(name+'_L',new BABYLON.Vector3(0,0.9,run*steps/2),scene);
    glow.parent=node; glow.diffuse=new BABYLON.Color3(0.8,0.6,0.4); glow.intensity=0.32; glow.range=3.5;
  } else if(mode==='upIn'){
    // A flight that climbs away from the room floor toward the wall, for a cellar
    // whose only way out is up. Tread 0 is the bottom step, nearest the room.
    for(let i=0;i<steps;i++){
      const t=BABYLON.MeshBuilder.CreateBox(name+'_tread'+i,{width:width,height:0.06,depth:run},scene);
      t.parent=node; t.position.set(0,rise*(i+1),run*(steps-i-0.5)+0.15); t.material=stM;
      interactables.set(t.name,clickKey);
      const r=BABYLON.MeshBuilder.CreateBox(name+'_riser'+i,{width:width,height:rise,depth:0.03},scene);
      r.parent=node; r.position.set(0,rise*(i+1)-rise/2,run*(steps-i-1)+0.15); r.material=stM;
      interactables.set(r.name,clickKey);
      const s2=BABYLON.MeshBuilder.CreateBox(name+'_side'+i,{width:0.05,height:rise+0.04,depth:run},scene);
      s2.parent=node; s2.position.set(width/2+0.03,rise*(i+1)-rise/2,run*(steps-i-0.5)+0.15); s2.material=railM;
      const s3=BABYLON.MeshBuilder.CreateBox(name+'_sideL'+i,{width:0.05,height:rise+0.04,depth:run},scene);
      s3.parent=node; s3.position.set(-(width/2+0.03),rise*(i+1)-rise/2,run*(steps-i-0.5)+0.15); s3.material=railM;
    }
    // the landing at the top, level with the last tread
    const L=BABYLON.MeshBuilder.CreateBox(name,{width:width,height:0.06,depth:0.34},scene);
    L.parent=node; L.position.set(0,rise*steps+0.03,0.16); L.material=stM;
    interactables.set(name,clickKey);
    // a handrail climbing beside it, on the right
    const post=BABYLON.MeshBuilder.CreateBox(name+'_newel',{width:0.08,height:0.95,depth:0.08},scene);
    post.parent=node; post.position.set(width/2-0.04,rise*steps+0.475,0.3); post.material=railM;
    const rail=BABYLON.MeshBuilder.CreateBox(name+'_rail',{width:0.05,height:0.06,depth:Math.hypot(run*steps,rise*steps)},scene);
    rail.parent=node;
    rail.position.set(width/2-0.04,rise*steps*0.5+0.86,run*steps*0.5+0.15);
    rail.rotation.x=-Math.atan2(rise,run); rail.material=railM;
  } else if(mode==='down'){
    for(let i=0;i<steps;i++){
      const t=BABYLON.MeshBuilder.CreateBox(name+'_tread'+i,{width:width,height:0.06,depth:run},scene);
      t.parent=node; t.position.set(0,-rise*(i+1),-(run*(i+0.5))-0.06); t.material=stM;
      interactables.set(t.name,clickKey);
      const r=BABYLON.MeshBuilder.CreateBox(name+'_riser'+i,{width:width,height:rise,depth:0.03},scene);
      r.parent=node; r.position.set(0,-rise*(i+1)-rise/2,-(run*(i+1))-0.045); r.material=stM; interactables.set(r.name,clickKey);
    }
    const L=BABYLON.MeshBuilder.CreateBox(name,{width:width,height:0.06,depth:0.32},scene);
    L.parent=node; L.position.set(0,0.03,-0.16); L.material=stM;
    interactables.set(name,clickKey);
    // newel post, balusters and a sloped handrail on the right side
    const post=BABYLON.MeshBuilder.CreateBox(name+'_newel',{width:0.09,height:1.05,depth:0.09},scene);
    post.parent=node; post.position.set(width/2-0.05,0.525,-0.05); post.material=railM;
    for(let i=0;i<steps;i+=2){
      const b=BABYLON.MeshBuilder.CreateBox(name+'_bal'+i,{width:0.05,height:0.9,depth:0.05},scene);
      b.parent=node; b.position.set(width/2-0.05,-rise*(i+1)+0.45,-(run*(i+0.5))-0.06); b.material=railM;
    }
    const railLen=Math.hypot(steps*run,steps*rise)+0.4;
    const rail=BABYLON.MeshBuilder.CreateBox(name+'_rail',{width:0.07,height:0.06,depth:railLen},scene);
    rail.parent=node; rail.rotation.x=-Math.atan(rise/run);
    rail.position.set(width/2-0.05,-steps*rise/2+0.92,-(steps*run)/2-0.25); rail.material=railM;
    const glow=new BABYLON.PointLight(name+'_L',new BABYLON.Vector3(0,0.9,-1.1),scene);
    glow.parent=node; glow.diffuse=new BABYLON.Color3(0.8,0.6,0.4); glow.intensity=0.32; glow.range=3.5;
  } else {
    for(let i=0;i<steps;i++){
      const t=BABYLON.MeshBuilder.CreateBox(name+'_tread'+i,{width:width,height:0.06,depth:run},scene);
      t.parent=node; t.position.set(0,rise*(i+1),run*(steps-i-0.5)+0.35); t.material=stM;
      interactables.set(t.name,clickKey);
      const r=BABYLON.MeshBuilder.CreateBox(name+'_riser'+i,{width:width,height:rise,depth:0.03},scene);
      r.parent=node; r.position.set(0,rise*(i+1)-rise/2,run*(steps-i-1)+0.35); r.material=stM; interactables.set(r.name,clickKey);
    }
    const L=BABYLON.MeshBuilder.CreateBox(name,{width:width,height:0.07,depth:0.4},scene);
    L.parent=node; L.position.set(0,rise*steps+0.035,0.15); L.material=stM;
    interactables.set(name,clickKey);
    // side rails so you don't step off the landing into the room below
    for(const sd of [-1,1]){
      const b=BABYLON.MeshBuilder.CreateBox(name+'_post'+(sd<0?'L':'R'),{width:0.07,height:0.95,depth:0.07},scene);
      b.parent=node; b.position.set(sd*(width/2-0.04),rise*steps+0.5,0.38); b.material=railM;
      const rl=BABYLON.MeshBuilder.CreateBox(name+'_rail'+(sd<0?'L':'R'),{width:0.05,height:0.05,depth:0.5},scene);
      rl.parent=node; rl.position.set(sd*(width/2-0.04),rise*steps+0.62,0.18); rl.material=railM;
    }
    const glow=new BABYLON.PointLight(name+'_L',new BABYLON.Vector3(0,rise*steps+1.2,0.6),scene);
    glow.parent=node; glow.diffuse=new BABYLON.Color3(0.8,0.6,0.4); glow.intensity=0.3; glow.range=3.5;
  }
  return node;
}

// ─── MODEL LOADER ───────────────────────────────────────────────────────────
const MODEL_BASE = location.pathname.includes('/preview/') ? '../models/' : 'models/';
let modelInstance = 0;
function loadModel(fileName, pos, scale, rotY, interactableKey, placement='floor') {
  const targetScene = scene;
  const instance = ++modelInstance;
  var dbg = document.getElementById('dbgLoad');
  if (dbg) dbg.textContent += fileName + '... | ';
  
  // Check if SceneLoader is available
  if (typeof BABYLON.SceneLoader === 'undefined') {
    if (dbg) dbg.textContent += 'FAIL:' + fileName + ' (no SceneLoader) | ';
    console.error('[Hexhaus] SceneLoader not available!');
    return;
  }
  
  // Use the full URL for clarity
  var fullUrl = MODEL_BASE + fileName;
  console.log('[Hexhaus] Loading model from:', fullUrl);
  
  BABYLON.SceneLoader.ImportMeshAsync(null, MODEL_BASE, fileName, targetScene).then(function(result) {
    if (targetScene !== scene) return;
    var meshes = result.meshes;
    // Babylon GLBs reuse names such as __root__; make picks unambiguous per instance.
    meshes.forEach((m, i) => { m.name = 'model_' + instance + '_' + i + '_' + m.name; });
    if (dbg && dbg.isConnected) dbg.textContent += fileName + ' OK (' + meshes.length + ') | ';
    console.log('[Hexhaus] Loaded model:', fileName, 'meshes:', meshes.length, 'scale:', scale);
    
    var root = meshes[0];
    if (!root) return;
    // Quaternius GLBs have an internal 100x authoring node; divide legacy scene scales once.
    const normalizedScale = scale * 0.01;
    root.scaling.set(normalizedScale, normalizedScale, normalizedScale);
    if (rotY) root.rotation.y = rotY;
    root.position.set(pos[0], pos[1], pos[2]);
    
    // Floor objects are grounded; wall/ceiling fixtures preserve their authored anchor.
    if (placement === 'floor') {
      root.computeWorldMatrix(true);
      let minY = Infinity;
      meshes.forEach(m => {
        m.computeWorldMatrix(true);
        if (m.getTotalVertices && m.getTotalVertices() > 0) {
          minY = Math.min(minY, m.getBoundingInfo().boundingBox.minimumWorld.y);
        }
      });
      if (Number.isFinite(minY)) root.position.y += pos[1] - minY;
    }
    
    // Reuse a converted material for meshes sharing one source material.
    const materialCache = new Map();
    meshes.forEach(function(m) {
      if (m.material && m.material.getClassName) {
        const sourceMaterial = m.material;
        if (materialCache.has(sourceMaterial)) { m.material = materialCache.get(sourceMaterial); return; }
        var stdMat = new BABYLON.StandardMaterial(m.name + '_std', targetScene);
        stdMat.maxSimultaneousLights = 8;
        if (m.material.albedoTexture) {
          stdMat.diffuseTexture = m.material.albedoTexture.clone();
        } else if (m.material.diffuseTexture) {
          stdMat.diffuseTexture = m.material.diffuseTexture.clone();
        }
        if (m.material.albedoColor) {
          stdMat.diffuseColor = m.material.albedoColor.clone();
        } else if (m.material.diffuseColor) {
          stdMat.diffuseColor = m.material.diffuseColor.clone();
        } else {
          stdMat.diffuseColor = new BABYLON.Color3(0.6, 0.5, 0.4);
        }
        stdMat.specularColor = new BABYLON.Color3(0.08, 0.08, 0.08);
        stdMat.specularPower = 16;
        stdMat.alpha = sourceMaterial.alpha ?? 1;
        stdMat.backFaceCulling = sourceMaterial.backFaceCulling;
        materialCache.set(sourceMaterial, stdMat);
        m.material = stdMat;
      }
    });
    
    if (interactableKey) {
      meshes.forEach(function(m) {
        if (m.getTotalVertices && m.getTotalVertices() > 0) interactables.set(m.name, interactableKey);
      });
    }
  }).catch(function(err) {
    if (targetScene !== scene) return;
    if (dbg && dbg.isConnected) dbg.textContent += 'FAIL:' + fileName + ' (' + (err.message || err) + ') | ';
    console.error('[Hexhaus] Model load FAILED:', fileName, err);
  });
}


// ─── CAMERA ──────────────────────────────────────────────────────────────────
function applyRot(){
  const f=new BABYLON.Vector3(
    Math.sin(camYaw)*Math.cos(camPitch),
    Math.sin(camPitch),
    Math.cos(camYaw)*Math.cos(camPitch)
  );
  camera.setTarget(camera.position.add(f));
}

let recentreAnim=null;
function recentreView(){
  if(recentreAnim) clearInterval(recentreAnim);
  const startPitch=camPitch, startFov=camera.fov;
  let prog=0;
  recentreAnim=setInterval(()=>{
    prog+=0.07;
    if(prog>=1){ prog=1; clearInterval(recentreAnim); recentreAnim=null; }
    const ease=1-Math.pow(1-prog,3);
    camPitch=startPitch*(1-ease);
    camera.fov=startFov+(1.1-startFov)*ease;
    applyRot();
  },16);
}


// ─── TRANSITION ──────────────────────────────────────────────────────────────
let isTransitioning = false;
// How many lights a material may carry. Twelve is the house's own budget and the
// default, but a GPU that cannot fit that many into one shader compiles nothing
// at all and the room draws a flat empty frame. If the repair below finds a cap
// that works it is kept, for this session and for the next one.
let lightCapFix = 0;
try { const v = parseInt(localStorage.getItem('hexLightCap'), 10); if (v > 0) lightCapFix = v; } catch (e) {}
// Rooms whose lit shader this machine will not compile. They paint every surface
// from its own texture instead. Per room, not global: a GPU that chokes on one
// room's light rig has no business flattening the other ten.
let unlitRooms = [];
let unlitAll = false;
try {
  // A new build means the shader may compile now, so anything remembered about
  // this machine from an older build is thrown away once and the lit path is
  // tried again from scratch.
  if (localStorage.getItem('hexRepairBuild') !== '127') {
    localStorage.removeItem('hexUnlit');
    localStorage.removeItem('hexUnlitRooms');
    localStorage.removeItem('hexUnlitAll');
    localStorage.removeItem('hexLightCap');
    localStorage.setItem('hexRepairBuild', '127');
  }
} catch (e) {}
try {
  const raw = localStorage.getItem('hexUnlitRooms');
  if (raw) { const a = JSON.parse(raw); if (Array.isArray(a)) unlitRooms = a; }
  else if (localStorage.getItem('hexUnlit') === '1') unlitRooms = ['basement'];
  unlitAll = localStorage.getItem('hexUnlitAll') === '1';
} catch (e) {}
function needsUnlit(id){ return unlitAll || unlitRooms.indexOf(id) >= 0; }
function rememberUnlitRoom(id){
  if (unlitRooms.indexOf(id) >= 0) return;
  unlitRooms.push(id);
  try {
    localStorage.setItem('hexUnlitRooms', JSON.stringify(unlitRooms));
    localStorage.removeItem('hexUnlit');
    // Two rooms means it is the machine, not the room. Stop making her sit
    // through the ladder in every doorway.
    if (unlitRooms.length >= 2) { unlitAll = true; localStorage.setItem('hexUnlitAll', '1'); }
  } catch (e) {}
}
function applyUnlitFallback(sc){
  sc.materials.forEach(m => {
    try {
      if (!m.emissiveColor) return;
      m.disableLighting = true;
      if (m.diffuseTexture && !m.emissiveTexture) m.emissiveTexture = m.diffuseTexture;
      m.emissiveColor = m.diffuseColor
        ? m.diffuseColor.clone().scale(0.9)
        : new BABYLON.Color3(0.55, 0.55, 0.55);
      m.markAsDirty(BABYLON.Material.AllDirtyFlag);
    } catch (e) {}
  });
}

// ─── WALKING, IN EVERY ROOM ──────────────────────────────────────────────────
// Rooms used to pin the camera to one spot and only let you look around. The
// house is walkable everywhere now, on WASD or the arrows and on the phone with
// the same stick as the yard. Each room declares its own floor rectangle in the
// registry, plus any openings it would otherwise let you walk over.
const walkKeys = Object.create(null);
const walkStick = { x: 0, y: 0, active: false, id: null };
let walkPadEl = null, walkKnobEl = null, walkKeysBound = false;

function bindWalkKeys(){
  if (walkKeysBound) return;
  walkKeysBound = true;
  window.addEventListener('keydown', e => { walkKeys[String(e.key).toLowerCase()] = true; }, {passive:true});
  window.addEventListener('keyup',   e => { walkKeys[String(e.key).toLowerCase()] = false; }, {passive:true});
}

function removeWalkStick(){
  if (walkPadEl && walkPadEl.parentNode) walkPadEl.parentNode.removeChild(walkPadEl);
  walkPadEl = null; walkKnobEl = null;
  walkStick.active = false; walkStick.id = null; walkStick.x = 0; walkStick.y = 0;
  for (const k in walkKeys) delete walkKeys[k];
}

function buildWalkStick(){
  if (walkPadEl) return;
  const isTouch = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window;
  if (!isTouch) return;
  walkPadEl = document.createElement('div');
  walkPadEl.id = 'walk-stick';
  walkPadEl.style.cssText = [
    'position:fixed', 'left:18px', 'bottom:calc(18px + env(safe-area-inset-bottom))',
    'width:118px', 'height:118px', 'border-radius:50%',
    'background:rgba(18,16,13,0.38)', 'border:2px solid rgba(214,190,150,0.38)',
    'z-index:9998', 'touch-action:none', 'user-select:none', '-webkit-user-select:none',
    '-webkit-tap-highlight-color:transparent',
    'display:flex', 'align-items:center', 'justify-content:center'
  ].join(';');
  walkKnobEl = document.createElement('div');
  walkKnobEl.style.cssText = [
    'width:54px', 'height:54px', 'border-radius:50%',
    'background:rgba(224,200,160,0.55)', 'border:2px solid rgba(242,222,184,0.70)',
    'pointer-events:none'
  ].join(';');
  walkPadEl.appendChild(walkKnobEl);
  document.body.appendChild(walkPadEl);

  const R = 40;
  const setFrom = (cx, cy) => {
    const r = walkPadEl.getBoundingClientRect();
    let dx = cx - (r.left + r.width/2);
    let dy = cy - (r.top + r.height/2);
    const d = Math.hypot(dx, dy);
    if (d > R) { dx = dx / d * R; dy = dy / d * R; }
    walkStick.x = dx / R;
    walkStick.y = -dy / R;
    walkKnobEl.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
  };
  walkPadEl.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation();
    walkStick.active = true; walkStick.id = e.pointerId;
    try { walkPadEl.setPointerCapture(e.pointerId); } catch (err) {}
    setFrom(e.clientX, e.clientY);
  });
  walkPadEl.addEventListener('pointermove', e => {
    if (!walkStick.active || e.pointerId !== walkStick.id) return;
    e.preventDefault(); e.stopPropagation();
    setFrom(e.clientX, e.clientY);
  });
  const release = e => {
    if (e.pointerId !== walkStick.id) return;
    walkStick.active = false; walkStick.id = null; walkStick.x = 0; walkStick.y = 0;
    walkKnobEl.style.transform = 'translate(0px,0px)';
  };
  walkPadEl.addEventListener('pointerup', release);
  walkPadEl.addEventListener('pointercancel', release);
}

// The light you carry: it lifts as you come up to something worth looking at,
// so a room opens up around you instead of sitting flat.
function nearestInteractable(){
  let best = 99;
  const p = camera.position;
  for (const meshName of interactables.keys()){
    const m = scene.getMeshByName(meshName);
    if (!m || !m.isEnabled()) continue;
    const d = BABYLON.Vector3.Distance(p, m.getAbsolutePosition());
    if (d < best) best = d;
  }
  return best;
}

// ── dead plants ───────────────────────────────────────────────────────────────
// Pots of things that died and were never cleared away. One scatter call in
// installWalk puts them in every room, pushed back against the walls and into
// the corners where nothing else stands. Each plant merges to three draws: pot,
// soil, foliage. No lights are added, so the light budget per room is unchanged.
// The cache is keyed to the scene it was built for. Materials belong to the
// scene that made them, and a material from a previous room still points at that
// room's scene uniform buffer, so reusing one in the next room threw inside
// Babylon on the first frame (activeCamera.globalPosition of null) and put an
// error bar on screen every time the player changed rooms.
const DP = { pot:null, soil:null, foliageA:null, foliageB:null, n:0, scene:null };
function dpMats(){
  if (DP.pot && DP.scene === scene) return DP;
  DP.scene = scene;
  DP.pot = mat('dp_potM');
  DP.pot.diffuseColor  = new BABYLON.Color3(0.36, 0.20, 0.14);
  DP.pot.emissiveColor = new BABYLON.Color3(0.075, 0.042, 0.028);
  DP.pot.specularColor = new BABYLON.Color3(0.05, 0.04, 0.03);
  DP.soil = mat('dp_soilM');
  DP.soil.diffuseColor  = new BABYLON.Color3(0.085, 0.070, 0.052);
  DP.soil.emissiveColor = new BABYLON.Color3(0.020, 0.016, 0.012);
  DP.soil.specularColor = new BABYLON.Color3(0.01, 0.01, 0.01);
  DP.soil.backFaceCulling = false;
  DP.foliageA = mat('dp_foliageA');
  DP.foliageA.diffuseColor  = new BABYLON.Color3(0.30, 0.235, 0.135);
  DP.foliageA.emissiveColor = new BABYLON.Color3(0.080, 0.062, 0.034);
  DP.foliageA.specularColor = new BABYLON.Color3(0.02, 0.02, 0.02);
  DP.foliageA.backFaceCulling = false;
  DP.foliageB = mat('dp_foliageB');
  DP.foliageB.diffuseColor  = new BABYLON.Color3(0.44, 0.395, 0.285);
  DP.foliageB.emissiveColor = new BABYLON.Color3(0.120, 0.105, 0.075);
  DP.foliageB.specularColor = new BABYLON.Color3(0.02, 0.02, 0.02);
  DP.foliageB.backFaceCulling = false;
  return DP;
}

function deadPlant(x, z, s, seed){
  const M = dpMats();
  let st = ((seed || 1) * 16807) % 2147483647;
  const rnd = () => { st = (st * 16807) % 2147483647; return st / 2147483647; };
  const tag = 'dp_' + (++DP.n) + '_';
  const potR = 0.145 * s, potH = 0.20 * s;
  const potParts = [], soilParts = [], leafParts = [];

  const pot = BABYLON.MeshBuilder.CreateCylinder(tag+'pot', {diameterTop:potR*2.0, diameterBottom:potR*1.5, height:potH, tessellation:12}, scene);
  pot.position.set(x, potH/2, z); potParts.push(pot);
  const rim = BABYLON.MeshBuilder.CreateCylinder(tag+'rim', {diameterTop:potR*2.18, diameterBottom:potR*2.06, height:potH*0.20, tessellation:12}, scene);
  rim.position.set(x, potH*0.92, z); potParts.push(rim);
  const soil = BABYLON.MeshBuilder.CreateCylinder(tag+'soil', {diameterTop:potR*1.86, height:0.02, tessellation:12}, scene);
  soil.position.set(x, potH*0.90, z); soilParts.push(soil);

  const up = new BABYLON.Vector3(0,1,0);
  const aimTo = (m, dx, dy, dz) => {
    const d = new BABYLON.Vector3(dx,dy,dz).normalize();
    const ax = BABYLON.Vector3.Cross(up, d);
    if (ax.length() > 1e-6) m.rotationQuaternion = BABYLON.Quaternion.RotationAxis(ax.normalize(), Math.acos(BABYLON.Vector3.Dot(up, d)));
  };
  const nStems = 4 + Math.floor(rnd()*4);
  for (let i=0;i<nStems;i++){
    const ang = rnd()*Math.PI*2;
    const lean = 0.10 + rnd()*0.62;
    const len = (0.26 + rnd()*0.42) * s;
    const dx = Math.cos(ang)*Math.sin(lean), dz = Math.sin(ang)*Math.sin(lean), dy = Math.cos(lean);
    const y0 = potH*0.92;
    const st1 = BABYLON.MeshBuilder.CreateCylinder(tag+'st'+i+'a', {diameterTop:0.012*s, diameterBottom:0.016*s, height:len*0.6, tessellation:5}, scene);
    st1.position.set(x + dx*len*0.3, y0 + dy*len*0.3, z + dz*len*0.3);
    aimTo(st1, dx, dy, dz); leafParts.push(st1);
    const n2 = new BABYLON.Vector3(dx*1.5 + (rnd()-0.5)*0.5, dy*0.55 - 0.45, dz*1.5 + (rnd()-0.5)*0.5).normalize();
    const L2 = len*0.55;
    const bx = x + dx*len*0.6, by = y0 + dy*len*0.6, bz = z + dz*len*0.6;
    const st2 = BABYLON.MeshBuilder.CreateCylinder(tag+'st'+i+'b', {diameterTop:0.006*s, diameterBottom:0.012*s, height:L2, tessellation:5}, scene);
    st2.position.set(bx + n2.x*L2*0.5, by + n2.y*L2*0.5, bz + n2.z*L2*0.5);
    aimTo(st2, n2.x, n2.y, n2.z); leafParts.push(st2);
    const nLeaf = 1 + Math.floor(rnd()*3);
    for (let l=0;l<nLeaf;l++){
      const t = 0.45 + rnd()*0.55;
      const lf = BABYLON.MeshBuilder.CreatePlane(tag+'lf'+i+'_'+l, {width:(0.045+rnd()*0.045)*s, height:(0.075+rnd()*0.075)*s, sideOrientation:BABYLON.Mesh.DOUBLESIDE}, scene);
      lf.position.set(bx + n2.x*L2*t + (rnd()-0.5)*0.05, by + n2.y*L2*t, bz + n2.z*L2*t + (rnd()-0.5)*0.05);
      lf.rotation.set(-0.5 - rnd()*0.9, rnd()*Math.PI*2, (rnd()-0.5)*0.8);
      leafParts.push(lf);
    }
  }
  const nFallen = 3 + Math.floor(rnd()*4);
  for (let f=0;f<nFallen;f++){
    const a = rnd()*Math.PI*2, d = potR*1.5 + rnd()*0.42;
    const fl = BABYLON.MeshBuilder.CreatePlane(tag+'fl'+f, {width:(0.05+rnd()*0.05)*s, height:(0.07+rnd()*0.06)*s, sideOrientation:BABYLON.Mesh.DOUBLESIDE}, scene);
    fl.position.set(x + Math.cos(a)*d, 0.006 + rnd()*0.004, z + Math.sin(a)*d);
    fl.rotation.set(-Math.PI/2 + (rnd()-0.5)*0.25, 0, rnd()*Math.PI*2);
    soilParts.push(fl);
  }
  const merge = (parts, nm, m) => {
    if (!parts.length) return;
    parts.forEach(q => { q.isPickable = false; });
    const mm = BABYLON.Mesh.MergeMeshes(parts, true, true, undefined, false, false);
    if (mm){ mm.name = nm; mm.material = m; mm.isPickable = false; }
  };
  merge(potParts,  tag+'potM',  M.pot);
  merge(soilParts, tag+'soilM', M.soil);
  merge(leafParts, tag+'folM',  (seed % 2 ? M.foliageB : M.foliageA));
}

// A scene that has not rendered yet still has identity world matrices, so every
// mesh measures as if it sat at the origin. Anything that picks or measures has
// to force the matrices through first.
function syncWorld(){
  const ms = scene.meshes;
  for (let i=0;i<ms.length;i++){
    const m = ms[i];
    if (!m || !m.computeWorldMatrix) continue;
    m.computeWorldMatrix(true);
    if (m.refreshBoundingInfo) m.refreshBoundingInfo();
  }
}

// Is there room for a pot here? Walls, floors and anything flat are ignored;
// a merged run of trim bigger than half the room is skipped so it cannot veto
// every wall position.
function dpFree(x, z, r, skipPots){
  if (skipPots === undefined) skipPots = true;
  const tb = new BABYLON.BoundingBox(new BABYLON.Vector3(x-r, 0.10, z-r), new BABYLON.Vector3(x+r, 0.66, z+r));
  const ms = scene.meshes;
  for (let i=0;i<ms.length;i++){
    const m = ms[i];
    if (!m || !m.isEnabled() || !m.getBoundingInfo) continue;
    const n = m.name;
    if (skipPots && n.indexOf('dp_') === 0) continue;
    if (n.indexOf('candle') === 0) continue;
    if (/floor|wall|ceil|sky|rug|carpet|ground|walk|shadow/i.test(n)) continue;
    const bb = m.getBoundingInfo().boundingBox;
    if (!bb) continue;
    if (bb.maximumWorld.y < 0.12) continue;
    if (bb.maximumWorld.x - bb.minimumWorld.x > 4.5) continue;
    if (bb.maximumWorld.z - bb.minimumWorld.z > 4.5) continue;
    if (bb.intersectsMinMax(tb.minimumWorld, tb.maximumWorld)) return false;
  }
  return true;
}

function deadPlantScatter(cfg){
  if (!cfg || cfg.plants === false) return;
  syncWorld();
  const want = cfg.plants || 6;
  const ix = 0.46, iz = 0.46;
  const x0 = cfg.x0, x1 = cfg.x1, z0 = cfg.z0, z1 = cfg.z1;
  const xm = (x0+x1)/2, zm = (z0+z1)/2;
  const cands = [
    [x0+ix, z0+iz], [x1-ix, z0+iz], [x0+ix, z1-iz], [x1-ix, z1-iz],
    [x0+ix, zm], [x1-ix, zm], [xm, z0+iz], [xm, z1-iz],
    [x0+ix, (z0+zm)/2], [x1-ix, (z0+zm)/2], [x0+ix, (zm+z1)/2], [x1-ix, (zm+z1)/2],
    [(x0+xm)/2, z0+iz], [(xm+x1)/2, z0+iz], [(x0+xm)/2, z1-iz], [(xm+x1)/2, z1-iz],
    [x0+ix, (z0+zm)/2 + 0.5], [x1-ix, (zm+z1)/2 - 0.5]
  ];
  const used = [];
  let placed = 0;
  for (const c of cands){
    if (placed >= want) break;
    const x = c[0], z = c[1];
    if (used.some(u => Math.hypot(u[0]-x, u[1]-z) < 1.05)) continue;
    if (cfg.block && cfg.block.some(b => x > b.x0-0.35 && x < b.x1+0.35 && z > b.z0-0.35 && z < b.z1+0.35)) continue;
    if (!dpFree(x, z, 0.34)) continue;
    deadPlant(x, z, 0.82 + ((placed*37)%13)/22, placed*97 + 11);
    used.push([x,z]); placed++;
  }
}

// ── candles ───────────────────────────────────────────────────────────────────
// Wax and flame only. The house is on a strict light budget, so not one of these
// is a light source: the flame is an unlit emissive cone and the wax carries a
// trace emissive so a candle still reads in a dim room. Each cluster merges to
// three meshes however many candles it holds.
const CANDLES = { scene:null, flames:[] };

function candleMats(){
  if (CANDLES.scene === scene && CANDLES.wax) return CANDLES;
  const wax = mat('candleWaxM');
  wax.diffuseColor = new BABYLON.Color3(0.88, 0.84, 0.72);
  wax.emissiveColor = new BABYLON.Color3(0.055, 0.048, 0.036);
  wax.specularColor = new BABYLON.Color3(0.05, 0.05, 0.04);

  const wick = mat('candleWickM');
  wick.diffuseColor = new BABYLON.Color3(0.09, 0.08, 0.07);
  wick.emissiveColor = new BABYLON.Color3(0.02, 0.014, 0.008);

  const flame = mat('candleFlameM');
  flame.diffuseColor = new BABYLON.Color3(0, 0, 0);
  flame.emissiveColor = new BABYLON.Color3(1.0, 0.58, 0.20);
  flame.disableLighting = true;
  flame.specularColor = new BABYLON.Color3(0, 0, 0);

  CANDLES.scene = scene; CANDLES.wax = wax; CANDLES.wick = wick; CANDLES.flame = flame;
  CANDLES.flames = [];

  // One observer for the whole room, so a hundred flames cost one tick.
  scene.onBeforeRenderObservable.add(() => {
    if (!CANDLES.flames || !CANDLES.flames.length) return;
    const t = performance.now() / 1000;
    for (let i=0;i<CANDLES.flames.length;i++){
      const f = CANDLES.flames[i];
      const m = f.mesh;
      if (!m || m.isDisposed()) continue;
      const k = 1 + 0.15*Math.sin(t*7.3 + f.phase) + 0.08*Math.sin(t*13.7 + f.phase*2.1);
      m.scaling.y = k;
      m.scaling.x = m.scaling.z = 1 + (k-1)*0.45;
    }
  });
  return CANDLES;
}

function candleCluster(x, z, y0, seed){
  const M = candleMats();
  let st = (seed*2654435761) % 2147483647; if (st <= 0) st += 2147483646;
  const rnd = () => { st = (st*16807) % 2147483647; return st/2147483647; };

  const n = 2 + Math.floor(rnd()*3);
  const spread = 0.055 + rnd()*0.085;
  const waxes = [], wicks = [], flames = [], flameYs = [];
  for (let i=0;i<n;i++){
    const a = rnd()*Math.PI*2, d = rnd()*spread;
    const cx = x + Math.cos(a)*d, cz = z + Math.sin(a)*d;
    const h = 0.06 + Math.pow(rnd(), 1.5)*0.40;
    const r = 0.020 + rnd()*0.030;
    const body = BABYLON.MeshBuilder.CreateCylinder('candleWax', {diameterTop: r*2*(0.84+rnd()*0.16), diameterBottom: r*2, height: h, tessellation: 10}, scene);
    body.position.set(cx, y0 + h/2, cz);
    waxes.push(body);

    const wk = BABYLON.MeshBuilder.CreateCylinder('candleWick', {diameter: 0.007, height: 0.022, tessellation: 4}, scene);
    wk.position.set(cx, y0 + h + 0.009, cz);
    wicks.push(wk);

    const fl = BABYLON.MeshBuilder.CreateCylinder('candleFlame', {diameterTop: 0.001, diameterBottom: 0.026 + r*0.35, height: 0.055, tessellation: 6}, scene);
    fl.position.set(cx, y0 + h + 0.020 + 0.0275, cz);
    flames.push(fl); flameYs.push(fl.position.y);
  }

  const wm = BABYLON.Mesh.MergeMeshes(waxes, true, true, undefined, false, false);
  if (wm){ wm.name = 'candlesWax'; wm.material = M.wax; wm.isPickable = false; }
  const km = BABYLON.Mesh.MergeMeshes(wicks, true, true, undefined, false, false);
  if (km){ km.name = 'candlesWick'; km.material = M.wick; km.isPickable = false; }
  const fm = BABYLON.Mesh.MergeMeshes(flames, true, true, undefined, false, false);
  if (fm){
    fm.name = 'candlesFlame'; fm.material = M.flame; fm.isPickable = false;
    // Merging bakes world transforms into the vertices and leaves the mesh sitting
    // on the world origin, so scaling it flickered every flame about the middle of
    // the room and slid them off their wicks by up to a metre. Pivot it on this
    // cluster, at the mean height of its flames, and the flicker stays where it
    // belongs.
    const cy = flameYs.reduce((a, b) => a + b, 0) / flameYs.length;
    fm.setPivotPoint(new BABYLON.Vector3(x, cy, z));
    CANDLES.flames.push({ mesh: fm, phase: rnd()*6.28 });
  }
}

function candleScatter(cfg){
  if (!cfg || cfg.candles === false) return;
  syncWorld();
  const want = cfg.candles || 7;
  const x0 = cfg.x0, x1 = cfg.x1, z0 = cfg.z0, z1 = cfg.z1;
  const xm = (x0+x1)/2, zm = (z0+z1)/2;
  const ix = 0.62, iz = 0.62;
  const cands = [
    [x0+ix, z0+iz], [x1-ix, z0+iz], [x0+ix, z1-iz], [x1-ix, z1-iz],
    [x0+ix, zm], [x1-ix, zm], [xm, z0+iz], [xm, z1-iz],
    [x0+ix, (z0+zm)/2], [x1-ix, (zm+z1)/2],
    [(x0+xm)/2, z0+iz], [(xm+x1)/2, z1-iz],
    [x0+ix, (zm+z1)/2], [x1-ix, (z0+zm)/2],
    [(x0+xm)/2, z1-iz], [(xm+x1)/2, z0+iz],
    [xm, zm]
  ];
  const used = [];
  let placed = 0;
  for (const c of cands){
    if (placed >= want) break;
    const x = c[0], z = c[1];
    if (used.some(u => Math.hypot(u[0]-x, u[1]-z) < 1.0)) continue;
    if (cfg.block && cfg.block.some(b => x > b.x0-0.35 && x < b.x1+0.35 && z > b.z0-0.35 && z < b.z1+0.35)) continue;
    if (!dpFree(x, z, 0.26, false)) continue;
    candleCluster(x, z, 0.02, placed*173 + 29);
    used.push([x,z]); placed++;
  }
}

// ── worn walls ────────────────────────────────────────────────────────────────
// Chipped paint, paper that has torn off the plaster, hairline cracks and damp.
// One 3x3 atlas of nine wear patches, drawn once per room; every decal samples
// one cell by having its UVs rewritten, so the whole room costs one material
// and one texture however many patches it carries.
// The cache is per scene. Every room builds a fresh scene and the old one is
// disposed with its textures, so a cache that outlives the scene hands the next
// room a dead texture and the wear draws nothing at all.
const WEAR = { scene:null, atlas:null, cut:null, soft:null };

function wearAtlas(){
  if (WEAR.scene === scene && WEAR.atlas) return WEAR;
  const S = 1024, N = 3, C = S / N;
  // No mipmaps on purpose. With mipmaps the alpha averages down as the patch
  // shrinks on screen, the alpha test then discards every pixel and the wear
  // silently vanishes at any distance at all.
  const dt = new BABYLON.DynamicTexture('wearAtlas', {width:S, height:S}, scene, true);
  dt.hasAlpha = true;
  const ctx = dt.getContext();
  ctx.clearRect(0, 0, S, S);

  const plaster = 'rgb(224,216,198)';
  const plasterDark = 'rgba(70,63,50,0.55)';
  const paperBase = 'rgb(122,110,82)';
  const paperStripe = 'rgb(98,88,64)';
  const paperMotif = 'rgb(142,130,98)';
  const tearLight = 'rgba(214,204,184,0.95)';
  const tearShadow = 'rgba(48,42,34,0.6)';

  function blob(cx, cy, rx, ry, wob, seed){
    ctx.beginPath();
    const N2 = 26;
    for (let i=0;i<=N2;i++){
      const a = i/N2*Math.PI*2;
      const w = 1 + (Math.sin(a*3+seed)*0.5 + Math.sin(a*7+seed*2.1)*0.3 + Math.sin(a*11+seed*3.3)*0.22)*wob;
      const x = cx + Math.cos(a)*rx*w, y = cy + Math.sin(a)*ry*w;
      if (i) ctx.lineTo(x,y); else ctx.moveTo(x,y);
    }
    ctx.closePath();
  }
  function rnd(seed){ let v = seed*9301 % 233280; return () => { v = (v*9301+49297) % 233280; return v/233280; }; }

  function cell(i){ return { x:(i%N)*C, y:Math.floor(i/N)*C }; }

  // 0 — a big patch of paint gone, plaster showing, flakes round the edge
  (function(){
    const o = cell(0), r = rnd(11);
    ctx.save(); ctx.translate(o.x, o.y);
    ctx.strokeStyle = plasterDark; ctx.lineWidth = 5;
    blob(C*0.5, C*0.5, C*0.40, C*0.33, 0.22, 1.7); ctx.fillStyle = plaster; ctx.fill(); ctx.stroke();
    for (let i=0;i<9;i++){
      const a = r()*Math.PI*2, d = C*(0.40+r()*0.18);
      const x = C*0.5+Math.cos(a)*d, y = C*0.5+Math.sin(a)*d;
      blob(x, y, C*(0.020+r()*0.070), C*(0.016+r()*0.055), 0.4, r()*9);
      ctx.fillStyle = plaster; ctx.fill();
    }
    ctx.globalAlpha = 0.35; ctx.strokeStyle = 'rgba(60,54,44,0.5)'; ctx.lineWidth = 2;
    blob(C*0.5, C*0.5, C*0.34, C*0.28, 0.3, 4.2); ctx.stroke();
    ctx.restore();
  })();

  // 1 — a hairline crack with a few branches
  (function(){
    const o = cell(1), r = rnd(23);
    ctx.save(); ctx.translate(o.x, o.y);
    ctx.strokeStyle = 'rgba(38,32,26,0.85)'; ctx.lineCap = 'round';
    ctx.lineWidth = 3;
    ctx.beginPath(); let x = C*0.5, y = C*0.06; ctx.moveTo(x,y);
    for (let i=1;i<=14;i++){
      x += (r()-0.5)*C*0.10; y = C*0.06 + i*C*0.062;
      ctx.lineTo(x,y);
      if (i%4===0){
        ctx.stroke(); ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x,y);
        ctx.lineTo(x + (r()-0.5)*C*0.22, y + C*0.10);
        ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x,y);
      }
    }
    ctx.stroke(); ctx.restore();
  })();

  // 2 — striped wallpaper torn away down one side
  (function(){
    const o = cell(2), r = rnd(37);
    ctx.save(); ctx.translate(o.x, o.y);
    ctx.beginPath();
    ctx.moveTo(C*0.04, C*0.04);
    let ty = C*0.04;
    for (let i=0;i<=18;i++){ ty += C*0.05; ctx.lineTo(C*(0.46 + Math.sin(i*1.7)*0.07 + r()*0.05), ty); }
    ctx.lineTo(C*0.96, C*0.96); ctx.lineTo(C*0.04, C*0.96); ctx.closePath();
    ctx.fillStyle = paperBase; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = paperStripe;
    for (let i=0;i<7;i++){ ctx.fillRect(C*0.04 + i*C*0.13, 0, C*0.045, C); }
    ctx.fillStyle = paperMotif;
    for (let gy=0; gy<6; gy++) for (let gx=0; gx<5; gx++){
      ctx.beginPath(); ctx.arc(C*0.10 + gx*C*0.18, C*0.10 + gy*C*0.17, C*0.017, 0, 7); ctx.fill();
    }
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(C*0.04, C*0.04); ty = C*0.04;
    for (let i=0;i<=18;i++){ ty += C*0.05; ctx.lineTo(C*(0.46 + Math.sin(i*1.7)*0.07 + r()*0.05), ty); }
    ctx.strokeStyle = tearShadow; ctx.lineWidth = 4; ctx.stroke();
    ctx.restore();
  })();

  // 3 — damp, a soft dark bloom
  (function(){
    const o = cell(3);
    ctx.save(); ctx.translate(o.x, o.y);
    const g = ctx.createRadialGradient(C*0.5, C*0.5, C*0.04, C*0.5, C*0.5, C*0.42);
    g.addColorStop(0,   'rgba(58,48,36,0.50)');
    g.addColorStop(0.55,'rgba(64,54,40,0.30)');
    g.addColorStop(1,   'rgba(64,54,40,0.0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(C*0.5, C*0.5, C*0.44, 0, 7); ctx.fill();
    ctx.restore();
  })();

  // 4 — scattered small chips
  (function(){
    const o = cell(4), r = rnd(53);
    ctx.save(); ctx.translate(o.x, o.y);
    for (let i=0;i<26;i++){
      const x = C*(0.10+r()*0.80), y = C*(0.10+r()*0.80);
      blob(x, y, C*(0.020+r()*0.075), C*(0.016+r()*0.060), 0.45, r()*9);
      ctx.fillStyle = plaster; ctx.fill();
      ctx.strokeStyle = plasterDark; ctx.lineWidth = 2; ctx.stroke();
    }
    ctx.restore();
  })();

  // 5 — a strip of paper peeling off and curling
  (function(){
    const o = cell(5), r = rnd(71);
    ctx.save(); ctx.translate(o.x, o.y);
    ctx.beginPath(); ctx.moveTo(C*0.30, C*0.02); ctx.lineTo(C*0.86, C*0.02);
    let yy = C*0.02;
    for (let i=0;i<=16;i++){ yy += C*0.058; ctx.lineTo(C*(0.86 - r()*0.10), yy); }
    ctx.lineTo(C*0.30, C*0.96); ctx.closePath();
    ctx.fillStyle = paperBase; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = paperStripe; for (let i=0;i<5;i++) ctx.fillRect(C*0.30+i*C*0.13, 0, C*0.04, C);
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(C*0.30, C*0.02); yy = C*0.02;
    for (let i=0;i<=16;i++){ yy += C*0.058; ctx.lineTo(C*(0.86 - r()*0.10), yy); }
    ctx.strokeStyle = tearShadow; ctx.lineWidth = 5; ctx.stroke();
    ctx.strokeStyle = tearLight; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();
  })();

  // 6 — scuffs and scratches low on the wall
  (function(){
    const o = cell(6), r = rnd(89);
    ctx.save(); ctx.translate(o.x, o.y);
    ctx.strokeStyle = 'rgba(96,88,76,0.45)'; ctx.lineCap = 'round';
    for (let i=0;i<22;i++){
      const x = C*(0.08+r()*0.84), y = C*(0.20+r()*0.70), l = C*(0.08+r()*0.34);
      ctx.lineWidth = 2 + r()*4;
      ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x + l*(r()>0.5?1:-1), y + (r()-0.5)*C*0.06); ctx.stroke();
    }
    ctx.restore();
  })();

  // 7 — floral wallpaper torn open, plaster behind
  (function(){
    const o = cell(7), r = rnd(101);
    ctx.save(); ctx.translate(o.x, o.y);
    ctx.beginPath(); ctx.moveTo(C*0.04, C*0.06);
    let tx = C*0.04;
    for (let i=0;i<=16;i++){ tx += C*0.058; ctx.lineTo(C*(0.62 + Math.sin(i*2.3)*0.10), C*0.06 + i*C*0.05); }
    ctx.lineTo(C*0.04, C*0.94); ctx.closePath();
    ctx.fillStyle = 'rgb(108,96,78)'; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = 'rgb(128,116,92)';
    for (let gy=0; gy<7; gy++) for (let gx=0; gx<6; gx++){
      const px = C*0.09 + gx*C*0.16, py = C*0.09 + gy*C*0.15;
      ctx.beginPath(); ctx.arc(px, py, C*0.020, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(px + C*0.03, py - C*0.02, C*0.011, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(px - C*0.03, py - C*0.02, C*0.011, 0, 7); ctx.fill();
    }
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(C*0.04, C*0.06); tx = C*0.04;
    for (let i=0;i<=16;i++){ tx += C*0.058; ctx.lineTo(C*(0.62 + Math.sin(i*2.3)*0.10), C*0.06 + i*C*0.05); }
    ctx.strokeStyle = tearShadow; ctx.lineWidth = 4; ctx.stroke();
    ctx.restore();
  })();

  // 8 — mould creeping up from a corner
  (function(){
    const o = cell(8), r = rnd(131);
    ctx.save(); ctx.translate(o.x, o.y);
    for (let i=0;i<140;i++){
      const t = r();
      const x = C*(0.05 + t*0.62) + (r()-0.5)*C*0.10;
      const y = C*0.95 - t*C*0.72 + (r()-0.5)*C*0.10;
      ctx.beginPath(); ctx.arc(x, y, C*(0.006+r()*0.026), 0, 7);
      ctx.fillStyle = 'rgba(34,30,24,'+(0.10+r()*0.35).toFixed(2)+')'; ctx.fill();
    }
    ctx.restore();
  })();

  dt.update(false);

  const cut = mat('wearCutM');
  cut.diffuseTexture = dt;
  cut.diffuseTexture.hasAlpha = true;
  cut.useAlphaFromDiffuseTexture = true;
  // Blended rather than alpha-tested. The atlas is mostly transparent, so a cut
  // test on a small patch throws the whole thing away at any distance.
  cut.transparencyMode = BABYLON.Material.MATERIAL_ALPHABLEND;
  cut.disableDepthWrite = false;
  cut.backFaceCulling = false;
  cut.specularColor = new BABYLON.Color3(0.02,0.02,0.02);

  const soft = mat('wearSoftM');
  soft.diffuseTexture = dt;
  soft.diffuseTexture.hasAlpha = true;
  soft.useAlphaFromDiffuseTexture = true;
  soft.transparencyMode = BABYLON.Material.MATERIAL_ALPHABLEND;
  soft.backFaceCulling = false;
  soft.specularColor = new BABYLON.Color3(0.01,0.01,0.01);
  soft.disableDepthWrite = true;

  WEAR.scene = scene; WEAR.atlas = dt; WEAR.cut = cut; WEAR.soft = soft;
  return WEAR;
}

function wearUV(mesh, cellIndex){
  const N = 3;
  const cx = cellIndex % N, cy = Math.floor(cellIndex / N);
  const u0 = cx/N, u1 = (cx+1)/N;
  const v1 = 1 - cy/N, v0 = 1 - (cy+1)/N;
  const uv = mesh.getVerticesData(BABYLON.VertexBuffer.UVKind);
  if (!uv) return;
  const out = new Array(uv.length);
  for (let i=0;i<uv.length;i+=2){
    out[i]   = u0 + uv[i]  *(u1-u0);
    out[i+1] = v0 + uv[i+1]*(v1-v0);
  }
  mesh.setVerticesData(BABYLON.VertexBuffer.UVKind, out);
}

// The first thing a horizontal ray meets, provided it looks like a wall: a
// near-vertical normal, at least 1.5m away, and a face wider than any door,
// window or piece of furniture. Anything else and the spot is no good.
function wearWallHit(ox, oy, oz, dx, dz){
  const ray = new BABYLON.Ray(new BABYLON.Vector3(ox, oy, oz), new BABYLON.Vector3(dx, 0, dz), 30);
  // A permissive predicate on purpose: the panelling, the skirting and the
  // wainscot are not pickable, so a normal pick sails past them to the bare wall
  // behind and the patch ends up buried inside the woodwork.
  const hit = scene.pickWithRay(ray, m => m.isEnabled() && !/^(wear_|dp_|walk|glow|sky)/i.test(m.name));
  if (!hit || !hit.hit || !hit.pickedMesh) return null;
  if (hit.distance < 1.5) return null;
  const n = hit.getNormal(true);
  if (Math.abs(n.y) > 0.2) return null;
  hit.pickedMesh.refreshBoundingInfo();
  const bb = hit.pickedMesh.getBoundingInfo().boundingBox;
  const across = Math.abs(dx) > 0.5 ? (bb.maximumWorld.z - bb.minimumWorld.z) : (bb.maximumWorld.x - bb.minimumWorld.x);
  if (across < 2.4) return null;
  return hit;
}

function wallWearScatter(cfg){
  if (!cfg || cfg.wear === false) return;
  const W = wearAtlas();
  syncWorld();
  const want = cfg.wear || 16;
  const x0 = cfg.x0, x1 = cfg.x1, z0 = cfg.z0, z1 = cfg.z1;
  const cx = (x0+x1)/2, cz = (z0+z1)/2;
  let st = ((cfg.wearSeed || 7) * 7919) % 2147483647;
  const rnd = () => { st = (st * 16807) % 2147483647; return st / 2147483647; };

  const dirs = [
    {dx: 1, dz: 0, ox: x0+0.35, oy: 0, oz: 0, along:'z'},
    {dx:-1, dz: 0, ox: x1-0.35, oy: 0, oz: 0, along:'z'},
    {dx: 0, dz: 1, ox: 0, oy: 0, oz: z0+0.35, along:'x'},
    {dx: 0, dz:-1, ox: 0, oy: 0, oz: z1-0.35, along:'x'}
  ];
  let placed = 0;
  const spots = [];
  for (const d of dirs){
    for (let k=0;k<5;k++){
      if (placed >= want) break;
      const f = 0.12 + k*0.19 + (rnd()-0.5)*0.07;
      const y = 0.80 + rnd()*1.70;
      const ax = d.along==='x' ? x0 + (x1-x0)*f : cx;
      const az = d.along==='z' ? z0 + (z1-z0)*f : cz;
      const ox = d.along==='x' ? ax : d.ox;
      const oz = d.along==='z' ? az : d.oz;
      if (ox < x0 || ox > x1 || oz < z0 || oz > z1) continue;
      if (spots.some(sp => Math.abs(sp[0]-ox) < 0.7 && Math.abs(sp[1]-oz) < 0.7 && Math.abs(sp[2]-y) < 0.9)) continue;
      const hit = wearWallHit(ox, y, oz, d.dx, d.dz);
      if (!hit) continue;
      const cellIndex = Math.floor(rnd()*9);
      const wide = cellIndex===2 || cellIndex===5 || cellIndex===7;
      const w = (wide ? 1.30 : 0.98) * (0.75 + rnd()*0.80);
      const h = w * (wide ? 1.15 : 0.85) * (0.8 + rnd()*0.5);
      const p = BABYLON.MeshBuilder.CreatePlane('wear_'+placed, {width:w, height:h, sideOrientation:BABYLON.Mesh.DOUBLESIDE}, scene);
      p.position.set(hit.pickedPoint.x - d.dx*0.018, y, hit.pickedPoint.z - d.dz*0.018);
      p.rotation.y = Math.atan2(-d.dx, -d.dz);
      p.rotation.z = (rnd()-0.5)*0.14;
      p.rotation.x = (rnd()-0.5)*0.05;
      wearUV(p, cellIndex);
      p.material = (cellIndex===3 || cellIndex===8) ? W.soft : W.cut;
      p.isPickable = false;
      spots.push([ox, oz, y]);
      placed++;
    }
  }
}

function installWalk(cfg){
  bindWalkKeys();
  buildWalkStick();
  const PACE = 2.6;                       // indoors: slower than the yard's 6
  const blocks = cfg.block || [];
  const inBlock = (x, z) => blocks.some(b => x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1);

  // A few dead plants, along the walls and into the corners. Decoration must
  // never be able to take a room down with it.
  try { deadPlantScatter(cfg); } catch (e) { if (window.__hexDiag) window.__hexDiag('dead plants failed in ' + (state && state.currentRoom) + ': ' + e.message); }
  // Chipped paint, torn paper, cracks and damp on the walls. Same rule: it must
  // never be able to take a room down with it.
  try { wallWearScatter(cfg); } catch (e) { if (window.__hexDiag) window.__hexDiag('wall wear failed in ' + (state && state.currentRoom) + ': ' + e.message); }
  // More cobwebs, corners and ceiling lines.
  try { webScatter(Object.assign({room: state && state.currentRoom}, cfg)); } catch (e) { if (window.__hexDiag) window.__hexDiag('cobwebs failed in ' + (state && state.currentRoom) + ': ' + e.message); }
  // Candles all over the house, none of them a light source.
  try { candleScatter(cfg); } catch (e) { if (window.__hexDiag) window.__hexDiag('candles failed in ' + (state && state.currentRoom) + ': ' + e.message); }

  // A line of salt across a threshold (walk.salt). It holds the player back, but
  // leaning on it scuffs it aside after a moment instead of blocking for good.
  const salt = cfg.salt || null;
  let saltPush = 0;
  let saltGave = !!(state && state.saltCrossed);
  function giveSalt(){
    const grains = scene && scene.metadata && scene.metadata.saltGrains;
    if (grains) grains.forEach(m => {
      if (!m || m.isDisposed()) return;
      m.scaling.y = 0.42; m.position.z += 0.06;
      if (m.material) m.material.alpha = 0.62;
    });
  }

  // The carried light is one more than these rooms were built for, and Babylon
  // caps lights per material at 8 by default, which silently dropped it. The
  // caps go up just enough to include it.
  scene.materials.forEach(m => {
    if (!m.maxSimultaneousLights) return;
    m.maxSimultaneousLights = lightCapFix ? Math.min(lightCapFix, 12) : Math.max(m.maxSimultaneousLights, 12);
  });


  const glow = new BABYLON.PointLight('walk_glow', new BABYLON.Vector3(0, 0, 0), scene);
  glow.parent = camera;
  glow.diffuse  = new BABYLON.Color3(1.00, 0.88, 0.66);
  glow.specular = new BABYLON.Color3(0.18, 0.16, 0.12);
  // A room can ask for a dimmer carried light (walk.dim) when it is meant to be
  // nearly unlit and a full lamp would flatten it.
  const glowBase = cfg.dim ? 0.85 : 0.55;
  const glowPeak = cfg.dim ? 1.90 : 2.10;
  glow.intensity = glowBase;
  glow.range = cfg.dim ? 7.0 : 8.0;

  let near = 99, tick = 0;
  scene.registerBeforeRender(() => {
    if (state && state.activeModal) return;
    const dt = Math.min(0.05, engine.getDeltaTime() * 0.001);

    let mx = 0, mz = 0;
    if (walkKeys['w'] || walkKeys['arrowup'])    mz += 1;
    if (walkKeys['s'] || walkKeys['arrowdown'])  mz -= 1;
    if (walkKeys['a'] || walkKeys['arrowleft'])  mx -= 1;
    if (walkKeys['d'] || walkKeys['arrowright']) mx += 1;
    mx += walkStick.x; mz += walkStick.y;

    const raw = Math.hypot(mx, mz);
    if (raw >= 0.02) {
      const mag = Math.min(1, raw);
      mx = mx / raw * mag; mz = mz / raw * mag;
      const fx = Math.sin(camYaw), fz = Math.cos(camYaw);
      const rx = fz, rz = -fx;
      let nx = camera.position.x + (fx * mz + rx * mx) * PACE * dt;
      let nz = camera.position.z + (fz * mz + rz * mx) * PACE * dt;
      nx = Math.max(cfg.x0, Math.min(cfg.x1, nx));
      nz = Math.max(cfg.z0, Math.min(cfg.z1, nz));
      // The salt line stops a forward step until it has been pushed through.
      if (salt && !saltGave && nz < salt.z && nz > salt.z - 1.2 &&
          nx > salt.x0 && nx < salt.x1) {
        nz = salt.z + 0.015;
        saltPush += dt;
        if (saltPush > (salt.hold || 1.1)) {
          saltGave = true;
          if (state) state.saltCrossed = true;
          if (window.SFX && SFX.rattle) SFX.rattle();
          giveSalt();
        }
      }
      // slide along a blocked edge rather than sticking to it
      if (!inBlock(nx, camera.position.z)) camera.position.x = nx;
      if (!inBlock(camera.position.x, nz)) camera.position.z = nz;
      applyRot();
    }

    tick += dt;
    if (tick > 0.12) { tick = 0; near = nearestInteractable(); }
    const want = glowBase + Math.min(1, Math.max(0, (3.4 - near) / 3.4)) * glowPeak;
    if (isFinite(want)) glow.intensity += (want - glow.intensity) * Math.min(1, dt * 4);

    // Last line of defence. One NaN anywhere in the camera takes the whole room
    // off the screen: every mesh fails the frustum test, nothing throws, and all
    // that is left is the clear colour behind an otherwise normal HUD. Put the
    // camera back on its feet and say it happened.
    const bad = v => !isFinite(v);
    if (bad(camYaw) || bad(camPitch) || bad(camera.fov) || camera.fov <= 0 ||
        bad(camera.position.x) || bad(camera.position.y) || bad(camera.position.z) ||
        bad(camera.minZ) || bad(camera.maxZ)) {
      camYaw = ROOMS[state.currentRoom] ? ROOMS[state.currentRoom].camYaw : 0;
      camPitch = 0; camera.fov = 1.1; camera.minZ = 0.1; camera.maxZ = 60;
      const sp = ROOMS[state.currentRoom] ? ROOMS[state.currentRoom].camPos : [0, 1.7, 0];
      camera.position.set(sp[0], sp[1], sp[2]);
      applyRot();
      if (window.__hexDiag) window.__hexDiag('CAMERA RECOVERED in ' + state.currentRoom + ': fov ' + camera.fov + ', yaw ' + camYaw);
    }
  });
}

// Where a door puts you on the far side, when the room's own entry point is
// nowhere near that door. Keyed by the room you are leaving and the door you
// used, because several rooms share one door key.
const EXIT_SPAWN = {
  'entrance:door_exterior': { pos: [0, 1.7, 7.7],  yaw: Math.PI },   // out on the porch, facing the yard
  'exterior:door_entrance': { pos: [0, 1.7, 4.9],  yaw: Math.PI },   // just inside the front door, facing the hall
  // The bedroom sits between the landing and the bathroom, so each of those
  // doors now opens onto it rather than onto each other.
  'landing:door_bedroom':   { pos: [-1.85, 1.7, 0], yaw: Math.PI/2 },   // in the bedroom, facing the bed
  'bedroom:door_landing':   { pos: [4.95, 1.7, 0],  yaw: -Math.PI/2 },  // back on the landing, facing into it
  'bedroom:door_bathroom':  { pos: [0, 1.7, 1.35],  yaw: Math.PI },     // inside the bathroom, facing the tub
  'bathroom:door_bedroom':  { pos: [1.85, 1.7, 0],  yaw: -Math.PI/2 }   // back in the bedroom, facing the bed
};

function transitionToRoom(roomId, spawn){
  if(isTransitioning) return;
  if(!ROOMS[roomId]) { console.warn('Unknown room:', roomId); return; }
  if(recentreAnim){ clearInterval(recentreAnim); recentreAnim=null; }
  if(window._creakTimer){ clearInterval(window._creakTimer); window._creakTimer=null; }
  document.getElementById('dbgLoad')?.remove();
  isTransitioning = true;
  const canvas = $('game-canvas');
  canvas.style.transition = 'opacity 0.4s';
  canvas.style.opacity = '0.3';
  try {
    if(scene) scene.dispose();
    interactables = new Map();
    DOORS = {}; LIDS = {};
    scene = new BABYLON.Scene(engine);
    scene.clearColor = new BABYLON.Color4(0.04,0.08,0.12,1);
    scene.fogMode    = BABYLON.Scene.FOGMODE_EXP2;
    scene.fogColor   = new BABYLON.Color3(0.06,0.12,0.18);
    scene.fogDensity = 0.025;
    const r = ROOMS[roomId];
    const sp = (spawn && spawn.pos) ? spawn.pos : r.camPos;
    camera = new BABYLON.UniversalCamera('cam', new BABYLON.Vector3(sp[0],sp[1],sp[2]), scene);
    // FIX: use a valid forward target, not the camera's own position (degenerate → NaN rotation)
    camera.setTarget(new BABYLON.Vector3(sp[0],sp[1],sp[2]+1));
    camera.minZ=0.1; camera.maxZ=60; camera.fov=1.1;
    camera.inputs.clear();
    // FIX: explicitly reset rotation before applyRot to clear any stale state
    camera.rotation = new BABYLON.Vector3(0,0,0);
    camYaw = (spawn && typeof spawn.yaw === 'number') ? spawn.yaw : r.camYaw;
    camPitch=0; applyRot();
    // FIX: force view matrix recompute to discard any cached NaN
    camera.getViewMatrix(true);
    removeWalkStick();
    r.build();
    if (r.walk) installWalk(r.walk);
    // Collected objects stay gone when a room is revisited.
    state.inventory.forEach(key => {
      for (const [meshName, itemKey] of interactables) {
        if (itemKey === key) scene.getMeshByName(meshName)?.setEnabled(false);
      }
    });
    state.currentRoom = roomId;
    state.roomsVisited[roomId] = true;
    const alreadyUnlit = needsUnlit(roomId);
    if (alreadyUnlit) applyUnlitFallback(scene);

    // ── sound & animation pass: your step, the house's noises, one-shot drops ──
    if(window.SFX){
      SFX.creak(0.7);                                   // your first step onto the boards
      if(roomId==='kitchen' && !state.kJarDropped){     // the pot that will not stay on its shelf
        state.kJarDropped=true;
        setTimeout(()=>{
          if(state.currentRoom!=='kitchen'||!scene) return;
          const pot=BABYLON.MeshBuilder.CreateCylinder('fx_k_pot',{diameter:0.12,height:0.17,tessellation:12},scene);
          pot.position.set(5.1,1.55,-5.6); pot.rotation.z=0.12;
          const pm=mat('fx_k_potM'); pm.diffuseColor=new BABYLON.Color3(0.34,0.19,0.10); pm.specularColor=new BABYLON.Color3(0.3,0.2,0.12);
          pot.material=pm;
          SFX.dropAnim(pot,0.085,{size:0.9,spin:1.6,rest:m=>{m.rotation.z=1.35;}});
        },1200);
      }
      if(roomId==='library' && !state.lBookDropped){   // a book knocked from its case
        state.lBookDropped=true;
        setTimeout(()=>{
          if(state.currentRoom!=='library'||!scene) return;
          const bk=BABYLON.MeshBuilder.CreateBox('fx_l_book',{width:0.22,height:0.035,depth:0.15},scene);
          bk.position.set(3.0,1.5,-5.4);
          const bm=mat('fx_l_bookM'); bm.diffuseColor=new BABYLON.Color3(0.22,0.10,0.09); bm.specularColor=new BABYLON.Color3(0.05,0.05,0.05);
          bk.material=bm;
          SFX.dropAnim(bk,0.018,{size:0.6,spin:2.4,rest:m=>{m.rotation.z=0.35;}});
        },1600);
      }
      window._creakTimer=setInterval(()=>{ if(!state.activeModal&&Math.random()<0.6) SFX.creak(0.5+Math.random()*0.8); },15000);
    }
    // The house's residents drift where they please.
    if (typeof spawnApparitions === 'function') spawnApparitions(roomId);
    // No room may ask a material to compile more than ten lights. Eleven is where
    // the lit shader stops compiling on some desktop GPUs, and a shader that will
    // not compile draws the whole room empty with no error at all. The dimmest
    // point lights go first; the player's own light always stays.
    const capLights = (sc) => {
      try {
        if (sc !== scene || sc.isDisposed) return;
        const MAXL = 10;
        if (sc.lights.length <= MAXL) return;
        const spare = sc.lights
          .filter(l => l.getClassName() === 'PointLight' && l.name !== 'walk_glow')
          .sort((a, b) => (a.intensity * (a.range || 1)) - (b.intensity * (b.range || 1)));
        while (sc.lights.length > MAXL && spare.length) spare.shift().dispose();
      } catch (e) {}
    };
    const capScene = scene;
    capLights(capScene);
    setTimeout(() => capLights(capScene), 1600);
    $('room-name').textContent = r.name;
    canvas.style.opacity = '1';
    isTransitioning = false;
    // If a room builds but the camera draws none of it, the screen shows the
    // scene's clear colour and nothing else, with no error anywhere. Watch for
    // that once the room has settled and say what the camera looks like, so the
    // failure names itself instead of looking like an empty room.
    const watchRoom = roomId, watchScene = scene;
    setTimeout(() => {
      if (scene !== watchScene || !camera || scene.isDisposed) return;
      const drawn = scene.getActiveMeshes ? scene.getActiveMeshes().length : -1;
      const cold = [];
      scene.meshes.forEach(m => {
        const mm = m.material;
        if (mm && mm.getEffect && !mm.isReady(m)) cold.push(m.name + ':' + mm.name);
      });
      if (drawn > 0) return;
      const n = v => (typeof v === 'number' && isFinite(v)) ? v.toFixed(3) : String(v);
      const report = 'DRAWS NOTHING in ' + watchRoom +
        ': meshes ' + scene.meshes.length + ', drawn ' + drawn +
        ', materials not ready ' + cold.length + (cold.length ? ' [' + cold.slice(0, 6).join(', ') + ']' : '') +
        ', camera ' + camera.name + ' at ' + n(camera.position.x) + ',' + n(camera.position.y) + ',' + n(camera.position.z) +
        ' rot ' + n(camera.rotation.x) + ',' + n(camera.rotation.y) + ',' + n(camera.rotation.z) +
        ' fov ' + n(camera.fov) + ' z ' + n(camera.minZ) + '..' + n(camera.maxZ) +
        ' yaw ' + n(camYaw) + ' pitch ' + n(camPitch) + ' lights ' + scene.lights.length;
      window.__hexDiag && window.__hexDiag(report);
      // The camera is sane and the room still draws nothing, which on a machine
      // that chokes on the shader is a material that never compiled. Give every
      // material a lighter light budget and rebuild its effect once.
      try {
        scene.materials.forEach(m => {
          if (m.maxSimultaneousLights) m.maxSimultaneousLights = Math.min(m.maxSimultaneousLights, 6);
          m.markAsDirty(BABYLON.Material.AllDirtyFlag);
        });
      } catch (e) {}
      setTimeout(() => {
        if (scene !== watchScene || scene.isDisposed) return;
        const after = scene.getActiveMeshes ? scene.getActiveMeshes().length : -1;
        window.__hexDiag && window.__hexDiag(after > 0
          ? 'REPAIRED ' + watchRoom + ': drawing ' + after + ' meshes after a lighter light budget'
          : 'STILL NOTHING in ' + watchRoom + ' after the light budget was lowered');
      }, 2500);
    }, 4000);

    // What the GPU actually put on the canvas, read back out of the frame itself.
    // A room can be built, active and "drawing" while the picture in front of the
    // player is one flat colour, and nothing above can see that. Nine samples
    // across the frame settle it. A real room, however dark, is never flat.
    const probeFrame = (attempt, pendingCap, pendingUnlit) => {
      if (scene !== watchScene || !engine || scene.isDisposed) return;
      let obs = null;
      obs = scene.onAfterRenderObservable.add(() => {
        if (obs) scene.onAfterRenderObservable.remove(obs);
        let line = null, blank = false;
        try {
          const gl = engine._gl;
          const w = engine.getRenderWidth(), h = engine.getRenderHeight();
          const cw = canvas.clientWidth, chh = canvas.clientHeight;
          if (!w || !h) {
            blank = true;
            line = 'CANVAS IS ' + w + 'x' + h + ' (css ' + cw + 'x' + chh + ') in ' + watchRoom;
          } else {
            const buf = new Uint8Array(4);
            const pts = [[0.5,0.5],[0.22,0.22],[0.78,0.22],[0.22,0.78],[0.78,0.78],[0.5,0.22],[0.5,0.78],[0.22,0.5],[0.78,0.5]];
            let mn = 255, mx = 0, sum = 0;
            for (const pt of pts) {
              gl.readPixels(Math.floor(pt[0]*w), Math.floor((1-pt[1])*h), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, buf);
              const l = (buf[0]+buf[1]+buf[2])/3;
              if (l < mn) mn = l;
              if (l > mx) mx = l;
              sum += l;
            }
            const mean = sum/pts.length;
            blank = (mx - mn) < 3 && mx < 45;
            if (!blank) {
              // The last repair worked. Keep it, so the fix survives the next
              // room transition and the next reload instead of being rediscovered
              // every time she walks into this room.
              if (pendingCap) {
                lightCapFix = pendingCap;
                try { localStorage.setItem('hexLightCap', String(pendingCap)); } catch (e) {}
                window.__hexDiag && window.__hexDiag('REPAIRED ' + watchRoom + ': drawing again with a light cap of ' + pendingCap);
              } else if (pendingUnlit) {
                rememberUnlitRoom(watchRoom);
                window.__hexDiag && window.__hexDiag('REPAIRED ' + watchRoom + ': this GPU will not compile the lit shader, so surfaces now paint themselves unlit');
              }
              return;
            }
            // A mesh can be "active" and still never reach the screen: Babylon
            // counts it in the active list, then skips it at draw time if its
            // material never compiled. That is the difference between a room
            // that draws nothing and a room that draws nothing it can show.
            const act = scene.getActiveMeshes ? scene.getActiveMeshes().data : [];
            let ready = 0;
            const cold = [];
            for (let i = 0; i < act.length; i++) {
              const m = act[i];
              if (!m) continue;
              const mm = m.material;
              if (!mm || !mm.getEffect) { ready++; continue; }
              if (mm.isReady(m)) ready++;
              else if (cold.length < 4) cold.push(m.name + ':' + mm.name);
            }
            line = 'FRAME IS FLAT ' + watchRoom + ' ' + w + 'x' + h +
              ' css ' + cw + 'x' + chh + ' dpr ' + (window.devicePixelRatio || 1) +
              ' scaling ' + engine.getHardwareScalingLevel().toFixed(2) +
              ' lum min ' + mn.toFixed(0) + ' max ' + mx.toFixed(0) +
              ' active ' + act.length + ' ready ' + ready +
              ' lights ' + scene.lights.length +
              ' try ' + attempt +
              (function(){
                try {
                  const g = engine._gl;
                  const dbg = g.getExtension('WEBGL_debug_renderer_info');
                  const r = dbg ? g.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER);
                  return ' gpu ' + String(r).slice(0, 44) + ' fvec ' + g.getParameter(g.MAX_FRAGMENT_UNIFORM_VECTORS);
                } catch (e) { return ''; }
              })() +
              (cold.length ? ' cold ' + cold.join(' ') : '');
          }
        } catch (e) { line = 'CANVAS PROBE FAILED: ' + e.message; }
        window.__hexDiag && window.__hexDiag(line);
        // Repair, one cause at a time, and say which one worked. The render
        // surface first (a window too large to allocate draws nothing with no
        // error), then the shader, because eleven lights is the heaviest room in
        // the house and a GPU that cannot fit them compiles nothing at all.
        if (attempt < 5) {
          let cap = 0;
          try {
            if (attempt === 0) { engine.setHardwareScalingLevel(1); engine.resize(true); }
            else if (attempt === 1) { engine.setHardwareScalingLevel(2); engine.resize(true); }
            else if (attempt === 2 || attempt === 3) {
              cap = attempt === 2 ? 8 : 4;
              scene.materials.forEach(m => {
                if (m.maxSimultaneousLights) m.maxSimultaneousLights = Math.min(m.maxSimultaneousLights, cap);
                m.markAsDirty(BABYLON.Material.AllDirtyFlag);
              });
            } else {
              // Last resort, and the one that names the fault either way: drop the
              // lighting model entirely and paint every surface from its own
              // texture. If the room appears now, the lit shader is what this GPU
              // will not compile. If it still does not, nothing is being drawn at
              // all and it is not the shader.
              applyUnlitFallback(scene);
            }
          } catch (e) {}
          setTimeout(() => probeFrame(attempt + 1, cap, attempt === 4), 1600);
        }
      });
    };
    if (!alreadyUnlit) setTimeout(() => probeFrame(0, 0), 3000);
  } catch(e) {
    console.error('Room build failed:', roomId, e);
    isTransitioning = false;
    canvas.style.opacity = '1';
    const el = document.createElement('div');
    el.style.cssText = 'position:fixed;top:60px;left:10px;right:10px;background:#300;color:#faa;padding:12px;font-family:monospace;font-size:12px;z-index:9999;white-space:pre-wrap;max-height:70vh;overflow:auto;border:1px solid #f66';
    el.textContent = 'ROOM BUILD ERROR (' + roomId + '):\n' + e.message + '\n\n' + (e.stack||'');
    document.body.appendChild(el);
  }
}

// ─── RAYPICK ─────────────────────────────────────────────────────────────────
function tryPick(cx,cy){
  if(state.activeModal) return;
  if(!scene) return;
  // Pick the nearest visible surface, not a hidden hotspot behind a wall.
  const pick=scene.pick(cx,cy,m=>m.isPickable && m.isVisible && m.isEnabled());
  if(pick.hit&&pick.pickedMesh){
    const key=interactables.get(pick.pickedMesh.name);
    if(!key) return;
    handleInteract(key);
  }
}

// ─── INTERACTION LOGIC (playable loop) ───────────────────────────────────────
function handleInteract(key){
  // The covered mirror in the bathroom runs a sequence, not a description.
  if (key === 'haunted_mirror' && typeof uncoverHauntedMirror === 'function'){
    uncoverHauntedMirror();
    return;
  }
  // A tarot card is not read as an object. It deals a hand.
  if (typeof key === 'string' && key.indexOf('tarot_') === 0 && typeof openTarotReading === 'function'){
    openTarotReading(key);
    return;
  }
  // The pantry basement door is locked until the iron key is used.
  if(key==='door_basement' && state.currentRoom==='pantry' && !state.basementUnlocked){
    if(state.inventory.includes('key')){
      state.basementUnlocked=true;
      showToast('🗝️ The iron key turns. The lock gives way.');
      const db=DOORS[key]; if(db){db.open=true; swingDoor(db);}   // it creaks open, then you descend
      setTimeout(()=>{ if(state.currentRoom==='pantry' && !state.activeModal) transitionToRoom('basement'); },700);
    } else {
      openModal('locked_door');
    }
    return;
  }
  // The whispering shelf swings open for whoever carries the spellbook.
  if(key==='secretshelf' && state.currentRoom==='library' && !state.passageOpen){
    if(state.inventory.includes('spellbook') && typeof openPassage==='function'){
      openPassage();
    } else {
      openModal('secretshelf');
    }
    return;
  }
  // The revealed passage leads down.
  if(key==='passage_hole'){
    state.basementUnlocked=true;
    transitionToRoom('basement');
    return;
  }
  // The back way into the basement. Locked, and it grinds on its hinges. The
  // iron key opens it, which makes it the second way down she asked for.
  if(key==='cellar_door'){
    if(window.SFX && SFX.gate) SFX.gate();
    if(state.basementUnlocked){ transitionToRoom('basement'); return; }
    if(state.inventory.includes('key')){
      state.basementUnlocked = true;
      showToast('🗝️ The iron key grinds round. The door swings in on the dark.');
      setTimeout(()=>{ if(!state.activeModal) transitionToRoom('basement'); }, 900);
    } else {
      showToast('🔒 Locked. The door shifts on its hinges, but the bolt holds.');
    }
    return;
  }
  // The clock that stopped at 3:17, and the bird that cannot fly. Both answer
  // with sound before the card: the mechanism tries to start, then three
  // strikes, then it gives out; the bird is a dry rustle on the boards.
  if(key==='clock'){
    if(window.SFX&&SFX.clockStopped) SFX.clockStopped();
    if(window._ckTwitch) window._ckTwitch();
    openModal(key);
    return;
  }
  if(key==='brokenbird'){
    if(window.SFX&&SFX.rattle) SFX.rattle();
    openModal(key);
    return;
  }
  // The iron gate into the yard has to be opened before you can pass.
  if(key==='gate_iron'){
    if(typeof openIronGate === 'function') openIronGate();
    return;
  }
  // A light switch: click it and the dark room comes to life.
  if(key.startsWith('lightswitch_')){
    const rm = key.slice(12);
    state.lightsOn[rm] = !state.lightsOn[rm];
    if(typeof applyRoomLight === 'function') applyRoomLight(rm, state.lightsOn[rm]);
    if(window.SFX) SFX.click();
    showToast(state.lightsOn[rm] ? '💡 The light hums on.' : 'The bulb clicks off.');
    return;
  }
  // A chest lid lifts when you click it; what is inside is a separate click.
  if(LIDS[key]){
    const L=LIDS[key]; L.open=!L.open; swingLid(L);
    return;
  }
  if(key.startsWith('door_')){
    const target=key.slice(5);
    if(target==='attic' && !atticUnlocked()){
      if(window.SFX && SFX.click) SFX.click();
      showToast('🔒 The attic door will not move.');
      return;
    }
    const d=DOORS[key];
    const spawn = EXIT_SPAWN[(state.currentRoom||'')+':'+key];
    if(d && !d.open){ d.open=true; swingDoor(d, target, spawn); }
    else transitionToRoom(target, spawn);
  } else {
    openModal(key);
  }
}

// ─── MODAL ───────────────────────────────────────────────────────────────────
function openModal(key){
  if(state.inventory.includes(key)) return;
  const item=ITEMS[key]; if(!item) return;
  state.activeModal=key;
  $('modal-icon').textContent=item.icon; $('modal-name').textContent=item.name; $('modal-desc').textContent=item.desc;
  $('modal-collect').style.display=item.collectible?'':'none';
  $('examine-modal').classList.remove('hidden');
}
function closeModal(){ $('examine-modal').classList.add('hidden'); state.activeModal=null; }
// Re-reading an item already carried — no collect button, same voice.
function openInspect(key){
  if(state.activeModal) return;
  const item=ITEMS[key]; if(!item) return;
  state.activeModal=key;
  $('modal-icon').textContent=item.icon; $('modal-name').textContent=item.name; $('modal-desc').textContent=item.desc;
  $('modal-collect').style.display='none';
  $('examine-modal').classList.remove('hidden');
}

$('modal-backdrop').addEventListener('click',closeModal);
$('modal-close').addEventListener('click',closeModal);
$('modal-collect').addEventListener('click',()=>{
  const key=state.activeModal; if(!key) return;
  const item=ITEMS[key]; if(!item||!item.collectible) return;
  state.inventory.push(key);
  [...interactables.entries()].filter(([,v])=>v===key).forEach(([n])=>{ const m=scene.getMeshByName(n); if(m) m.setEnabled(false); });
  closeModal(); updateInv();
  showToast(item.icon+' '+item.name+' taken');
});

function updateInv(){
  $('inv-slots').innerHTML='';
  state.inventory.forEach(key=>{
    const item=ITEMS[key];
    const slot=document.createElement('div'); slot.className='inv-slot';
    slot.textContent=item.icon; slot.title=item.name;
    slot.style.cursor='pointer';
    slot.addEventListener('click',()=>openInspect(key));
    $('inv-slots').appendChild(slot);
  });
  const total=Object.values(ITEMS).filter(i=>i.collectible).length;
  $('item-count').textContent=state.inventory.length+' / '+total+' items';
}

function showToast(msg){
  const ex=document.getElementById('toast'); if(ex) ex.remove();
  const t=document.createElement('div'); t.id='toast'; t.textContent=msg;
  document.body.appendChild(t); setTimeout(()=>t.remove(),2500);
}

// ─── INIT ENGINE ─────────────────────────────────────────────────────────────
function initEngine(){
  const canvas = $('game-canvas');
  canvas.width  = canvas.offsetWidth  || window.innerWidth;
  canvas.height = canvas.offsetHeight || window.innerHeight;
  engine = new BABYLON.Engine(canvas, true, {
    antialias: true,
    adaptToDeviceRatio: true,
    preserveDrawingBuffer: false,
    stencil: true,
    disableWebGL2Support: false,
  });
  engine.resize();

  // Mouse look — only drag the game canvas, never the UI or modal
  canvas.addEventListener('pointerdown',e=>{ if(e.pointerType!=='mouse'||state.activeModal)return; isDragging=true; dragStartX=e.clientX; dragStartY=e.clientY; lastClientX=e.clientX; lastClientY=e.clientY; },{passive:true});
  window.addEventListener('pointermove',e=>{ if(e.pointerType!=='mouse'||!isDragging||state.activeModal)return; camYaw-=(e.clientX-lastClientX)*SENS; camPitch=Math.max(PMIN,Math.min(PMAX,camPitch-(e.clientY-lastClientY)*SENS)); lastClientX=e.clientX; lastClientY=e.clientY; applyRot(); },{passive:true});
  window.addEventListener('pointerup',e=>{ if(e.pointerType!=='mouse'||!isDragging)return; const m=Math.abs(e.clientX-dragStartX)+Math.abs(e.clientY-dragStartY); isDragging=false; if(m<TAP) tryPick(e.clientX,e.clientY); },{passive:true});

  // Touch look
  $('game-canvas').addEventListener('touchstart',e=>{ if(state.activeModal||tid!==null)return; const t=e.changedTouches[0]; tid=t.identifier; isDragging=true; dragStartX=t.clientX; dragStartY=t.clientY; lastClientX=t.clientX; lastClientY=t.clientY; },{passive:true});
  $('game-canvas').addEventListener('touchmove',e=>{ if(!isDragging||state.activeModal)return; const t=[...e.changedTouches].find(tt=>tt.identifier===tid); if(!t)return; camYaw-=(t.clientX-lastClientX)*SENS; camPitch=Math.max(PMIN,Math.min(PMAX,camPitch-(t.clientY-lastClientY)*SENS)); lastClientX=t.clientX; lastClientY=t.clientY; applyRot(); },{passive:true});
  $('game-canvas').addEventListener('touchend',e=>{ const t=[...e.changedTouches].find(tt=>tt.identifier===tid); if(!t)return; const m=Math.abs(t.clientX-dragStartX)+Math.abs(t.clientY-dragStartY); isDragging=false; tid=null; if(m<TAP) tryPick(t.clientX,t.clientY); },{passive:true});

  // Pinch zoom
  const FOV_DEFAULT = 1.1, FOV_MIN = 0.45, FOV_MAX = 1.5;
  let pinchStartDist = null, pinchStartFov = FOV_DEFAULT;
  function getTouchDist(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx*dx + dy*dy);
  }
  $('game-canvas').addEventListener('touchstart', e => {
    if (e.touches.length === 2) { pinchStartDist = getTouchDist(e.touches); pinchStartFov = camera.fov; isDragging = false; tid = null; }
  }, { passive: true });
  $('game-canvas').addEventListener('touchmove', e => {
    if (e.touches.length === 2 && pinchStartDist !== null) {
      const dist = getTouchDist(e.touches);
      // two fingers landing on the same pixel give 0/0, which is NaN, and a NaN
      // fov makes the projection matrix NaN so the whole room stops drawing
      if (!(dist > 0) || !(pinchStartDist > 0)) return;
      const nextFov = pinchStartFov * (pinchStartDist / dist);
      if (isFinite(nextFov)) camera.fov = Math.max(FOV_MIN, Math.min(FOV_MAX, nextFov));
    }
  }, { passive: true });
  $('game-canvas').addEventListener('touchend', e => { if (e.touches.length < 2) pinchStartDist = null; }, { passive: true });

  // Keyboard
  window.addEventListener('keydown',e=>{ if(e.key==='Escape') closeModal(); if(e.key==='r'||e.key==='R') recentreView(); },{passive:true});

  $('btn-recentre').addEventListener('click', recentreView);

  // Render loop
  engine.runRenderLoop(()=>{
    // A transition disposes the old scene and builds the new one before its camera
    // exists. Rendering in that gap throws inside Babylon (bindEyePosition reads
    // activeCamera.globalPosition) and put an error bar on screen every time the
    // player changed rooms. Render only a scene that is alive and has a camera.
    if(!scene || scene.isDisposed || !scene.activeCamera) return;
    if(isTransitioning) return;
    scene.render();
  });
  window.addEventListener('resize',()=>engine.resize(),{passive:true});

  // Load first room
  updateInv();
  transitionToRoom('woods');
}


