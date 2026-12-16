// ─── HOUSE ELEMENTS ─────────────────────────────────────────────────────────
// Ambient, animated and interactive dressing for all eight rooms.
// Builders are called from the room files with world positions; every builder
// is self-contained: meshes, materials, registration, and its own animation.

// New examineables — same voice as the rest of the house.
Object.assign(ITEMS,{
  ivy:        { name:'Ivy',              icon:'\u{1F33F}', collectible:false, desc:'It comes in under the skirting and up the tiles and it is not dying. Nothing else in this house grows. Behind it the grout has gone soft, and the wall there is colder than the rest of the wall.' },
  washjug:    { name:'Tin Jug and Pan',   icon:'\u{1FAD7}', collectible:false, desc:'Tin, both of them, and dented. The pan holds an inch of water with a skin on it and the jug is empty. Someone washed here in cold water and did not empty the pan after.' },
  basin_mirror:{ name:'Basin Mirror',       icon:'\u{1FAA9}', collectible:false, desc:'Foxed at the edges, the silver gone in a bloom across the middle. There is a fingerprint low on the glass, at the height of a hand pressed flat, and the glass around it has not fogged.' },
  armour:     { name:'Suit of Armour',     icon:'\u{1F6E1}\u{FE0F}', collectible:false, desc:'Empty, and polished. The visor is down, the gauntlets are laced shut, and there is no dust on any of it. Someone came up here wearing this and did not need it again. She dusts it anyway.' },
  keyboard:   { name:'Key Board',          icon:'\u{1F5DD}\u{FE0F}', collectible:false, desc:'Twelve hooks, nine keys, and three hooks with nothing on them. The labels are in her hand and they are all rooms you have already been in. The empty hooks are labelled too.' },
  linenpress: { name:'Linen Press',        icon:'\u{1F9FA}', collectible:false, desc:'Sheets, folded and folded again until the creases went soft. The bottom shelf holds small clothes, and the stack has not been added to. Lavender between the layers, dead a long time.' },
  landing_frames:{ name:'Four Frames',     icon:'\u{1F5BC}\u{FE0F}', collectible:false, desc:'The same four people in every frame, and older in each. The smallest one stops changing in the third frame and is still a child in the fourth.' },

  witchhat:   { name:"Witch's Hat",       icon:'🎩', collectible:false, desc:'Slouched, patched, still warm. It hangs at exactly the height of a standing woman. You check the hook. The hook is lower than the hat.' },
  potions:    { name:'Green Potions',      icon:'🧪', collectible:false, desc:'Three flasks, thick as syrup, lit from inside. The labels are centuries of the same word in three different dead languages. The colour is not a colour you should drink.' },
  greatcauldron:{ name:"Helga's Great Cauldron", icon:'🫕', collectible:false, desc:'Big enough to bathe in. She does not bathe in it. The brew has been simmering longer than anyone can remember and, by the smell of it, it still needs three more days.' },
  bs_portrait:{ name:"The Man in the Cellar", icon:'🖼️', collectible:false, desc:'A man of sixty or so, painted in oils and hung in the cellar where no visitor would ever see him. The varnish has gone brown and the glass has never been cleaned. The plate on the frame reads ALDRIC, worn nearly smooth, and ALDRIC is the first name cut into the wall opposite. Whoever he was to her, she keeps him where she works.' },
  hungcauldron:{ name:"The Hanging Cauldron", icon:'🫕', collectible:false, desc:'Suspended from the beams on three black chains, off the floor and never once set down. Smaller than the stories say. The brew has been simmering longer than anyone can remember and, by the smell of it, it still needs three more days.' },
  grimoire:   { name:"Helga's Grimoire",      icon:'📖', collectible:false, desc:'Open on a page of measurements. Not the cooking kind. One line is underlined twice in a steady, patient hand: never on the first frost.' },
  specimens:  { name:'Specimen Jars',         icon:'🫙', collectible:false, desc:'Preserved in brine and patience, each labelled in the same small neat hand. None of the labels are names you would use. One label bears tomorrow\'s date.' },
  bsworkbench:{ name:'Preparation Table',    icon:'⚗️', collectible:false, desc:'Mortar still faintly warm. The pouch is labelled with a knot code you almost recognise. Whatever gets ground here gets ground at night.' },
  sigils:     { name:'Chalk Sigils',      icon:'🌀', collectible:false, desc:'A circle, half-scrubbed away, as if someone started removing it and lost their nerve. Inside it the floor is clean. The chalk dust outside it is not.' },
  saltline:   { name:'Salt Line',          icon:'🧂', collectible:false, desc:'A thick white line across the threshold. Nothing has crossed it. The salt is fresh. Whatever it keeps out has not tested it recently.' },
  gramophone: { name:'The Gramophone',     icon:'📻', collectible:false, desc:'The horn is warm. The crank turns one way only. There is no record on it, and nothing is playing, and yet the room is quieter when you are next to it.' },
  rockingchair:{ name:'The Rocking Chair', icon:'🪑', collectible:false, desc:'It rocks when the house is empty. You have never seen it start. You have never seen it stop. The seat is not dusty.' },
  looseboard: { name:'Loose Floorboard',   icon:'🪵', collectible:false, desc:'Under the board: a folded note. A child has drawn the house in careful pencil. Every window is a little square of yellow. One window has been crossed out so hard the paper tore.' },
  dollhouse:  { name:'The Dollhouse',     icon:'🏠', collectible:false, desc:'Tall as a wardrobe and both doors stand open, the way they were left. A perfect miniature of the house, down to the stairs. In the tiny library, a shelf is built at the wrong angle on purpose. You count the windows against the real thing. It has one more than it should.' },
  workbench:{ name:'Kitchen Workbench',  icon:'\ud83e\uded0', collectible:false, desc:'Flour worked into the grain of the wood, and older stains beneath it. Whoever kneads here rolls their sleeves down, not up. The rolling pin is worn thin in the middle, as if it is used for something narrower than dough.' },
  stonesink:{ name:'Stone Wash-Trough',  icon:'\ud83e\udeb3', collectible:false, desc:'A stone trough scrubbed pale grey. The jug beside it is full, though the well has been dry for a hundred years. The trough drains somewhere, and the pipe it drains into connects to nothing you could find on any plan of this house.' },
  preptable:{ name:"Butcher's Table", icon:'\u{1F52A}', collectible:false, desc:'Everything on this table is laid out in the order it gets used: block, knives, mortar, bowl. The block is scored deeper at one end than the other, and the cleavers stand where a hand would reach without looking. Whoever works here stands in the same place every time.' },
  clock:{ name:"The Longcase Clock", icon:'\u{1F570}', collectible:false, desc:'Walnut, eight feet of it, a painted dial with Roman hours. It stopped at seventeen minutes past three and has kept that minute ever since. Not run down: the weights are still hanging where they were left and the pendulum is dead still, so whatever happened at 3:17 happened to the clock as well as to her. Helga wound it every Sunday for two hundred years.' },
  entranceChest:{ name:"The Chest", icon:'\u{1F9B4}', collectible:false, desc:'A thread of milk teeth, one from every child she pulled through a fever. A jar of fingernails, clipped and kept, never opened. A wax woman with three pins still standing in her. A crow\'s skull, the beak open. A plait of hair as thick as a rope. And a hand, dried to leather, the fingers curled round nothing at all. She would tell you every one of them was given to her. Not one was given back.' },
  helgaChest:{ name:"Helga's Chest", icon:'\u{1F9F0}', collectible:false, desc:'Folded linen, refolded so often the creases have gone soft. A child\'s shoe, the left one, kept without the right. A tin of buttons. A carved figure worn smooth at the face. Letters tied with black thread, addressed in her own hand to people who are not here to read them. All of it dry, all of it kept.' },
  kettle:{ name:'Copper Kettle',  icon:'\u2668', collectible:false, desc:'It has hung at the arch since before the range went cold. It is warm. Nothing below it is lit, and nothing in this kitchen boils, and it is warm.' },
  bathtub:{ name:'Clawfoot Bathtub',  icon:'\ud83e\udee1', collectible:false, desc:'Cast iron under chipped enamel, four brass claws curled on the tiles. The water has been sitting a very long time. It does not ripple when you breathe on it, and the room is cold enough to see why nobody ever emptied it.' },
  hightank:{ name:'High-Tank Toilet',  icon:'\ud83e\udea0', collectible:false, desc:'A cracked mahogany seat and a cistern mounted high on the wall, the way they built them when the house was young. The pull chain ends in a brass ring, patient. Something in the pipes suggests the water goes somewhere it should not.' },
  washbasin:{ name:'Washstand Basin',  icon:'\ud83d\udeb0', collectible:false, desc:'A pedestal basin with a soap dish fused to the rim by old wax. The tap is stiff and gives one dark drop, like the house deciding against you.' },
  crackedmirror:{ name:'Cracked Mirror',  icon:'🪞', collectible:false, desc:'One long crack corner to corner, old and silvered. Your reflection is late here too — later than the entrance hall mirror — and it finishes whatever you were doing after you stop.' },
  dripbucket: { name:'The Leaking Bucket',icon:'🪣', collectible:false, desc:'Placed under a drip that never misses. The bucket is emptied every morning. She still calls it the new bucket.' },
  deadflowers:{ name:'Dead Flowers',      icon:'🥀', collectible:false, desc:'Cut and arranged with care, then left to die in the vase. Whoever cut them was good at it. Whoever left them had somewhere to be.' },
  sheeted:    { name:'Sheeted Furniture', icon:'🛋️', collectible:false, desc:'Under the sheet: an armchair, or something the shape of one. The sheet was changed recently. It is not dust that made her cover it.' },
  rat:        { name:'A Rat',             icon:'🐀', collectible:false, desc:'It stops when it sees you. It has seen the house for longer than the house has seen you. Then it decides you are furniture, and moves on.' },
  herbs:      { name:'Hanging Herbs',     icon:'🌿', collectible:false, desc:'Tied in bundles from the beams. Rosemary, sage, something without a common name. They turn slowly. There is no draught.' },
  underworld: { name:'The Map of the Underworld', icon:'\ud83d\uddfa', collectible:false, desc:'One sheet of paper the size of a door, pinned flat to the plaster. Nine circles drawn one inside the other, each ring narrower than the last, and a lake of ice at the middle with something small and winged standing in it. Four rivers run out of that middle: Acheron, Styx, Phlegethon, Cocytus. The hand is the same as the clock dial, and it is signed H. HEX in the corner, after the older charts. One route has been gone over a second time in fresher ink. It stops at the sixth circle.' },
  brokenbird: { name:'The Broken Bird',   icon:'\ud83d\udc26', collectible:false, desc:'A starling, and it should have died. One wing bends where there is no joint. It drags itself round the boards in a slow circle and gets no further than it was, and it has been doing that since long before the dust settled. It stops when you come close. It starts again when you turn away, and it is always facing you when it starts. Its eye is bright and dry, and it never blinks.' },
});

// ── animation registry (re-attached per scene; scene is rebuilt per room) ──
const _AN={list:[],scene:null,obs:null};
function elAnim(node,fn){
  if(_AN.scene!==scene){
    _AN.scene=scene; _AN.list.length=0;
    _AN.obs=scene.onBeforeRenderObservable.add(()=>{
      const dt=Math.min(scene.getEngine().getDeltaTime()/1000,0.1), t=performance.now()/1000;
      for(let i=_AN.list.length-1;i>=0;i--){ const e=_AN.list[i];
        if(e.node.isDisposed()){ _AN.list.splice(i,1); continue; }
        e.fn(dt,t); }
    });
  }
  _AN.list.push({node,fn});
}
let _dot=null,_dotScene=null;
function dotTex(){
  if(_dotScene!==scene){
    _dotScene=scene; const dt=new BABYLON.DynamicTexture('el_dot',{width:32,height:32},scene,false);
    const c=dt.getContext(); const g=c.createRadialGradient(16,16,1,16,16,15);
    g.addColorStop(0,'rgba(255,250,240,1)'); g.addColorStop(1,'rgba(255,250,240,0)');
    c.fillStyle=g; c.fillRect(0,0,32,32); dt.update(); dt.hasAlpha=true; _dot=dt;
  }
  return _dot;
}
function _m(name,r,g,b,em){ const m=mat(name); m.diffuseColor=new BABYLON.Color3(r,g,b); if(em)m.emissiveColor=new BABYLON.Color3(em[0],em[1],em[2]); return m; }

// ── 1. cobwebs — uneven line-work, corners and over doorframes ─────────────
// Not a fan. A fan has evenly spaced spokes and rings that follow the arc, which
// is exactly what this used to be. A cobweb is the opposite: spokes at whatever
// angle the spider found, each a different length, cross threads sagging towards
// the hub instead of running parallel to it, gaps where a thread has gone, and
// loose ends hanging off the edge.
function makeWeb(name,x,y,z,rotY,r=0.9){
  let st = 2166136261;
  for (let i=0;i<name.length;i++){ st ^= name.charCodeAt(i); st = Math.imul(st, 16777619) >>> 0; }
  const rnd = () => { st = (Math.imul(st, 1664525) + 1013904223) >>> 0; return st/4294967296; };

  const lines = [];
  const nRad = 9 + Math.floor(rnd()*5);
  const span = Math.PI/2 * (0.86 + rnd()*0.34);

  // spokes at uneven angles, uneven lengths
  const angs = [], lens = [];
  for (let i=0;i<nRad;i++){
    const base = span * (i/(nRad-1));
    angs.push(base + (rnd()-0.5)*span*0.14);
    lens.push(r*(0.55 + rnd()*0.50));
  }
  const order = angs.map((a,i)=>i).sort((p,q)=>angs[p]-angs[q]);
  const A = order.map(i=>angs[i]), L = order.map(i=>lens[i]);

  const hubx = (rnd()-0.5)*0.05, huby = (rnd()-0.5)*0.05;

  // each spoke bows a little rather than running dead straight from the hub
  A.forEach((ang, i) => {
    const rl = L[i], bow = (rnd()-0.5)*0.16, pts = [];
    for (let k=0;k<=5;k++){
      const t = k/5, aa = ang + bow*t*t, rr = rl*t;
      pts.push(new BABYLON.Vector3(hubx + Math.cos(aa)*rr, huby + Math.sin(aa)*rr, (rnd()-0.5)*0.012*t));
    }
    lines.push(pts);
  });

  // cross threads between neighbouring spokes: sagging, unevenly spaced, some gone
  for (let i=0;i<A.length-1;i++){
    const a0 = A[i], a1 = A[i+1], r0 = L[i], r1 = L[i+1];
    if (a1 - a0 > span*0.30) continue;              // a wide gap: nothing strung across it
    const rings = 3 + Math.floor(rnd()*4);
    for (let j=1;j<=rings;j++){
      if (rnd() < 0.16) continue;                   // thread broken or never made
      const t = (j/(rings+1)) * (0.72 + rnd()*0.42);
      if (t > 0.98) continue;
      const sag = 0.05 + rnd()*0.11;
      const pts = [];
      for (let k=0;k<=5;k++){
        const u = k/5;
        const aa = a0 + (a1-a0)*u;
        const rr = (r0 + (r1-r0)*u) * t * (1 - sag*Math.sin(Math.PI*u));
        pts.push(new BABYLON.Vector3(Math.cos(aa)*rr, Math.sin(aa)*rr, (rnd()-0.5)*0.008));
      }
      lines.push(pts);
    }
  }

  // loose ends: a few threads that broke and hang down off the web
  const strays = 2 + Math.floor(rnd()*3);
  for (let i=0;i<strays;i++){
    const ang = A[Math.floor(rnd()*A.length)] + (rnd()-0.5)*0.25;
    const rr = r*0.55 + rnd()*r*0.4;
    const sx = Math.cos(ang)*rr, sy = Math.sin(ang)*rr;
    const drop = 0.06 + rnd()*0.16, drift = (rnd()-0.5)*0.06;
    const pts = [new BABYLON.Vector3(sx, sy, 0)];
    for (let k=1;k<=3;k++){
      const u = k/3;
      pts.push(new BABYLON.Vector3(sx + drift*u*u, sy - drop*u*u, (rnd()-0.5)*0.02*u));
    }
    lines.push(pts);
  }

  const web = BABYLON.MeshBuilder.CreateLineSystem(name,{lines},scene);
  web.color = new BABYLON.Color3(0.64, 0.62, 0.57);
  web.alpha = 0.72;
  web.position.set(x,y,z); web.rotation.y = rotY; web.isPickable = false;
  return web;
}

// More cobwebs, scattered rather than hand-placed. Every room already has a few
// put in by hand; this adds them to the upper corners and along the wall-to-
// ceiling junction, where a web would actually gather. The ceiling height is
// probed rather than assumed, because the attic is under a pitched roof.
function webScatter(cfg){
  if (!cfg || cfg.webs === false) return;
  const want = cfg.webs || 0;
  if (want <= 0) return;
  syncWorld();
  const x0 = cfg.x0, x1 = cfg.x1, z0 = cfg.z0, z1 = cfg.z1;
  const cx = (x0+x1)/2, cz = (z0+z1)/2;

  let top = 4.2;
  const up = new BABYLON.Ray(new BABYLON.Vector3(cx, 1.6, cz), new BABYLON.Vector3(0,1,0), 14);
  const hit = scene.pickWithRay(up, m => m.isPickable !== false && /ceil|roof|beam/i.test(m.name));
  if (hit && hit.pickedPoint) top = hit.pickedPoint.y;

  const spots = [];
  const corners = [
    [x0+0.06, z0+0.06, -Math.PI/4],
    [x1-0.06, z0+0.06, -Math.PI*0.75],
    [x1-0.06, z1-0.06,  Math.PI*0.75],
    [x0+0.06, z1-0.06,  Math.PI/4]
  ];
  corners.forEach(c => {
    spots.push([c[0], top-0.28, c[1], c[2], 0.85]);
    spots.push([c[0], top-0.95, c[1], c[2], 0.55]);
  });

  const walls = [
    [x0+1.2, z1-0.05, 0], [x1-1.2, z1-0.05, 0],
    [x0+1.2, z0+0.05, 0], [x1-1.2, z0+0.05, 0],
    [x1-0.05, z0+1.2, Math.PI/2], [x1-0.05, z1-1.2, Math.PI/2],
    [x0+0.05, z0+1.2, Math.PI/2], [x0+0.05, z1-1.2, Math.PI/2],
    [(x0+cx)/2, z1-0.05, 0], [(cx+x1)/2, z0+0.05, 0],
    [x1-0.05, (z0+cz)/2, Math.PI/2], [x0+0.05, (cz+z1)/2, Math.PI/2]
  ];
  walls.forEach(w => spots.push([w[0], top-0.34, w[1], w[2], 0.62 + Math.abs((w[0]*7+w[1]*3)) % 0.22]));

  let n = 0;
  for (let i=0;i<spots.length && n<want;i++){
    const s = spots[i];
    const web = makeWeb('cobweb_' + (cfg.room || 'room') + '_' + n, s[0], s[1], s[2], s[3], s[4]);
    if (web) n++;
  }
}

// ── 2. dust motes — slow drift in the window light ──────────────────────────
function makeDust(name,x,y,z){
  const ps=new BABYLON.ParticleSystem(name,40,scene);
  ps.particleTexture=dotTex(); ps.emitter=new BABYLON.Vector3(x,y,z);
  ps.minEmitBox=new BABYLON.Vector3(-1.6,-0.8,-0.8); ps.maxEmitBox=new BABYLON.Vector3(1.6,0.8,0.8);
  ps.color1=new BABYLON.Color4(1,0.97,0.88,0.10); ps.color2=new BABYLON.Color4(0.9,0.9,1,0.07);
  ps.colorDead=new BABYLON.Color4(0,0,0,0);
  ps.minSize=0.015; ps.maxSize=0.05; ps.minLifeTime=4; ps.maxLifeTime=8;
  ps.emitRate=7; ps.blendMode=BABYLON.ParticleSystem.BLENDMODE_STANDARD;
  ps.direction1=new BABYLON.Vector3(-0.02,-0.01,0); ps.direction2=new BABYLON.Vector3(0.02,0.01,0);
  ps.gravity=new BABYLON.Vector3(0,-0.004,0); ps.start();
  return ps;
}

// ── 3. wax pools at candle bases ────────────────────────────────────────────
function makeWax(name,x,z,d=0.13){
  const w=BABYLON.MeshBuilder.CreateCylinder(name,{diameter:d,height:0.03,tessellation:10},scene);
  w.position.set(x,0.015,z); w.material=_m(name+'_m',0.42,0.28,0.10,[0.10,0.06,0.02]); w.isPickable=false; return w;
}

// ── 4. witch's hat on a hook ────────────────────────────────────────────────
function makeHat(name,x,y,z,rotY){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(x,y,z); node.rotation.y=rotY;
  const brim=BABYLON.MeshBuilder.CreateCylinder(name+'_brim',{diameter:0.34,height:0.02,tessellation:14},scene);
  brim.parent=node; brim.material=_m(name+'_bm',0.05,0.04,0.055);
  const crown=BABYLON.MeshBuilder.CreateCylinder(name+'_crown',{diameterBottom:0.20,diameterTop:0.10,height:0.34,tessellation:14},scene);
  crown.parent=node; crown.position.set(0.03,0.17,0); crown.rotation.z=-0.18; crown.material=brim.material;
  const band=BABYLON.MeshBuilder.CreateCylinder(name+'_band',{diameter:0.205,height:0.05,tessellation:14},scene);
  band.parent=node; band.position.set(0.015,0.05,0); band.rotation.z=-0.18; band.material=_m(name+'_vmm',0.10,0.02,0.03);
  interactables.set(name+'_brim','witchhat'); interactables.set(name+'_crown','witchhat');
  return node;
}

// ── a wall of hats ──────────────────────────────────────────────────────────
// A run of witch's hats on pegs, hung the way they actually hang: brim level,
// crown up, back of the hat pressed to the plaster. Each is a different size,
// colour and lean, because they were not bought together.
const HAT_COLOURS = [
  [0.045,0.040,0.052], [0.115,0.060,0.150], [0.095,0.095,0.105],
  [0.055,0.110,0.075], [0.150,0.095,0.055], [0.070,0.075,0.130],
  [0.040,0.035,0.045]
];
const HAT_BANDS = [
  [0.120,0.020,0.035], [0.240,0.180,0.070], null,
  [0.180,0.140,0.060], [0.060,0.030,0.030], [0.200,0.170,0.110],
  [0.150,0.120,0.050]
];

function makeHatWall(name, wallX, z0, z1, opts){
  const o = Object.assign({n:7, face:1, y:1.9, seed:5, key:'witchhat'}, opts || {});
  let st = o.seed;
  const rnd = () => { st = (Math.imul(st, 1664525) + 1013904223) >>> 0; return st / 4294967296; };
  const pegM = mat('l_hatPegM');
  pegM.diffuseColor = new BABYLON.Color3(0.20, 0.18, 0.15);
  pegM.specularColor = new BABYLON.Color3(0.35, 0.33, 0.30);

  for (let i = 0; i < o.n; i++){
    const t = o.n === 1 ? 0.5 : i/(o.n-1);
    const z = z0 + (z1-z0)*t + (rnd()-0.5)*0.10;
    const y = o.y + Math.sin(i*1.7 + o.seed)*0.26 + (rnd()-0.5)*0.10;
    const sc = 0.86 + rnd()*0.42;
    const lean = (rnd()-0.5)*0.30;
    const turn = o.face * (Math.PI/2) + (rnd()-0.5)*0.18;

    const col = HAT_COLOURS[i % HAT_COLOURS.length];
    const hatM = mat(name + '_hatM' + i);
    hatM.diffuseColor  = new BABYLON.Color3(col[0]*1.9, col[1]*1.9, col[2]*1.9);
    // A little self-illumination: near-black felt on a near-black wall in a room
    // lit by one lamp is a row of hats nobody can see.
    hatM.emissiveColor = new BABYLON.Color3(col[0]*1.9 + 0.030, col[1]*1.9 + 0.028, col[2]*1.9 + 0.032);
    hatM.specularColor = new BABYLON.Color3(0.03, 0.03, 0.03);

    const px = wallX + o.face*0.10;
    // the peg it hangs on
    const peg = BABYLON.MeshBuilder.CreateCylinder(name+'_peg'+i, {diameter:0.020, height:0.16, tessellation:6}, scene);
    peg.rotation.z = Math.PI/2;
    peg.position.set(wallX + o.face*0.09, y + 0.30*sc, z);
    peg.material = pegM; peg.isPickable = false;

    const bx = wallX + o.face*0.20;

    const brim = BABYLON.MeshBuilder.CreateCylinder(name+'_brim'+i, {diameter:0.36*sc, height:0.022, tessellation:16}, scene);
    brim.position.set(bx, y, z); brim.rotation.y = turn; brim.rotation.z = lean*0.5;
    brim.bakeCurrentTransformIntoVertices();

    const crown = BABYLON.MeshBuilder.CreateCylinder(name+'_crown'+i, {diameterBottom:0.205*sc, diameterTop:0.075*sc, height:0.36*sc, tessellation:14}, scene);
    crown.position.set(bx + lean*0.06, y + 0.18*sc, z);
    crown.rotation.y = turn; crown.rotation.z = lean;
    crown.bakeCurrentTransformIntoVertices();

    const hat = BABYLON.Mesh.MergeMeshes([brim, crown], true, true, undefined, false, false);
    if (!hat) continue;
    hat.name = name + '_hat' + i;
    hat.material = hatM;
    hat.isPickable = true;
    if (o.key) interactables.set(hat.name, o.key);

    const bandCol = HAT_BANDS[i % HAT_BANDS.length];
    if (bandCol){
      const bandM = mat(name + '_bandM' + i);
      bandM.diffuseColor  = new BABYLON.Color3(bandCol[0]*1.4, bandCol[1]*1.4, bandCol[2]*1.4);
      bandM.emissiveColor = new BABYLON.Color3(bandCol[0]*1.2 + 0.02, bandCol[1]*1.2 + 0.02, bandCol[2]*1.2 + 0.02);
      const band = BABYLON.MeshBuilder.CreateCylinder(name+'_band'+i, {diameter:0.212*sc, height:0.055*sc, tessellation:14}, scene);
      band.position.set(bx + lean*0.012, y + 0.045*sc, z);
      band.rotation.y = turn; band.rotation.z = lean;
      band.material = bandM;
      band.isPickable = true;
      if (o.key) interactables.set(band.name, o.key);
    }
  }
}

// ── 5. herb bundles hanging from beams ──────────────────────────────────────
function makeHerbBundles(name,spots){
  spots.forEach((s,i)=>{
    const node=new BABYLON.TransformNode(name+i,scene); node.position.set(s[0],s[1],s[2]); node.rotation.y=i*1.3;
    const strM=_m(name+i+'_sm',0.4,0.36,0.3);
    const str=BABYLON.MeshBuilder.CreateBox(name+i+'_str',{width:0.012,height:0.22,depth:0.012},scene);
    str.parent=node; str.position.y=0.15; str.material=strM;
    const gM=_m(name+i+'_gm',0.16,0.20,0.09,[0.015,0.02,0.008]);
    for(let b=0;b<5;b++){ const bundle=BABYLON.MeshBuilder.CreateBox(name+i+'_b'+b,{width:0.035,height:0.4,depth:0.035},scene);
      bundle.parent=node; bundle.position.set(Math.sin(b*1.9)*0.045,-0.22,Math.cos(b*2.4)*0.045);
      bundle.rotation.z=Math.sin(b)*0.12; bundle.material=gM; }
    const tie=BABYLON.MeshBuilder.CreateBox(name+i+'_tie',{width:0.08,height:0.02,depth:0.08},scene);
    tie.parent=node; tie.position.y=-0.02; tie.material=strM;
    interactables.set(name+i+'_b0','herbs');
    elAnim(node,(dt,t)=>{ node.rotation.y=t*0.05+i; });
  });
}

// ── 6. salt line across a threshold ──────────────────────────────────────────
function makeSaltLine(name,x,z,rotY,len=1.6){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(x,0,z); node.rotation.y=rotY;
  const sM=_m(name+'_m',0.85,0.84,0.80,[0.06,0.06,0.06]); sM.alpha=0.9;
  const bar=BABYLON.MeshBuilder.CreateBox(name+'_bar',{width:len,height:0.018,depth:0.07},scene);
  bar.parent=node; bar.material=sM; bar.material.alpha=0.55;
  for(let g=0;g<10;g++){ const grain=BABYLON.MeshBuilder.CreateBox(name+'_g'+g,{width:0.10+((g*37)%7)*0.01,height:0.012,depth:0.02},scene);
    grain.parent=node; grain.position.set((g/9-0.5)*len+((g*29)%5)*0.01-0.02,0.012,((g*17)%5)*0.012-0.03);
    grain.rotation.y=g*0.7; grain.material=sM; }
  interactables.set(name+'_bar','saltline');
  return node;
}

// ── 7. the green potion shelf ───────────────────────────────────────────────
function makePotionShelf(name,x,y,z,rotY){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(x,y,z); node.rotation.y=rotY;
  const woodM=_m(name+'_wm',0.2,0.13,0.07);
  const board=BABYLON.MeshBuilder.CreateBox(name+'_board',{width:1.1,height:0.05,depth:0.24},scene);
  board.parent=node; board.material=woodM;
  const glow=new BABYLON.PointLight(name+'_L',new BABYLON.Vector3(0,0.28,0.15),scene);
  glow.parent=node; glow.diffuse=new BABYLON.Color3(0.15,0.65,0.30); glow.intensity=0.55; glow.range=2.6;
  for(let f=0;f<3;f++){
    const fx=(f-1)*0.33;
    const glassM=mat(name+'_g'+f); glassM.diffuseColor=new BABYLON.Color3(0.05,0.15,0.06);
    glassM.emissiveColor=new BABYLON.Color3(0.07,0.55,0.20); glassM.alpha=0.88;
    const body=BABYLON.MeshBuilder.CreateSphere(name+'_f'+f,{diameter:0.15,segments:8},scene);
    body.parent=node; body.position.set(fx,0.10,0.03); body.scaling.set(1,1.15,1); body.material=glassM;
    const neck=BABYLON.MeshBuilder.CreateCylinder(name+'_n'+f,{diameter:0.045,height:0.09,tessellation:8},scene);
    neck.parent=node; neck.position.set(fx,0.21,0.03); neck.material=glassM;
    const cork=BABYLON.MeshBuilder.CreateCylinder(name+'_c'+f,{diameter:0.04,height:0.03,tessellation:8},scene);
    cork.parent=node; cork.position.set(fx,0.265,0.03); cork.material=woodM;
    interactables.set(name+'_f'+f,'potions');
  }
  return node;
}

// ── 8. rats — scurry along the skirting, pause, look at you ──────────────────
function makeRat(name,path,seed){
  const node=new BABYLON.TransformNode(name,scene);
  const furM=_m(name+'_m',0.24,0.20,0.17);
  const body=BABYLON.MeshBuilder.CreateBox(name+'_body',{width:0.26,height:0.11,depth:0.13},scene);
  body.parent=node; body.position.y=0.075; body.material=furM;
  const head=BABYLON.MeshBuilder.CreateBox(name+'_head',{width:0.10,height:0.075,depth:0.09},scene);
  head.parent=node; head.position.set(0.17,0.075,0); head.material=furM;
  const snout=BABYLON.MeshBuilder.CreateBox(name+'_sn',{width:0.045,height:0.04,depth:0.045},scene);
  snout.parent=node; snout.position.set(0.235,0.065,0); snout.material=furM;
  for(const s of [-1,1]){
    const ear=BABYLON.MeshBuilder.CreateBox(name+'_e'+(s<0?'L':'R'),{width:0.03,height:0.035,depth:0.01},scene);
    ear.parent=node; ear.position.set(0.16,0.125,s*0.03); ear.material=furM; }
  const tailM=_m(name+'_tm',0.3,0.24,0.19);
  for(let seg=0;seg<3;seg++){ const tp=BABYLON.MeshBuilder.CreateBox(name+'_t'+seg,{width:0.11,height:0.012,depth:0.012},scene);
    tp.parent=node; tp.position.set(-0.17-seg*0.10,0.05+seg*0.015,0); tp.rotation.y=Math.sin(seg*1.1+seed)*0.25; tp.rotation.z=(seg-1)*0.35; tp.material=tailM; }
  const eyeM=_m(name+'_em',0.1,0.02,0.02,[0.55,0.05,0.05]);
  for(const s of [-1,1]){ const eye=BABYLON.MeshBuilder.CreateBox(name+'_ey'+(s<0?'L':'R'),{width:0.012,height:0.012,depth:0.012},scene);
    eye.parent=node; eye.position.set(0.205,0.09,s*0.025); eye.material=eyeM; }
  interactables.set(name+'_body','rat');
  // The rat model's nose points along local +X, not Babylon's usual +Z.
  let seg=0, prog=0, pause=(seed*0.7)%2.5, dir=1, look=0;
  const face=(dx,dz)=>{ node.rotation.y=Math.atan2(-dz,dx); };
  node.position.set(path[0].x,0,path[0].z);
  face(path[1].x-path[0].x,path[1].z-path[0].z);
  elAnim(node,(dt,t)=>{
    const speed=0.9;
    if(pause>0){
      pause=Math.max(0,pause-dt);
      if(look>0){
        look=Math.max(0,look-dt);
        face(camera.position.x-node.position.x,camera.position.z-node.position.z);
      }
      return;
    }
    look=0;
    const a=path[seg], next=(seg+dir+path.length)%path.length, b=path[next];
    const dx=b.x-a.x, dz=b.z-a.z, len=Math.hypot(dx,dz);
    if(len<0.0001){ seg=next; prog=0; return; }
    prog=Math.min(1,prog+speed*dt/len);
    node.position.set(a.x+dx*prog,Math.abs(Math.sin(t*22))*0.012,a.z+dz*prog);
    // dx/dz already include the chosen direction; multiplying by dir reverses it twice.
    face(dx,dz);
    if(prog>=1){
      node.position.set(b.x,0,b.z);
      prog=0; seg=next;
      if(((seg*13+seed*7)|0)%3===0){ dir=-dir; }
      pause=0.4+(((seg*29+seed*11)%10)/10)*1.8;
      if(window.SFX&&Math.random()<0.5)SFX.skitter();
      if(pause>1.2&&((seg*7)%4===0)) look=pause*0.6;
    }
  });
  return node;
}

// ── 9. moths circling a light ───────────────────────────────────────────────
function makeMoths(name,cx,cy,cz){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(cx,cy,cz);
  const wingM=_m(name+'_m',0.55,0.5,0.42,[0.08,0.07,0.05]);
  for(let i=0;i<3;i++){
    const moth=BABYLON.MeshBuilder.CreatePlane(name+'_'+i,{size:0.07},scene);
    moth.parent=node; moth.material=wingM; moth.material.backFaceCulling=false; moth.isPickable=false;
    const ph=i*2.1, rr=0.28+i*0.07, w=1.7+i*0.4;
    elAnim(node,(dt,t)=>{ if(moth.isDisposed())return;
      moth.position.set(Math.cos(t*w+ph)*rr, Math.sin(t*0.9+ph)*0.09, Math.sin(t*w+ph)*rr*0.7);
      moth.rotation.y=t*w+ph; moth.rotation.x=Math.sin(t*40+ph)*0.5; });
  }
  return node;
}

// ── 10. spider descending on a thread ───────────────────────────────────────
function makeSpiderDrop(name,x,z,ceilY){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(x,ceilY-0.15,z);
  const spM=_m(name+'_m',0.06,0.05,0.04);
  const abdomen=BABYLON.MeshBuilder.CreateSphere(name+'_ab',{diameter:0.09,segments:6},scene);
  abdomen.parent=node; abdomen.scaling.set(1,0.85,1); abdomen.material=spM;
  const head=BABYLON.MeshBuilder.CreateSphere(name+'_hd',{diameter:0.05,segments:6},scene);
  head.parent=node; head.position.set(0.06,0,0); head.material=spM;
  for(let l=0;l<8;l++){ const sd=(l<4)?1:-1, li=l%4;
    const leg=BABYLON.MeshBuilder.CreateBox(name+'_l'+l,{width:0.11,height:0.008,depth:0.008},scene);
    leg.parent=node; leg.position.set(0.02, -0.01, sd*(0.05+li*0.012));
    leg.rotation.y=sd*(1.3-li*0.25); leg.rotation.z=-0.5+li*0.12; leg.material=spM; }
  const silk=BABYLON.MeshBuilder.CreateCylinder(name+'_silk',{diameter:0.006,height:1,tessellation:4},scene);
  silk.material=_m(name+'_sm',0.7,0.7,0.66); silk.isPickable=false;
  interactables.set(name+'_ab','spider');
  let cyc=0, dropT=4+((x*7)%3);
  elAnim(node,(dt,t)=>{
    cyc+=dt;
    if(cyc<dropT){ node.position.y=ceilY-0.15; }                       // waiting at the ceiling
    else if(cyc<dropT+7){ const k=(cyc-dropT)/7;                       // descending
      node.position.y=ceilY-0.15-k*k*(ceilY-0.5); }
    else if(cyc<dropT+9.5){ node.position.y=0.5+Math.sin(t*2)*0.01; }   // hanging, spinning slowly
    else if(cyc<dropT+15){ const k=(cyc-dropT-9.5)/5.5;                // retracting
      node.position.y=0.5+k*k*(ceilY-0.65); }
    else { cyc=0; }
    node.rotation.y=t*0.4;
    const sy=(ceilY+node.position.y+0.03)/2, sl=ceilY-node.position.y;
    silk.position.set(x,sy,z); silk.scaling.y=Math.max(sl,0.01);
  });
  return node;
}

// ── 11. the raven on the sill ───────────────────────────────────────────────
function makeRaven(name,x,y,z,rotY){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(x,y,z); node.rotation.y=rotY;
  const blkM=_m(name+'_m',0.025,0.025,0.03); blkM.specularColor=new BABYLON.Color3(0.25,0.25,0.3);
  const body=BABYLON.MeshBuilder.CreateSphere(name+'_body',{diameter:0.16,segments:8},scene);
  body.parent=node; body.scaling.set(0.8,0.9,1.35); body.material=blkM;
  const hd=BABYLON.MeshBuilder.CreateSphere(name+'_head',{diameter:0.09,segments:8},scene);
  hd.parent=node; hd.position.set(0,0.11,0.12); hd.material=blkM;
  const beak=BABYLON.MeshBuilder.CreateCylinder(name+'_beak',{diameterBottom:0.03,diameterTop:0.004,height:0.09,tessellation:6},scene);
  beak.parent=node; beak.position.set(0,0.09,0.19); beak.rotation.x=Math.PI/2; beak.material=_m(name+'_bkm',0.12,0.09,0.05);
  const tail=BABYLON.MeshBuilder.CreateBox(name+'_tail',{width:0.07,height:0.02,depth:0.14},scene);
  tail.parent=node; tail.position.set(0,0.02,-0.16); tail.rotation.x=0.25; tail.material=blkM;
  const eyeM=_m(name+'_em',0.05,0.05,0.05,[0.35,0.3,0.2]);
  for(const s of [-1,1]){ const e=BABYLON.MeshBuilder.CreateSphere(name+'_ey'+(s<0?'L':'R'),{diameter:0.016,segments:4},scene);
    e.parent=node; e.position.set(s*0.028,0.125,0.15); e.material=eyeM; }
  interactables.set(name+'_body','raven');
  let turnT=3;
  elAnim(node,(dt,t)=>{
    turnT-=dt;
    const bob=Math.sin(t*1.1)*0.008;
    node.position.y=y+bob;
    if(turnT<0){ turnT=5+((t*7)%4); }
    const phase=turnT>0.55?1:turnT>0.35?0:turnT>0.15?1:0;
    hd.rotation.y=phase?0:(0.85*((t*13|0)%2===0?1:-1));
  });
  return node;
}

// ── 12. the cauldron ────────────────────────────────────────────────────────
function makeCauldron(name,x,z){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(x,0,z);
  const ironM=_m(name+'_m',0.06,0.06,0.07); ironM.specularColor=new BABYLON.Color3(0.12,0.12,0.14);
  const pot=BABYLON.MeshBuilder.CreateSphere(name+'_pot',{diameter:1.15,segments:10},scene);
  pot.parent=node; pot.position.y=0.55; pot.scaling.set(1,0.85,1); pot.material=ironM;
  const rim=BABYLON.MeshBuilder.CreateTorus(name+'_rim',{diameter:0.92,tessellation:12,thickness:0.09},scene);
  rim.parent=node; rim.position.y=0.92; rim.material=ironM;
  for(let l=0;l<3;l++){ const a=l/3*Math.PI*2;
    const leg=BABYLON.MeshBuilder.CreateCylinder(name+'_leg'+l,{diameter:0.07,height:0.22,tessellation:6},scene);
    leg.parent=node; leg.position.set(Math.cos(a)*0.42,0.11,Math.sin(a)*0.42); leg.rotation.x=Math.sin(a)*0.3; leg.rotation.z=Math.cos(a)*0.3; leg.material=ironM; }
  const brewM=mat(name+'_brew'); brewM.diffuseColor=new BABYLON.Color3(0.03,0.16,0.05); brewM.emissiveColor=new BABYLON.Color3(0.08,0.60,0.16);
  const brew=BABYLON.MeshBuilder.CreateDisc(name+'_brew',{radius:0.41,tessellation:18},scene);
  brew.parent=node; brew.position.y=0.86; brew.rotation.x=Math.PI/2; brew.material=brewM;
  const glow=new BABYLON.PointLight(name+'_L',new BABYLON.Vector3(x,1.25,z),scene);
  glow.diffuse=new BABYLON.Color3(0.12,0.65,0.22); glow.intensity=0.6; glow.range=4.5;
  const ps=new BABYLON.ParticleSystem(name+'_bub',14,scene);
  ps.particleTexture=dotTex(); ps.emitter=new BABYLON.Vector3(x,0.88,z);
  ps.minEmitBox=new BABYLON.Vector3(-0.3,0,-0.3); ps.maxEmitBox=new BABYLON.Vector3(0.3,0,0.3);
  ps.color1=new BABYLON.Color4(0.3,0.9,0.4,0.7); ps.color2=new BABYLON.Color4(0.1,0.7,0.25,0.5);
  ps.colorDead=new BABYLON.Color4(0,0,0,0); ps.minSize=0.02; ps.maxSize=0.05;
  ps.minLifeTime=0.5; ps.maxLifeTime=1.2; ps.emitRate=6;
  ps.direction1=new BABYLON.Vector3(0,0.25,0); ps.direction2=new BABYLON.Vector3(0,0.45,0);
  ps.gravity=new BABYLON.Vector3(0,-0.2,0); ps.start();
  interactables.set(name+'_pot','cauldron');
  elAnim(node,(dt,t)=>{ glow.intensity=0.55+Math.sin(t*1.4)*0.1+Math.sin(t*5.7)*0.03; brewM.emissiveColor.set(0.08+Math.sin(t*2.1)*0.02,0.60,0.16); });
  return node;
}

// ── 13. chalk sigils on the floor ───────────────────────────────────────────
function makeSigils(name,x,z,r=1.1){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(x,0.012,z); node.rotation.y=0.4;
  const chM=_m(name+'_m',0.82,0.80,0.74,[0.05,0.05,0.045]); chM.alpha=0.65;
  const ring=BABYLON.MeshBuilder.CreateTorus(name+'_ring',{diameter:r*2,tessellation:28,thickness:0.06},scene);
  ring.parent=node; ring.scaling.x=1.6; ring.material=chM;   // torus lies flat by default
  const ring2=BABYLON.MeshBuilder.CreateTorus(name+'_ring2',{diameter:r*1.16,tessellation:24,thickness:0.05},scene);
  ring2.parent=node; ring2.scaling.x=1.6; ring2.material=chM;
  for(let s=0;s<5;s++){ const a=s/5*Math.PI*2;
    const ray=BABYLON.MeshBuilder.CreateBox(name+'_ray'+s,{width:r*0.9,height:0.004,depth:0.016},scene);
    ray.parent=node; ray.position.set(Math.cos(a)*r*0.62,0,Math.sin(a)*r*0.62);
    ray.rotation.y=-a+Math.PI/2; ray.scaling.x=(s%2)?0.55:0.9; ray.material=chM; }
  interactables.set(name+'_ring','sigils');
  return node;
}

// ── 14. cracked mirror ─────────────────────────────────────────────────────
function makeMirror(name,x,y,z,rotY){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(x,y,z); node.rotation.y=rotY;
  const gM=mat(name+'_m'); gM.diffuseColor=new BABYLON.Color3(0.04,0.05,0.06);
  gM.specularColor=new BABYLON.Color3(0.8,0.85,0.9); gM.emissiveColor=new BABYLON.Color3(0.03,0.04,0.05); gM.alpha=0.94;
  const glass=BABYLON.MeshBuilder.CreatePlane(name+'_glass',{width:0.55,height:1.05},scene);
  glass.parent=node; glass.material=gM; glass.material.backFaceCulling=false;
  const frM=_m(name+'_fm',0.13,0.09,0.05);
  for(const s of [-1,1]){
    const side=BABYLON.MeshBuilder.CreateBox(name+'_fs'+(s<0?'L':'R'),{width:0.05,height:1.13,depth:0.04},scene);
    side.parent=node; side.position.set(s*0.30,0,0); side.material=frM; }
  for(const s of [-1,1]){
    const cap=BABYLON.MeshBuilder.CreateBox(name+'_fc'+(s<0?'T':'B'),{width:0.65,height:0.05,depth:0.04},scene);
    cap.parent=node; cap.position.set(0,s*0.55,0); cap.material=frM; }
  const cM=_m(name+'_cm',0.0,0.0,0.0);
  for(let c=0;c<3;c++){
    const crack=BABYLON.MeshBuilder.CreateBox(name+'_c'+c,{width:0.55,height:0.006,depth:0.002},scene);
    crack.parent=node; crack.position.set((c-1)*0.06,(c-1)*0.09,0.005);
    crack.rotation.z=0.35+c*0.55+(c===1?Math.PI/2:0); crack.material=cM; }
  interactables.set(name+'_glass','crackedmirror');
  return node;
}

// ── 15. the leaking bucket ─────────────────────────────────────────────────
function makeDrip(name,x,z,wallZ,ceilY){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(x,0,z);
  const bM=_m(name+'_m',0.19,0.19,0.22); bM.specularColor=new BABYLON.Color3(0.3,0.3,0.35);
  const bucket=BABYLON.MeshBuilder.CreateCylinder(name+'_bkt',{diameterBottom:0.24,diameterTop:0.30,height:0.26,tessellation:12},scene);
  bucket.parent=node; bucket.position.y=0.13; bucket.material=bM;
  const waterM=mat(name+'_w'); waterM.diffuseColor=new BABYLON.Color3(0.03,0.05,0.06); waterM.emissiveColor=new BABYLON.Color3(0.02,0.05,0.06);
  const water=BABYLON.MeshBuilder.CreateDisc(name+'_wtr',{radius:0.115,tessellation:12},scene);
  water.parent=node; water.position.y=0.235; water.rotation.x=Math.PI/2; water.material=waterM;
  const streak=BABYLON.MeshBuilder.CreateBox(name+'_stk',{width:0.05,height:ceilY-0.2,depth:0.01},scene);
  streak.parent=node; streak.position.set(0,(ceilY+0.2)/2,wallZ-z<0?wallZ-z+0.01:wallZ-z-0.01);
  const sM=mat(name+'_sm'); sM.diffuseColor=new BABYLON.Color3(0.1,0.11,0.12); sM.alpha=0.5; streak.material=sM;
  const drop=BABYLON.MeshBuilder.CreateSphere(name+'_drp',{diameter:0.018,segments:4},scene);
  const dM=mat(name+'_dm'); dM.diffuseColor=new BABYLON.Color3(0.3,0.5,0.6); dM.emissiveColor=new BABYLON.Color3(0.05,0.1,0.12); drop.material=dM; drop.isPickable=false;
  interactables.set(name+'_bkt','dripbucket');
  let cyc=0;
  elAnim(node,(dt,t)=>{
    cyc+=dt;
    if(cyc>2.8){ cyc=0; }
    const k=cyc<0.35?Math.pow(cyc/0.35,2):1;
    drop.position.set(0, k<1? ceilY-0.1-k*(ceilY-0.3) : 0.245, 0);
    drop.setEnabled(cyc<0.4);
  });
  return node;
}

// ── 16. sheeted furniture ──────────────────────────────────────────────────
function makeSheet(name,x,z,rotY,kind){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(x,0,z); node.rotation.y=rotY;
  const shM=mat(name+'_m'); shM.diffuseColor=new BABYLON.Color3(0.72,0.70,0.63); shM.alpha=0.96; shM.specularColor=new BABYLON.Color3(0.05,0.05,0.05);
  const unM=_m(name+'_um',0.12,0.09,0.06);
  const under=BABYLON.MeshBuilder.CreateBox(name+'_und',{width:kind?1.05:0.85,height:0.72,depth:kind?0.95:0.85},scene);
  under.parent=node; under.position.y=0.36; under.material=unM;
  if(kind){ const back=BABYLON.MeshBuilder.CreateBox(name+'_bk',{width:1.0,height:0.6,depth:0.18},scene);
    back.parent=node; back.position.set(0,0.95,-0.38); back.rotation.x=-0.12; back.material=unM; }
  const sheet=BABYLON.MeshBuilder.CreateBox(name+'_sh',{width:(kind?1.15:0.95),height:1.25,depth:(kind?1.05:0.95)},scene);
  sheet.parent=node; sheet.position.y=0.62; sheet.material=shM; sheet.material.backFaceCulling=false;
  interactables.set(name+'_sh','sheeted');
  return node;
}

// ── 17. dead flowers in a vase ──────────────────────────────────────────────
function makeFlowers(name,x,z,y){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(x,y||0,z);
  const stM=_m(name+'_st',0.45,0.38,0.30);
  const stool=BABYLON.MeshBuilder.CreateBox(name+'_stool',{width:0.42,height:0.78,depth:0.42},scene);
  stool.parent=node; stool.position.y=0.39; stool.material=stM;
  const vM=_m(name+'_vm',0.10,0.12,0.13); vM.specularColor=new BABYLON.Color3(0.3,0.3,0.3);
  const vase=BABYLON.MeshBuilder.CreateCylinder(name+'_vase',{diameterBottom:0.06,diameterTop:0.10,height:0.20,tessellation:10},scene);
  vase.parent=node; vase.position.y=0.88; vase.material=vM;
  const st2=_m(name+'_s2',0.18,0.14,0.08);
  for(let s=0;s<4;s++){
    const stem=BABYLON.MeshBuilder.CreateBox(name+'_s'+s,{width:0.012,height:0.26+s*0.03,depth:0.012},scene);
    stem.parent=node; stem.position.set(Math.sin(s*2.2)*0.02,1.02+s*0.015,Math.cos(s*1.7)*0.02);
    stem.rotation.z=Math.sin(s*2.9)*0.45; stem.rotation.x=Math.cos(s*1.3)*0.3; stem.material=st2;
    const head=BABYLON.MeshBuilder.CreateSphere(name+'_h'+s,{diameter:0.035,segments:4},scene);
    head.parent=node; head.scaling.set(1,0.6,1); head.material=st2;
    head.position.set(stem.position.x+Math.sin(s*2.9)*0.12,1.16+s*0.015,stem.position.z+Math.cos(s*1.3)*0.05);
  }
  interactables.set(name+'_vase','deadflowers');
  return node;
}

// ── 18. the gramophone ──────────────────────────────────────────────────────
function makeGramophone(name,x,z,rotY,y){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(x,y||0,z); node.rotation.y=rotY;
  // A gramophone is furniture, not floor dressing: when it is given a height it
  // gets its own side table underneath, so it stands on something solid.
  if(y>0.05){
    const tblM=_m(name+'_tbm',0.20,0.13,0.07);
    const top=BABYLON.MeshBuilder.CreateBox(name+'_tbTop',{width:0.66,height:0.05,depth:0.66},scene);
    top.parent=node; top.position.y=-0.025; top.material=tblM;
    const apron=BABYLON.MeshBuilder.CreateBox(name+'_tbApron',{width:0.58,height:0.09,depth:0.58},scene);
    apron.parent=node; apron.position.y=-0.095; apron.material=tblM;
    for(const sx of [-1,1]) for(const sz of [-1,1]){
      const leg=BABYLON.MeshBuilder.CreateBox(name+'_tbLeg'+(sx<0?'L':'R')+(sz<0?'F':'B'),{width:0.06,height:0.67,depth:0.06},scene);
      leg.parent=node; leg.position.set(sx*0.27,-0.385,sz*0.27); leg.material=tblM;
    }
    interactables.set(name+'_tbTop','gramophone');
  }
  const woodM=_m(name+'_wm',0.16,0.10,0.05);
  const base=BABYLON.MeshBuilder.CreateBox(name+'_base',{width:0.46,height:0.30,depth:0.44},scene);
  base.parent=node; base.position.y=0.15; base.material=woodM;
  const platter=BABYLON.MeshBuilder.CreateCylinder(name+'_plt',{diameter:0.30,height:0.02,tessellation:16},scene);
  platter.parent=node; platter.position.y=0.315; platter.material=_m(name+'_pm',0.03,0.03,0.035);
  const brassM=mat(name+'_bm'); brassM.diffuseColor=new BABYLON.Color3(0.38,0.28,0.12); brassM.specularColor=new BABYLON.Color3(0.7,0.6,0.4);
  const horn=BABYLON.MeshBuilder.CreateCylinder(name+'_horn',{diameterBottom:0.34,diameterTop:0.07,height:0.46,tessellation:14},scene);
  horn.parent=node; horn.position.set(-0.18,0.62,-0.10); horn.rotation.z=-0.9; horn.material=brassM;
  const neck=BABYLON.MeshBuilder.CreateCylinder(name+'_nk',{diameter:0.05,height:0.28,tessellation:8},scene);
  neck.parent=node; neck.position.set(0.06,0.42,-0.02); neck.rotation.z=0.5; neck.material=brassM;
  const crank=BABYLON.MeshBuilder.CreateBox(name+'_crk',{width:0.03,height:0.14,depth:0.03},scene);
  crank.parent=node; crank.position.set(0.24,0.28,0.14); crank.rotation.x=0.4; crank.material=brassM;
  interactables.set(name+'_base','gramophone'); interactables.set(name+'_horn','gramophone');
  return node;
}

// ── 19. the rocking chair ───────────────────────────────────────────────────
function makeRockingChair(name,x,z,rotY){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(x,0,z); node.rotation.y=rotY;
  const wM=_m(name+'_m',0.22,0.15,0.08);
  const seat=BABYLON.MeshBuilder.CreateBox(name+'_seat',{width:0.48,height:0.05,depth:0.44},scene);
  seat.parent=node; seat.position.y=0.42; seat.material=wM;
  for(let s=0;s<4;s++){ const slat=BABYLON.MeshBuilder.CreateBox(name+'_sl'+s,{width:0.48,height:0.10,depth:0.02},scene);
    slat.parent=node; slat.position.set(0,0.50+s*0.14,-0.21); slat.material=wM; }
  for(const sd of [-1,1]){
    const side=BABYLON.MeshBuilder.CreateBox(name+'_sd'+(sd<0?'L':'R'),{width:0.04,height:0.75,depth:0.02},scene);
    side.parent=node; side.position.set(sd*0.23,0.40,-0.21); side.material=wM;
    const rocker=BABYLON.MeshBuilder.CreateBox(name+'_rk'+(sd<0?'L':'R'),{width:0.04,height:0.03,depth:1.05},scene);
    rocker.parent=node; rocker.position.set(sd*0.23,0.015,0); rocker.material=wM;
    for(const zz of [-0.21,0.21]){ const leg=BABYLON.MeshBuilder.CreateBox(name+'_lg'+(sd<0?'L':'R')+(zz<0?'F':'B'),{width:0.035,height:0.40,depth:0.035},scene);
      leg.parent=node; leg.position.set(sd*0.23,0.21,zz); leg.material=wM; } }
  interactables.set(name+'_seat','rockingchair');
  let rock=0, amp=0;
  elAnim(node,(dt,t)=>{ rock+=dt; if(rock>17) rock=0; amp=rock<11?Math.min(amp+dt*0.3,1):Math.max(amp-dt*0.4,0); if(window.SFX&&amp>0.35&&(t%2.3)<dt)SFX.creak(0.45);   // the chair complains as it rocks
    node.rotation.x=Math.sin(t*1.9)*0.055*amp; node.position.y=-Math.abs(Math.sin(t*1.9))*0.02*amp; });
  return node;
}

// ── 20. loose floorboard ────────────────────────────────────────────────────
function makeLooseBoard(name,x,z,rotY){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(x,0,z); node.rotation.y=rotY;
  const bM=_m(name+'_m',0.40,0.29,0.17);
  const board=BABYLON.MeshBuilder.CreateBox(name+'_b',{width:1.35,height:0.024,depth:0.23},scene);
  board.parent=node; board.position.y=0.016; board.rotation.z=0.012; board.rotation.x=0.008; board.material=bM;
  const nv=BABYLON.MeshBuilder.CreateSphere(name+'_nv',{diameter:0.014,segments:4},scene);
  nv.parent=node; nv.position.set(0.58,0.036,0); nv.material=_m(name+'_nm',0.2,0.2,0.22);
  interactables.set(name+'_b','looseboard');
  return node;
}

// ── 21. the dollhouse ───────────────────────────────────────────────────────
// A cabinet dollhouse the size of real furniture: stepped plinth, carcass, both
// doors swung wide, three storeys inside, and the same pitched roof, gables and
// chimney as the house it is a copy of. Six windows on the two door leaves where
// the house has five on its front, which is what the card is counting.
function makeDollhouse(name,x,z,rotY){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(x,0,z); node.rotation.y=rotY;
  const W=1.16,D=0.56,HW=W/2,HD=D/2,T=0.04;
  const Y0=0.12,Y1=0.55,Y2=0.97,Y3=1.42,PK=1.78;      // plinth top, three floors, eaves, ridge
  const carcM=pbr(name+'_cM',TEX.darkwood_d,TEX.darkwood_n,2,2,new BABYLON.Color3(0.42,0.28,0.16));
  const floM =pbr(name+'_fM',TEX.wood_d,   TEX.wood_n,   2,2,new BABYLON.Color3(0.36,0.26,0.16));
  const roofM=_m(name+'_rM',0.11,0.095,0.10); roofM.emissiveColor=new BABYLON.Color3(0.035,0.032,0.038);
  const paintM=_m(name+'_pM',0.19,0.22,0.19);          // dull green joinery
  const inM=pbr(name+'_iM',TEX.plaster_d,TEX.plaster_n,3,3,new BABYLON.Color3(0.46,0.37,0.27));  // interior plaster
  const darkM=_m(name+'_dM',0.03,0.028,0.03);
  const brassM=_m(name+'_bM',0.55,0.42,0.16); brassM.specularColor=new BABYLON.Color3(0.85,0.72,0.35);
  const clothM=_m(name+'_clM',0.30,0.11,0.11);
  const rugM=_m(name+'_rgM',0.26,0.13,0.12); rugM.backFaceCulling=false;
  const glowM=mat(name+'_gM'); glowM.diffuseColor=new BABYLON.Color3(0.55,0.38,0.12);
  glowM.emissiveColor=new BABYLON.Color3(0.95,0.72,0.34); glowM.backFaceCulling=false;
  const hot=[];                                        // the parts a click can land on

  const bx=(n,w,h,d,px,py,pz,m,p)=>{ const b=BABYLON.MeshBuilder.CreateBox(name+'_'+n,{width:w,height:h,depth:d},scene);
    b.parent=p||node; b.position.set(px,py,pz); b.material=m; b.isPickable=false; return b; };
  const flat=(n,w,d,px,py,pz,m,p)=>{ const b=BABYLON.MeshBuilder.CreatePlane(name+'_'+n,{width:w,height:d},scene);
    b.parent=p||node; b.position.set(px,py,pz); b.rotation.x=-Math.PI/2; b.material=m; b.isPickable=false; return b; };
  const pl=(n,w,h,px,py,pz,m,p)=>{ const b=BABYLON.MeshBuilder.CreatePlane(name+'_'+n,{width:w,height:h},scene);
    b.parent=p||node; b.position.set(px,py,pz); b.material=m; b.isPickable=false; return b; };
  const cyl=(n,db,dt,h,px,py,pz,m,p)=>{ const b=BABYLON.MeshBuilder.CreateCylinder(name+'_'+n,{diameterBottom:db,diameterTop:dt,height:h,tessellation:10},scene);
    b.parent=p||node; b.position.set(px,py,pz); b.material=m; b.isPickable=false; return b; };

  // ── plinth and carcass ──────────────────────────────────────────────────
  hot.push(bx('base',W+0.10,0.10,D+0.06,0,0.05,0,carcM));
  hot.push(bx('baseLip',W+0.14,0.022,D+0.10,0,0.111,0,carcM));
  hot.push(bx('back',W,Y3-Y0,T,0,(Y0+Y3)/2,-HD+T/2,inM));
  hot.push(bx('sideL',T,Y3-Y0,D,-HW+T/2,(Y0+Y3)/2,0,carcM));
  hot.push(bx('sideR',T,Y3-Y0,D, HW-T/2,(Y0+Y3)/2,0,carcM));
  hot.push(bx('ceil',W,T,D,0,Y3-T/2,0,carcM));
  // floors: the ground floor is whole, the first floor is cut round the stairwell
  hot.push(bx('flo0',W-2*T,0.035,D-T,0,Y0+0.0175,T/2,floM));
  hot.push(bx('flo1L',0.39,0.035,D-T,-0.345,Y1-0.0175,T/2,floM));
  hot.push(bx('flo1R',0.39,0.035,D-T, 0.345,Y1-0.0175,T/2,floM));
  hot.push(bx('flo1H',0.30,0.035,0.26,0,Y1-0.0175,0.15,floM));
  hot.push(bx('flo2',W-2*T,0.035,D-T,0,Y2-0.0175,T/2,floM));
  // partitions: a hall between two rooms below, a landing between two rooms above
  hot.push(bx('hallL',T,Y1-Y0,D-T,-0.15,(Y0+Y1)/2,T/2,inM));
  hot.push(bx('hallR',T,Y1-Y0,D-T, 0.15,(Y0+Y1)/2,T/2,inM));
  hot.push(bx('landL',T,Y2-Y1,D-T,-0.20,(Y1+Y2)/2,T/2,inM));
  hot.push(bx('landR',T,Y2-Y1,D-T, 0.20,(Y1+Y2)/2,T/2,inM));

  // ── the two door leaves, standing open ──────────────────────────────────
  // Each leaf carries three windows and three raised panels, so the facade is
  // readable from the side of the room while the inside stays open.
  for(const side of [-1,1]){
    const h=new BABYLON.TransformNode(name+'_hinge'+(side<0?'L':'R'),scene);
    h.parent=node; h.position.set(side*HW,Y0,HD); h.rotation.y=side*1.92;
    const leaf=bx('g'+(side<0?'1':'2'),HW,Y3-Y0,0.035,-side*HW/2,(Y3-Y0)/2,0,carcM,h);
    leaf.isPickable=true; hot.push(leaf);
    const lx=-side*HW/2;                               // centre of this leaf, in hinge space
    const rows=[(Y0+Y1)/2-Y0,(Y1+Y2)/2-Y0,(Y2+Y3)/2-Y0];   // three storeys up the leaf
    rows.forEach((ry,ri)=>{
      // window, on the outward face
      const w=0.15,hh=0.17;
      bx('wfT'+ri,0.19,0.014,0.012,lx,ry+hh/2+0.008,0.020,paintM,h);
      bx('wfB'+ri,0.19,0.014,0.012,lx,ry-hh/2-0.008,0.020,paintM,h);
      bx('wfL'+ri,0.014,hh+0.016,0.012,lx-w/2-0.008,ry,0.020,paintM,h);
      bx('wfR'+ri,0.014,hh+0.016,0.012,lx+w/2+0.008,ry,0.020,paintM,h);
      pl('wp'+ri,w,hh,lx,ry,0.019,glowM,h);
      bx('wmV'+ri,0.010,hh,0.010,lx,ry,0.022,paintM,h);
      bx('wmH'+ri,w,0.010,0.010,lx,ry,0.022,paintM,h);
      bx('ws'+ri,0.20,0.014,0.026,lx,ry-hh/2-0.020,0.024,paintM,h);   // sill
      // raised panel on the inward face
      const px=lx,pz=-0.019;
      bx('pnu'+ri,0.20,0.010,0.008,px,ry+0.115,pz,paintM,h);
      bx('pnd'+ri,0.20,0.010,0.008,px,ry-0.115,pz,paintM,h);
      bx('pnl'+ri,0.010,0.24,0.008,px-0.095,ry,pz,paintM,h);
      bx('pnr'+ri,0.010,0.24,0.008,px+0.095,ry,pz,paintM,h);
    });
    const knob=cyl('knob',0.016,0.016,0.022,side*-0.03,0.70,0.032,brassM,h);
    knob.rotation.x=Math.PI/2;
    cyl('hingeA',0.020,0.020,0.09,0,(Y3-Y0)-0.06,0.018,brassM,h);
    cyl('hingeB',0.020,0.020,0.09,0,0.10,0.018,brassM,h);
  }

  // ── roof: two slopes, a ridge, two gables, chimney with pots ────────────
  const ra=Math.atan2(PK-Y3,HD), slope=Math.sqrt((PK-Y3)*(PK-Y3)+HD*HD)+0.03;
  const rf=bx('roofF',W+0.06,0.035,slope,0,(Y3+PK)/2,HD/2,roofM); rf.rotation.x=ra; hot.push(rf);
  const rb=bx('roofB',W+0.06,0.035,slope,0,(Y3+PK)/2,-HD/2,roofM); rb.rotation.x=-ra; hot.push(rb);
  hot.push(bx('ridge',W+0.10,0.05,0.075,0,PK+0.012,0,roofM));
  for(const sx of [-1,1]){
    const g=new BABYLON.Mesh(name+'_gable'+(sx<0?'L':'R'),scene); g.parent=node;
    const P=[sx*HW,Y3,-HD, sx*HW,Y3,HD, sx*HW,PK,0], I=[0,1,2], N=[];
    BABYLON.VertexData.ComputeNormals(P,I,N);
    const vd=new BABYLON.VertexData(); vd.positions=P; vd.indices=I; vd.normals=N; vd.applyToMesh(g);
    const gm=carcM.clone(name+'_gm'+(sx<0?'L':'R')); gm.backFaceCulling=false; g.material=gm;
    g.isPickable=false; hot.push(g);
  }
  hot.push(bx('chim',0.13,0.52,0.13,0.34,1.70,-0.10,carcM));
  hot.push(bx('chimCap',0.19,0.03,0.19,0.34,1.965,-0.10,roofM));
  cyl('chimPot1',0.055,0.048,0.10,0.30,2.03,-0.10,darkM);
  cyl('chimPot2',0.055,0.048,0.10,0.38,2.03,-0.10,darkM);

  // ── ground floor: hall, stairs, living room, kitchen ────────────────────
  const NST=10, rise=(Y1-Y0)/NST, run=0.05;
  for(let s=0;s<NST;s++){
    bx('st'+s,0.26,0.014,run,0,Y0+(s+1)*rise,0.26-s*run,floM);
    bx('rs'+s,0.26,rise,0.010,0,Y0+s*rise+rise/2,0.26-s*run-run/2,inM);
  }
  bx('banister',0.012,0.055,0.66,-0.128,0.557,0.035,carcM).rotation.x=0.71;
  flat('hallRug',0.20,0.10,0,Y0+0.038,0.17,rugM);

  // living room, left
  bx('fireSur',0.22,0.17,0.045,-0.35,Y0+0.085,-HD+T+0.023,carcM);
  bx('fireBox',0.13,0.10,0.02,-0.35,Y0+0.055,-HD+T+0.048,darkM);
  pl('fireGlow',0.11,0.08,-0.35,Y0+0.055,-HD+T+0.058,glowM);
  flat('hearth',0.22,0.10,-0.35,Y0+0.035,-HD+T+0.11,darkM);
  bx('sofaSeat',0.11,0.05,0.10,-0.45,Y0+0.055,0.05,clothM);
  bx('sofaBack',0.11,0.09,0.02,-0.45,Y0+0.115,0.005,clothM);
  bx('sofaArmL',0.02,0.06,0.10,-0.505,Y0+0.085,0.05,clothM);
  bx('sofaArmR',0.02,0.06,0.10,-0.395,Y0+0.085,0.05,clothM);
  cyl('tabLeg',0.012,0.012,0.09,-0.28,Y0+0.045,0.11,carcM);
  cyl('tabTop',0.10,0.10,0.012,-0.28,Y0+0.096,0.11,floM);
  cyl('tabCand',0.012,0.012,0.05,-0.28,Y0+0.127,0.11,darkM);
  cyl('tabFlame',0.012,0.004,0.016,-0.28,Y0+0.158,0.11,glowM);
  flat('livRug',0.26,0.16,-0.35,Y0+0.038,-0.02,rugM);

  // kitchen, right
  bx('range',0.18,0.15,0.07,0.35,Y0+0.075,-HD+T+0.035,darkM);
  bx('rangeTop',0.19,0.014,0.08,0.35,Y0+0.157,-HD+T+0.035,brassM);
  pl('rangeFire',0.05,0.04,0.35,Y0+0.075,-HD+T+0.072,glowM);
  bx('ktabTop',0.19,0.012,0.11,0.35,Y0+0.105,0.05,floM);
  for(const lx of [-0.075,0.075]) for(const lz of [-0.038,0.038]) bx('ktabLeg'+lx+'_'+lz,0.012,0.10,0.012,0.35+lx,Y0+0.05,0.05+lz,carcM);
  cyl('stool1',0.045,0.045,0.012,0.44,Y0+0.05,0.16,floM);
  cyl('stool1L',0.014,0.014,0.05,0.44,Y0+0.025,0.16,carcM);
  cyl('stool2',0.045,0.045,0.012,0.26,Y0+0.05,0.17,floM);
  cyl('stool2L',0.014,0.014,0.05,0.26,Y0+0.025,0.17,carcM);
  bx('kshelf',0.26,0.012,0.07,0.35,Y0+0.24,-HD+T+0.04,floM);
  for(let j=0;j<3;j++) cyl('jar'+j,0.028,0.024,0.05,0.27+j*0.08,Y0+0.27,-HD+T+0.04,glowM);

  // ── first floor: landing, the tiny library, the tiny bathroom ───────────
  flat('landRug',0.22,0.12,0,Y1+0.038,0.10,rugM);
  // chandelier over the landing
  cyl('chChain',0.006,0.006,0.09,0,Y2-0.045,0.08,brassM);
  cyl('chBody',0.05,0.02,0.04,0,Y2-0.105,0.08,brassM);
  for(let k=0;k<4;k++){ const a=k/4*Math.PI*2;
    cyl('chArm'+k,0.008,0.008,0.05,Math.cos(a)*0.055,Y2-0.085,0.08+Math.sin(a)*0.055,brassM);
    cyl('chFlame'+k,0.010,0.004,0.018,Math.cos(a)*0.055,Y2-0.055,0.08+Math.sin(a)*0.055,glowM); }

  // the tiny library, left bay, with the shelf that is built at the wrong angle
  bx('bcBack',0.26,0.27,0.012,-0.375,Y1+0.135,-HD+T+0.006,carcM);
  bx('bcSideL',0.012,0.27,0.075,-0.502,Y1+0.135,-HD+T+0.038,carcM);
  bx('bcSideR',0.012,0.27,0.075,-0.248,Y1+0.135,-HD+T+0.038,carcM);
  for(let s=0;s<4;s++){
    const sh=bx('bcSh'+s,0.24,0.010,0.070,-0.375,Y1+0.025+s*0.075,-HD+T+0.038,floM);
    if(s===2) sh.rotation.z=0.20;                      // wrong on purpose
    for(let b2=0;b2<7;b2++){
      const bh=0.030+((s*7+b2)%3)*0.008, bw=0.020+((s*5+b2)%2)*0.006;
      bx('bk'+s+'_'+b2,bw,bh,0.048,-0.475+b2*0.032,Y1+0.030+s*0.075+bh/2,-HD+T+0.040,
         (s+b2)%2?clothM:paintM);
    }
  }
  bx('bcDesk',0.13,0.010,0.075,-0.34,Y1+0.095,0.10,floM);
  for(const lx of [-0.055,0.055]) for(const lz of [-0.028,0.028]) bx('bcLeg'+lx+'_'+lz,0.010,0.09,0.010,-0.34+lx,Y1+0.048,0.10+lz,carcM);
  bx('bcChair',0.06,0.012,0.055,-0.34,Y1+0.055,0.17,clothM);
  bx('bcChairB',0.06,0.07,0.012,-0.34,Y1+0.09,0.145,clothM);

  // the tiny bathroom, right bay
  const enamelM=_m(name+'_enM',0.52,0.49,0.43); enamelM.specularColor=new BABYLON.Color3(0.35,0.35,0.35);
  const tub=cyl('tub',0.11,0.11,0.10,0.38,Y1+0.05,0.02,enamelM); tub.scaling.x=1.5;
  const tubW=cyl('tubW',0.09,0.09,0.01,0.38,Y1+0.092,0.02,darkM); tubW.scaling.x=1.5;
  bx('bsinPed',0.05,0.09,0.05,0.30,Y1+0.045,-HD+T+0.06,carcM);
  const bas=cyl('bsin',0.09,0.09,0.03,0.30,Y1+0.100,-HD+T+0.06,enamelM); bas.scaling.z=0.85;
  pl('bmirror',0.07,0.09,0.30,Y1+0.175,-HD+T+0.010,glowM);
  bx('bmirFrame',0.08,0.10,0.010,0.30,Y1+0.175,-HD+T+0.005,carcM);

  // ── attic: a cot, a chair, a chest and three candles ───────────────────
  bx('cot',0.24,0.045,0.11,-0.30,Y2+0.055,-0.02,carcM);
  bx('cotMatt',0.22,0.020,0.10,-0.30,Y2+0.088,-0.02,clothM);
  bx('cotPillow',0.06,0.024,0.07,-0.39,Y2+0.105,-0.02,inM);
  bx('atChair',0.06,0.012,0.055,0.10,Y2+0.055,0.12,carcM);
  bx('atChairB',0.06,0.075,0.012,0.10,Y2+0.095,0.095,carcM);
  bx('atChest',0.13,0.085,0.08,0.40,Y2+0.043,-HD+T+0.05,carcM);
  bx('atChestLid',0.14,0.014,0.09,0.40,Y2+0.092,-HD+T+0.05,darkM);
  for(let c2=0;c2<3;c2++){
    cyl('atCand'+c2,0.012,0.012,0.045+c2*0.012,0.26+c2*0.045,Y2+0.022+(0.045+c2*0.012)/2,0.06,darkM);
    cyl('atFlame'+c2,0.012,0.004,0.016,0.26+c2*0.045,Y2+0.052+(0.045+c2*0.012),0.06,glowM);
  }
  flat('atRug',0.22,0.12,0.16,Y2+0.038,0.02,rugM);

  // ── it is lit from inside, the way a dollhouse is ───────────────────────
  node.computeWorldMatrix(true);
  const wm=node.getWorldMatrix();
  const lp=(v)=>BABYLON.Vector3.TransformCoordinates(new BABYLON.Vector3(v[0],v[1],v[2]),wm);
  const lamp=new BABYLON.PointLight(name+'_lamp',lp([0,1.02,0.46]),scene);
  lamp.diffuse=new BABYLON.Color3(1.0,0.78,0.46); lamp.intensity=0.72; lamp.range=2.8;
  elAnim(node,(dt,t)=>{ lamp.intensity=0.72+0.05*Math.sin(t*2.7)+0.03*Math.sin(t*6.9); });

  hot.forEach(m=>{ m.isPickable=true; interactables.set(m.name,'dollhouse'); });
  return node;
}

// ── LIGHT SWITCHES ─────────────────────────────────────────────────────────────
// Every room in the house starts dim: the lamps, sconces and pendants are dead
// until the switch by the door is thrown. What stays lit is what a dark house
// still has — the fire, the candle on the mantel, moonlight through the glass,
// the brew in the pot — so a room with the switch off is dim rather than blind.
//
// The lights are killed by scaling their colour, never by zeroing intensity or
// disabling them. Half the rooms run flicker loops that write intensity every
// frame, and those would put the light straight back; a light with black diffuse
// contributes nothing whatever its intensity is written to. It also keeps the
// light count per scene fixed, so no material has to recompile its shader on a
// switch and the frame does not hitch.
const LIT = {
  entrance:{ amb:'ambient', off:0.16, on:0.95, offD:[0.30,0.34,0.44], onD:[0.50,0.45,0.40],
             lights:['chandLight','sconceLight0','sconceLight1','sconceLight2','sconceLight3'] },
  living:  { amb:'lr_amb', off:0.11, on:0.68, offD:[0.24,0.28,0.38], onD:[0.65,0.57,0.48],
             lights:['lr_chanL'] },
  kitchen: { amb:'k_amb', off:0.13, on:0.68, offD:[0.24,0.28,0.38], onD:[0.68,0.59,0.46],
             lights:['k_ceilL','k_benchGlow','k_prepL','k_specL'] },
  landing: { amb:'l_fill', off:0.16, on:1.15, offD:[0.28,0.32,0.42], onD:[0.62,0.62,0.66],
             lights:['l_lampL','l_armL'] },
  library: { amb:'lib_amb', off:0.06, on:0.95, offD:[0.16,0.20,0.28], onD:[0.35,0.42,0.50],
             lights:['lib_deskL','lib_cL','lib_owlL','lib_birdL','lib_mapL'] },
  bedroom: { amb:'bd_amb', off:0.09, on:0.86, offD:[0.18,0.20,0.26], onD:[0.64,0.54,0.46],
             lights:['bd_candleL'] },
  bathroom:{ amb:'b_amb', off:0.06, on:1.05, offD:[0.14,0.18,0.24], onD:[0.60,0.58,0.55],
             lights:['b_pend','b_sconce','b_sconce2'] },
  pantry:  { amb:'p_amb', off:0.12, on:0.30, offD:[0.30,0.33,0.34], onD:[0.25,0.30,0.35],
             lamp:[0,3.3,0], li:1.8, lr:11 },
  basement:{ amb:'bs_amb', off:0.10, on:0.55, offD:[0.14,0.18,0.18], onD:[0.34,0.36,0.32],
             lights:['bs_lL','bs_herbL','bs_sL'] },
  // The attic is the exception: Mel set it dark and called it perfect, so its
  // switch only ever adds light. Nothing here forces it dimmer than it was built.
  attic:   { amb:'a_amb',  off:0.40, on:0.78, offD:[0.32,0.30,0.28], onD:[0.56,0.50,0.42], lamp:[0,2.55,0], li:1.3, lr:11, onlyOn:true }
};

// The colour each switchable light was built with, captured before anything is
// dimmed, so switching on restores exactly what the room was designed with.
const _LIT0 = new WeakMap();
function _litBase(l){
  let b = _LIT0.get(l);
  if(!b){
    b = { d:l.diffuse && l.diffuse.clone(),
          s:l.specular && l.specular.clone(),
          g:l.groundColor && l.groundColor.clone() };
    _LIT0.set(l, b);
  }
  return b;
}
function scaleLight(l, k){
  if(!l) return;
  const b = _litBase(l);
  if(b.d) l.diffuse     = new BABYLON.Color3(b.d.r*k, b.d.g*k, b.d.b*k);
  if(b.s) l.specular    = new BABYLON.Color3(b.s.r*k, b.s.g*k, b.s.b*k);
  if(b.g) l.groundColor = new BABYLON.Color3(b.g.r*k, b.g.g*k, b.g.b*k);
}

function applyRoomLight(room, on){
  const cfg = LIT[room]; if(!cfg || !scene) return;
  // The room's own fittings, dead until the switch is thrown.
  (cfg.lights || []).forEach(n => scaleLight(scene.getLightByName(n), on ? 1 : 0));
  // The fill light: scaled, not replaced, so its own intensity stays put.
  const amb = scene.getLightByName(cfg.amb);
  if(amb){
    const k = cfg.on > 0 ? Math.max(0, Math.min(1, (on ? cfg.on : cfg.off) / cfg.on)) : 0;
    scaleLight(amb, k);
    const d = on ? (cfg.onD || [0.5,0.45,0.4]) : (cfg.offD || [0.25,0.28,0.36]);
    amb.diffuse = new BABYLON.Color3(d[0], d[1], d[2]);
  }
  if(cfg.lamp){
    let lamp = scene.getLightByName('sw_lamp_' + room);
    if(on){
      if(!lamp){
        lamp = new BABYLON.PointLight('sw_lamp_' + room, new BABYLON.Vector3(cfg.lamp[0], cfg.lamp[1], cfg.lamp[2]), scene);
        lamp.diffuse = new BABYLON.Color3(0.95, 0.8, 0.55);
      }
      lamp.intensity = cfg.li; lamp.range = cfg.lr;
    } else if(lamp){ lamp.intensity = 0; }
  }
  const lever = scene.getMeshByName('sw_lever_' + room);
  if(lever) lever.position.y = on ? 0.022 : -0.022;
  const bulb = scene.getMeshByName('a_bulb');
  if(room === 'attic' && bulb && bulb.material){
    bulb.material.emissiveColor = on ? new BABYLON.Color3(1.0, 0.88, 0.55) : new BABYLON.Color3(0.6, 0.5, 0.3);
  }
}
function makeRoomSwitch(room, x, y, z, ry){
  const plate = BABYLON.MeshBuilder.CreateBox('sw_plate_' + room, {width:0.16, height:0.22, depth:0.03}, scene);
  plate.position.set(x, y, z); plate.rotation.y = ry;
  const pm = mat('sw_pm_' + room); pm.diffuseColor = new BABYLON.Color3(0.32, 0.24, 0.13); pm.specularColor = new BABYLON.Color3(0.35, 0.30, 0.20); plate.material = pm;
  const lever = BABYLON.MeshBuilder.CreateBox('sw_lever_' + room, {width:0.045, height:0.10, depth:0.025}, scene);
  lever.parent = plate; lever.position.set(0, (state.lightsOn && state.lightsOn[room]) ? 0.022 : -0.022, 0.026);
  const lm = mat('sw_lm_' + room); lm.diffuseColor = new BABYLON.Color3(0.50, 0.42, 0.25); lm.specularColor = new BABYLON.Color3(0.50, 0.45, 0.30); lm.emissiveColor = new BABYLON.Color3(0.16, 0.13, 0.07); lever.material = lm;
  interactables.set('sw_plate_' + room, 'lightswitch_' + room);
  interactables.set('sw_lever_' + room, 'lightswitch_' + room);
  // The room is built at full brightness and the switch is the last thing in it,
  // so this is the moment the fittings are still exactly as designed. Put the room
  // into whichever state it was left in, on every visit.
  const cfg = LIT[room];
  const on = !!(state.lightsOn && state.lightsOn[room]);
  if (cfg && cfg.onlyOn && !on) return;      // never dim a room that was built right
  applyRoomLight(room, on);
}

// ── WINDOWS THAT ARE WINDOWS ─────────────────────────────────────────────────
// The old windows were a flat translucent plane with an emissive tint, which
// read as a glowing blue panel on the wall rather than a way out. These are
// dark glass with rain running down it and the woods beyond, plus real bars.
// Every window shows the sky from where it is, so no two panes get the same view.
// The seed comes from the window's own name when the room does not set one.
function windowSeed(nm){
  let h = 2166136261;
  for (let i = 0; i < nm.length; i++){ h ^= nm.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0) % 9973;
}

function glassTex(key, w, h, seed, moonOverride){
  const tex = new BABYLON.DynamicTexture(key, {width:w, height:h}, scene, false);
  const c = tex.getContext();
  let rs = seed || 7;
  const rnd = () => { rs = (rs * 1103515245 + 12345) & 0x7fffffff; return rs / 0x7fffffff; };

  // Night sky, brighter at the top so the pane reads as open air. How blue and how
  // bright it is changes with the pane: the moon is only on one side of the house,
  // so most windows show a sky with no moon in it at all.
  // A night sky is never black, and a pane that is black stops reading as a window
  // from outside, where there is no room light behind it. The sky keeps a floor of
  // starlight blue and a paler band down at the horizon.
  // A pane is lit by the sky and nothing else, and at twenty metres through fog a
  // dark sky is a black rectangle. This is the sky as it reads through glass: deep
  // blue, never black, with the starlight still in it.
  const skyTint = 0.90 + rnd() * 0.35;            // how much blue is in the night
  const topR = Math.round(74 * skyTint), topG = Math.round(94 * skyTint), topB = Math.round(126 * skyTint);
  const sky = c.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, 'rgb(' + topR + ',' + topG + ',' + topB + ')');
  sky.addColorStop(0.42, '#2c4060');
  sky.addColorStop(0.72, '#1c2840');
  sky.addColorStop(1, '#121a2a');
  c.fillStyle = sky; c.fillRect(0, 0, w, h);

  // the last of the light lying along the horizon, under the treeline
  const hz = c.createLinearGradient(0, h * 0.52, 0, h * 0.88);
  hz.addColorStop(0, 'rgba(96,118,152,0)');
  hz.addColorStop(0.55, 'rgba(104,128,162,0.13)');
  hz.addColorStop(1, 'rgba(88,110,142,0.04)');
  c.fillStyle = hz; c.fillRect(0, h * 0.52, w, h * 0.36);

  // stars: a few hundred pinpricks, more of them the darker the pane is
  const starCount = 40 + Math.floor(rnd() * 120);
  for (let st2 = 0; st2 < starCount; st2++) {
    const sx = rnd() * w, sy = rnd() * h * 0.78;
    const a = 0.10 + rnd() * 0.45;
    const rr = 0.5 + rnd() * 1.1;
    c.fillStyle = 'rgba(222,234,255,' + a.toFixed(2) + ')';
    c.beginPath(); c.arc(sx, sy, rr, 0, Math.PI * 2); c.fill();
  }

  // Whether this pane can see the moon at all is decided by the wall it is in.
  const moonOn = (moonOverride === undefined) ? (rnd() < 0.42) : moonOverride;

  // Cloud banding first, so the moon is not swallowed by it: on a wall that can see
  // the moon, every pane on that wall has to show it, or the facade contradicts
  // itself.
  const cloudN = moonOn ? 3 + Math.floor(rnd() * 4) : 5 + Math.floor(rnd() * 5);
  for (let cl = 0; cl < cloudN; cl++) {
    const cy = h * (0.06 + rnd() * 0.5);
    c.fillStyle = 'rgba(24,34,52,' + (0.16 + rnd() * 0.30) + ')';
    c.beginPath(); c.ellipse(rnd() * w, cy, w * (0.16 + rnd() * 0.30), h * (0.02 + rnd() * 0.045), 0, 0, Math.PI * 2); c.fill();
  }

  // The moon belongs to one side of the house, and sits in a different part of the
  // sky in each pane, because each window frames a different piece of it.
  const mx = w * (0.18 + rnd() * 0.64), my = h * (0.14 + rnd() * 0.26);
  const mr = Math.min(w, h) * (0.050 + rnd() * 0.075);
  if (moonOn) {
    const halo = c.createRadialGradient(mx, my, 0, mx, my, Math.min(w, h) * (0.55 + rnd() * 0.45));
    halo.addColorStop(0, 'rgba(210,226,248,0.60)');
    halo.addColorStop(0.16, 'rgba(170,194,226,0.32)');
    halo.addColorStop(0.42, 'rgba(130,158,198,0.15)');
    halo.addColorStop(0.72, 'rgba(104,132,176,0.06)');
    halo.addColorStop(1, 'rgba(104,132,176,0)');
    c.fillStyle = halo; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(240,246,255,0.95)';
    c.beginPath(); c.arc(mx, my, mr, 0, Math.PI * 2); c.fill();
    // the maria, offset by the seed so no two moons are identical
    c.fillStyle = 'rgba(190,204,226,0.30)';
    c.beginPath(); c.arc(mx - mr * (0.15 + rnd() * 0.3), my - mr * (0.1 + rnd() * 0.25), mr * (0.22 + rnd() * 0.18), 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(190,204,226,0.22)';
    c.beginPath(); c.arc(mx + mr * (0.2 + rnd() * 0.2), my + mr * (0.15 + rnd() * 0.2), mr * (0.12 + rnd() * 0.14), 0, Math.PI * 2); c.fill();
    // one thin cloud across it, never enough to hide it
    c.fillStyle = 'rgba(24,34,52,0.22)';
    c.beginPath(); c.ellipse(mx + (rnd() - 0.5) * w * 0.4, my + mr * 0.3, w * (0.18 + rnd() * 0.16), h * (0.012 + rnd() * 0.016), 0, 0, Math.PI * 2); c.fill();
  }

  // treeline and bare branches outside
  c.fillStyle = 'rgba(3,5,9,0.94)';
  c.beginPath(); c.moveTo(0, h);
  let tx = 0;
  while (tx < w) { tx += w * (0.04 + rnd() * 0.07); c.lineTo(tx, h * (0.80 + rnd() * 0.13)); }
  c.lineTo(w, h); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(3,5,9,0.92)';
  for (let b = 0; b < 9; b++) {
    let bx = rnd() * w, by = h * (0.92 + rnd() * 0.08);
    c.lineWidth = 1.0 + rnd() * 3.0;
    c.beginPath(); c.moveTo(bx, by);
    for (let s2 = 0; s2 < 7; s2++) { bx += (rnd() - 0.5) * w * 0.20; by -= h * (0.05 + rnd() * 0.10); c.lineTo(bx, by); }
    c.stroke();
  }

  // rain on the glass
  for (let i = 0; i < 210; i++) {
    const rx = rnd() * w, ry = rnd() * h, len = h * (0.015 + rnd() * 0.085);
    c.strokeStyle = 'rgba(196,218,244,' + (0.05 + rnd() * 0.13) + ')';
    c.lineWidth = 0.5 + rnd() * 1.2;
    c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx + (rnd() - 0.5) * 2.5, ry + len); c.stroke();
  }
  for (let i = 0; i < 90; i++) {
    const dx = rnd() * w, dy = rnd() * h, r = 0.7 + rnd() * 2.6;
    c.fillStyle = 'rgba(198,220,244,' + (0.05 + rnd() * 0.16) + ')';
    c.beginPath(); c.ellipse(dx, dy, r, r * 1.6, 0, 0, Math.PI * 2); c.fill();
  }

  // the room reflected in the pane, so it reads as glass and not a hole
  const sheen = c.createLinearGradient(0, h, w, 0);
  sheen.addColorStop(0, 'rgba(150,150,150,0)');
  sheen.addColorStop(0.46, 'rgba(150,160,175,0.05)');
  sheen.addColorStop(0.52, 'rgba(160,172,190,0.12)');
  sheen.addColorStop(0.58, 'rgba(150,160,175,0.04)');
  sheen.addColorStop(1, 'rgba(150,150,150,0)');
  c.fillStyle = sheen; c.fillRect(0, 0, w, h);

  const eg = c.createRadialGradient(w/2, h/2, Math.min(w,h) * 0.30, w/2, h/2, Math.max(w,h) * 0.68);
  eg.addColorStop(0, 'rgba(0,0,0,0)'); eg.addColorStop(1, 'rgba(6,9,14,0.55)');
  c.fillStyle = eg; c.fillRect(0, 0, w, h);
  tex.update();
  return tex;
}

function glassMat(key, texKey, w, h, seed, glow, moonOn){
  const m = mat(key);
  m.diffuseTexture = glassTex(texKey, w, h, seed, moonOn);
  m.emissiveTexture = m.diffuseTexture;
  const g = (glow === undefined) ? 0.46 : glow;
  m.emissiveColor = new BABYLON.Color3(g * 0.92, g * 0.98, g * 1.10);
  m.specularColor = new BABYLON.Color3(0.12, 0.13, 0.16);
  m.specularPower = 110;
  m.backFaceCulling = false;
  m.alpha = 1;
  return m;
}

function makeWindow(name, x, y, z, rotY, w, h, opts){
  opts = opts || {};
  const root = new BABYLON.TransformNode(name + '_root', scene);
  root.position.set(x, y, z);
  root.rotation.y = rotY || 0;

  // the wall planes cannot be cut, so the opening is built out into the room:
  // a dark reveal tunnel, an architrave around its face, and a projecting sill.
  const DEEP = opts.deep || 0.13;
  const jm = mat(name + '_jambM');
  jm.diffuseColor = new BABYLON.Color3(0.115, 0.088, 0.058);
  const tm = mat(name + '_trimM');
  tm.diffuseColor = new BABYLON.Color3(0.205, 0.150, 0.095);
  tm.specularColor = new BABYLON.Color3(0.05, 0.04, 0.03);
  const barM = mat(name + '_barM');
  barM.diffuseColor = new BABYLON.Color3(0.145, 0.100, 0.062);

  const glass = BABYLON.MeshBuilder.CreatePlane(name + '_glass', {width:w, height:h}, scene);
  glass.parent = root; glass.position.z = 0.012;
  // Which side of the house this pane is in decides whether the moon is in the sky
  // it shows. Two windows in the same wall must agree, or the facade contradicts
  // itself; the position of the moon within each pane still differs, because each
  // window frames a different piece of the same sky.
  const facing = Math.round(Math.atan2(Math.sin(rotY || 0), Math.cos(rotY || 0)) / (Math.PI/2));
  const side = ((facing % 4) + 4) % 4;
  const moonHere = (opts.moon === undefined) ? (side === 0 || side === 3) : !!opts.moon;
  glass.material = glassMat(name + '_glassM', name + '_glassTex',
    opts.tw || 320, opts.th || 400,
    (opts.seed === undefined ? windowSeed(name) : opts.seed),
    opts.glow === undefined ? 0.62 : opts.glow, moonHere);

  const cols = opts.cols || 2, rows = opts.rows || 3;
  const bt = 0.034;
  for (let i = 1; i < cols; i++) {
    const b = BABYLON.MeshBuilder.CreateBox(name + '_bv' + i, {width:bt, height:h, depth:0.038}, scene);
    b.parent = root; b.position.set(-w/2 + (w/cols)*i, 0, 0.042); b.material = barM;
  }
  for (let j = 1; j < rows; j++) {
    const b = BABYLON.MeshBuilder.CreateBox(name + '_bh' + j, {width:w, height:bt, depth:0.038}, scene);
    b.parent = root; b.position.set(0, -h/2 + (h/rows)*j, 0.042); b.material = barM;
  }

  const t = 0.038;
  const jamb = (nm, ww, hh, px, py) => {
    const b = BABYLON.MeshBuilder.CreateBox(nm, {width:ww, height:hh, depth:DEEP}, scene);
    b.parent = root; b.position.set(px, py, 0.012 + DEEP/2); b.material = jm; return b;
  };
  jamb(name+'_jambL', t, h + t*2, -w/2 - t/2, 0);
  jamb(name+'_jambR', t, h + t*2,  w/2 + t/2, 0);
  jamb(name+'_jambT', w + t*2, t, 0,  h/2 + t/2);
  jamb(name+'_jambB', w + t*2, t, 0, -h/2 - t/2);

  const A = 0.075, fz = 0.012 + DEEP + 0.025;
  const arch = (nm, ww, hh, px, py) => {
    const b = BABYLON.MeshBuilder.CreateBox(nm, {width:ww, height:hh, depth:0.05}, scene);
    b.parent = root; b.position.set(px, py, fz); b.material = tm; return b;
  };
  arch(name+'_archL', A, h + t*2 + A*2, -w/2 - t - A/2, 0);
  arch(name+'_archR', A, h + t*2 + A*2,  w/2 + t + A/2, 0);
  arch(name+'_archT', w + t*2 + A*2, A, 0,  h/2 + t + A/2);

  const sill = BABYLON.MeshBuilder.CreateBox(name + '_sill', {width:w + t*2 + A*2 + 0.12, height:0.055, depth:0.24}, scene);
  sill.parent = root; sill.position.set(0, -h/2 - t - 0.022, fz + 0.09); sill.material = tm;
  return root;
}

function makeGlazing(name, x, y, z, rotY, w, h, cols, rows, colour){
  const bm = mat(name + '_barM');
  const cc = colour || [0.10, 0.07, 0.045];
  bm.diffuseColor = new BABYLON.Color3(cc[0], cc[1], cc[2]);
  const root = new BABYLON.TransformNode(name + '_root', scene);
  root.position.set(x, y, z); root.rotation.y = rotY || 0;
  const thick = 0.038, depth = 0.055;
  for (let i = 1; i < cols; i++) {
    const bx = -w/2 + (w/cols) * i;
    const bar = BABYLON.MeshBuilder.CreateBox(name + '_v' + i, {width:thick, height:h, depth:depth}, scene);
    bar.parent = root; bar.position.set(bx, 0, 0.025); bar.material = bm;
  }
  for (let j = 1; j < rows; j++) {
    const by = -h/2 + (h/rows) * j;
    const bar = BABYLON.MeshBuilder.CreateBox(name + '_h' + j, {width:w, height:thick, depth:depth}, scene);
    bar.parent = root; bar.position.set(0, by, 0.025); bar.material = bm;
  }
  return root;
}

// ── the broken bird ─────────────────────────────────────────────────────────
// A starling on the library boards with a wing that bends where there is no
// joint. It drags itself in a slow circle, and it stops when you get close,
// which is worse than if it kept going. The loose feathers are placed in world
// space, not parented: they stay where they fell while the bird moves on.
function makeBrokenBird(name,x,z,rotY){
  const node=new BABYLON.TransformNode(name,scene); node.position.set(x,0.072,z); node.rotation.y=rotY;
  node.scaling.set(1.25,1.25,1.25);   // a big pigeon, so it still reads from across the room
  // Plates, not spheres. From above — which is how you look at a floor — a bird
  // reads by its outline: a long teardrop, a tail fan, a pointed head, and two
  // flat wing plates with straight feather edges. Rounded blobs read as a pile.
  const bodyM =_m(name+'_m',0.235,0.222,0.200,[0.026,0.024,0.021]); bodyM.specularColor=new BABYLON.Color3(0.30,0.29,0.26); bodyM.specularPower=30;
  const breastM=_m(name+'_bm',0.560,0.530,0.470,[0.038,0.035,0.029]); breastM.specularColor=new BABYLON.Color3(0.12,0.11,0.10);
  const wingM =_m(name+'_wm',0.215,0.200,0.180,[0.020,0.019,0.016]); wingM.specularColor=new BABYLON.Color3(0.36,0.34,0.30); wingM.specularPower=44;
  const barM  =_m(name+'_barm',0.105,0.098,0.088,[0.012,0.011,0.010]);
  const beakM =_m(name+'_km',0.190,0.155,0.085,[0.020,0.016,0.008]);
  const eyeM  =_m(name+'_em',0.900,0.870,0.720,[0.90,0.84,0.66]);      // bright, dry, never blinks
  const sockM =_m(name+'_sm',0.030,0.026,0.022);

  // body: a teardrop, wide at the shoulder and drawn down to the tail
  const body=BABYLON.MeshBuilder.CreateSphere(name+'_body',{diameter:0.140,segments:14},scene);
  body.parent=node; body.scaling.set(0.85,0.74,1.85); body.material=bodyM;
  const breast=BABYLON.MeshBuilder.CreateSphere(name+'_breast',{diameter:0.115,segments:12},scene);
  breast.parent=node; breast.position.set(0,0.004,0.048); breast.scaling.set(0.88,0.72,1.10); breast.material=breastM;
  // neck and head, carried forward so the front end is unmistakable
  const neck=BABYLON.MeshBuilder.CreateCylinder(name+'_neck',{diameterTop:0.052,diameterBottom:0.075,height:0.055,tessellation:10},scene);
  neck.parent=node; neck.position.set(0,0.088,0.098); neck.rotation.x=0.75; neck.material=bodyM;
  const hd=BABYLON.MeshBuilder.CreateSphere(name+'_head',{diameter:0.088,segments:12},scene);
  hd.parent=node; hd.position.set(0,0.122,0.138); hd.scaling.set(1.06,1.02,1.14); hd.material=bodyM;
  const beak=BABYLON.MeshBuilder.CreateCylinder(name+'_beak',{diameterBottom:0.024,diameterTop:0.0015,height:0.075,tessellation:6},scene);
  beak.parent=node; beak.position.set(0,0.114,0.204); beak.rotation.x=Math.PI/2; beak.material=beakM;
  for(const s of [-1,1]){
    const e=BABYLON.MeshBuilder.CreateSphere(name+'_ey'+(s<0?'L':'R'),{diameter:0.015,segments:6},scene);
    e.parent=node; e.position.set(s*0.030,0.128,0.150); e.material=(s>0?eyeM:sockM);   // one eye gone
  }
  // folded left wing: one flat plate along the flank, straight leading edge
  const wl=BABYLON.MeshBuilder.CreateBox(name+'_wl',{width:0.026,height:0.026,depth:0.200},scene);
  wl.parent=node; wl.position.set(-0.050,0.068,-0.020); wl.rotation.z=0.10; wl.rotation.x=0.05; wl.material=wingM;
  const wlb=BABYLON.MeshBuilder.CreateBox(name+'_wlb',{width:0.030,height:0.006,depth:0.150},scene);
  wlb.parent=node; wlb.position.set(-0.050,0.055,-0.030); wlb.rotation.z=0.10; wlb.material=barM;
  // the broken one: a flat plate lifted at an angle no wing lifts to, then
  // doubled back on itself and down, primaries trailing on the boards
  const wr1=BABYLON.MeshBuilder.CreateBox(name+'_wr1',{width:0.150,height:0.020,depth:0.080},scene);
  wr1.parent=node; wr1.position.set(0.076,0.092,0.004); wr1.rotation.z=0.60; wr1.rotation.y=0.10; wr1.material=wingM;
  const wr2=BABYLON.MeshBuilder.CreateBox(name+'_wr2',{width:0.085,height:0.016,depth:0.175},scene);
  wr2.parent=node; wr2.position.set(0.140,0.028,-0.042); wr2.rotation.y=0.78; wr2.rotation.z=-0.26; wr2.material=wingM;
  const tips=[];
  for(let i=0;i<2;i++){
    const p=BABYLON.MeshBuilder.CreateBox(name+'_prim'+i,{width:0.030,height:0.008,depth:0.115},scene);
    p.parent=node; p.position.set(0.150+i*0.014,0.011,-0.156-i*0.010); p.rotation.y=0.30-i*0.12; p.material=barM; tips.push(p);
  }
  // tail: four flat feathers in a fan, one bent up out of it
  for(let i=0;i<4;i++){
    const tf=BABYLON.MeshBuilder.CreateBox(name+'_tail'+i,{width:0.030,height:0.007,depth:0.195},scene);
    tf.parent=node; tf.position.set((i-1.5)*0.020,0.050,-0.185); tf.rotation.y=(i-1.5)*0.15; tf.rotation.x=(i===3?-0.60:0.06); tf.material=wingM;
  }
  // legs curled under it, feet closed
  for(const s of [-1,1]){
    const leg=BABYLON.MeshBuilder.CreateCylinder(name+'_leg'+(s<0?'L':'R'),{diameter:0.008,height:0.055,tessellation:5},scene);
    leg.parent=node; leg.position.set(s*0.026,0.022,-0.024); leg.rotation.x=1.25; leg.material=beakM;
    const toe=BABYLON.MeshBuilder.CreateCylinder(name+'_toe'+(s<0?'L':'R'),{diameter:0.006,height:0.036,tessellation:4},scene);
    toe.parent=node; toe.position.set(s*0.026,0.008,0.002); toe.rotation.x=0.35; toe.material=beakM;
  }
  // A bird on the boards is a 25cm target and a thumb is not a laser. This
  // invisible sphere is the thing you actually hit; visibility 0 keeps it out
  // of the render but leaves it pickable.
  const proxy=BABYLON.MeshBuilder.CreateSphere(name+'_hit',{diameter:0.44,segments:6},scene);
  proxy.parent=node; proxy.position.set(0.05,0.04,0.01); proxy.visibility=0; proxy.isPickable=true;
  interactables.set(name+'_hit','brokenbird');
  interactables.set(name+'_body','brokenbird');
  interactables.set(name+'_head','brokenbird');
  interactables.set(name+'_wr1','brokenbird');
  // feathers that came off it, lying where they fell
  const featherCols=[[0.34,0.32,0.29],[0.48,0.45,0.39],[0.18,0.17,0.15]];
  for(let i=0;i<8;i++){
    const fm=_m(name+'_fm'+i,featherCols[i%3][0],featherCols[i%3][1],featherCols[i%3][2],[0.025,0.023,0.020]);
    const f=BABYLON.MeshBuilder.CreateBox(name+'_fth'+i,{width:0.020,height:0.003,depth:0.080},scene);
    const ang=i/8*Math.PI*2+(i%3)*0.4, rad=0.17+((i*37)%9)*0.040;
    f.position.set(x+Math.cos(ang)*rad, 0.004, z+Math.sin(ang)*rad);
    f.rotation.y=ang*1.7; f.material=fm; f.isPickable=false;
  }
  const x0=x, z0=z, baseRot=rotY;
  let a=0, limp=0, twitch=2.2;
  elAnim(node,(dt,t)=>{
    const cam=scene.activeCamera;
    const near=cam ? BABYLON.Vector3.Distance(cam.position,node.position)<2.4 : false;
    if(!near){
      // it drags itself round a circle it will never leave
      a+=dt*0.55; limp+=dt;
      node.position.x=x0+Math.cos(a)*0.17;
      node.position.z=z0+Math.sin(a)*0.17;
      node.rotation.y=baseRot-a;
      node.position.y=0.072+Math.abs(Math.sin(limp*2.4))*0.009;
    } else {
      node.rotation.y=baseRot-a;   // stopped dead, facing where it stopped
    }
    // the head ticks round in steps, like the clock's stopped minute hand
    const step=Math.floor(t/0.9)%4;
    hd.rotation.y += ((near?0.62:[-0.55,-0.18,0.28,0.64][step])-hd.rotation.y)*Math.min(1,dt*9);
    hd.rotation.z=Math.sin(t*0.7)*0.07;
    // the broken wing twitches and settles
    twitch+=dt;
    if(twitch>2.6){ twitch=0; wr2.rotation.z=-0.26-0.32; }
    wr2.rotation.z+= (-0.26-wr2.rotation.z)*Math.min(1,dt*3.5);
    tips.forEach((p,i)=>{ p.rotation.y=0.30-i*0.12+Math.sin(t*1.3+i)*0.05; });
  });
  return node;
}

// ── crystals ────────────────────────────────────────────────────────────────
// Clusters of quartz growing out of the cellar floor, the way they do in a room
// that has been damp for two hundred years. Each crystal is a prism with its own
// pyramid tip, tilted off the vertical, and every cluster is merged down to one
// mesh per colour so a corner full of them costs three draws, not forty.
// No lights: a small emissive so they catch what little there is.
const CRYSTAL_COLOURS = {
  amethyst: { d:[0.30,0.16,0.42], e:[0.10,0.05,0.16] },
  quartz:   { d:[0.52,0.53,0.50], e:[0.11,0.11,0.11] },
  smoke:    { d:[0.17,0.15,0.16], e:[0.05,0.05,0.05] },
  green:    { d:[0.16,0.32,0.22], e:[0.05,0.13,0.07] }
};

function crystalMat(kind){
  const spec = CRYSTAL_COLOURS[kind] || CRYSTAL_COLOURS.quartz;
  const m = mat('crystal_' + kind + 'M');
  m.diffuseColor  = new BABYLON.Color3(spec.d[0], spec.d[1], spec.d[2]);
  m.emissiveColor = new BABYLON.Color3(spec.e[0], spec.e[1], spec.e[2]);
  m.specularColor = new BABYLON.Color3(0.55, 0.55, 0.60);
  m.specularPower = 96;
  m.backFaceCulling = false;
  return m;
}

function makeCrystalCluster(name, x, z, opts){
  const o = Object.assign({n:9, size:1, mix:'amethyst', rot:0, base:0.02, seed:7, y:null}, opts || {});
  let s = o.seed;
  const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };

  const palettes = {
    amethyst: ['amethyst','amethyst','amethyst','quartz','smoke'],
    quartz:   ['quartz','quartz','quartz','smoke'],
    mixed:    ['amethyst','quartz','green','smoke','quartz'],
    green:    ['green','green','smoke','quartz']
  };
  const pal = palettes[o.mix] || palettes.amethyst;
  const buckets = {};
  const floorY = (o.y === null) ? 0.02 : o.y;

  // the lump they are growing out of
  const rockM = mat('crystal_rockM');
  rockM.diffuseColor = new BABYLON.Color3(0.13, 0.11, 0.10);
  const rock = BABYLON.MeshBuilder.CreateSphere(name + '_rock', {diameter: 0.34 * o.size, segments: 8}, scene);
  rock.position.set(x, floorY + 0.02 * o.size, z);
  rock.scaling.set(1.15, 0.55, 1.0);
  rock.rotation.y = o.rot;
  rock.material = rockM;
  rock.isPickable = !!o.key;
  if (o.key) interactables.set(rock.name, o.key);

  for (let i = 0; i < o.n; i++){
    const kind = pal[Math.floor(rnd() * pal.length)];
    const ang = rnd() * Math.PI * 2;
    const rad = rnd() * 0.15 * o.size;
    const h = (0.14 + rnd() * 0.40) * o.size * (i === 0 ? 1.35 : 1);
    const d = (0.045 + rnd() * 0.055) * o.size * (i === 0 ? 1.3 : 1);
    const bx = x + Math.cos(ang) * rad;
    const bz = z + Math.sin(ang) * rad;
    const tiltA = (rnd() - 0.5) * 0.9;
    const tiltD = rnd() * Math.PI * 2;

    const body = BABYLON.MeshBuilder.CreateCylinder(name + '_c' + i, {
      diameterTop: d * 0.92, diameterBottom: d * 1.12,
      height: h * 0.74, tessellation: 6
    }, scene);
    const tip = BABYLON.MeshBuilder.CreateCylinder(name + '_t' + i, {
      diameterTop: 0, diameterBottom: d * 0.92, height: h * 0.30, tessellation: 6
    }, scene);

    const pivot = new BABYLON.Vector3(bx, floorY, bz);
    // tip sits on the body before the tilt, then both get the same rotation
    body.position.set(0, h * 0.37, 0);
    tip.position.set(0, h * 0.74 + h * 0.15, 0);
    body.rotation.set(Math.cos(tiltD) * tiltA, rnd() * Math.PI, Math.sin(tiltD) * tiltA);
    tip.rotation.copyFrom(body.rotation);

    [body, tip].forEach(m => {
      m.bakeCurrentTransformIntoVertices();
      m.position.set(pivot.x, pivot.y, pivot.z);
      m.isPickable = false;
    });

    const merged = BABYLON.Mesh.MergeMeshes([body, tip], true, true, undefined, false, false);
    if (!merged) continue;
    merged.name = name + '_x' + i;
    (buckets[kind] = buckets[kind] || []).push(merged);
  }

  Object.keys(buckets).forEach(kind => {
    const one = BABYLON.Mesh.MergeMeshes(buckets[kind], true, true, undefined, false, false);
    if (!one) return;
    one.name = name + '_' + kind;
    one.material = crystalMat(kind);
    one.isPickable = !!o.key;
    if (o.key) interactables.set(one.name, o.key);
  });

  return rock;
}

// ── animal skeletons ────────────────────────────────────────────────────────
// Wire-mounted specimens: a quadruped, a fish and a bird, built from vertebrae,
// ribs and long bones rather than sculpted as one lump. Each animal is merged to
// a single mesh, so a whole skeleton is one draw.
function boneShared(){
  let m = scene.getMaterialByName('boneSharedM');
  if (m) return m;
  m = mat('boneSharedM');
  m.diffuseColor  = new BABYLON.Color3(0.58, 0.545, 0.45);
  m.emissiveColor = new BABYLON.Color3(0.085, 0.080, 0.066);
  m.specularColor = new BABYLON.Color3(0.10, 0.10, 0.09);
  return m;
}

function boneSeg(nm, a, b, r){
  const len = BABYLON.Vector3.Distance(a, b);
  if (len < 1e-4) return null;
  const m = BABYLON.MeshBuilder.CreateCylinder(nm, {diameterTop:r*2, diameterBottom:r*2, height:len, tessellation:5}, scene);
  m.position.set((a.x+b.x)/2, (a.y+b.y)/2, (a.z+b.z)/2);
  const dir = b.subtract(a).normalize();
  const axis = BABYLON.Vector3.Cross(BABYLON.Axis.Y, dir);
  const ang = Math.acos(Math.max(-1, Math.min(1, BABYLON.Vector3.Dot(BABYLON.Axis.Y, dir))));
  if (axis.lengthSquared() > 1e-6) m.rotationQuaternion = BABYLON.Quaternion.RotationAxis(axis.normalize(), ang);
  else if (ang > 1) m.rotationQuaternion = BABYLON.Quaternion.RotationAxis(BABYLON.Axis.X, Math.PI);
  return m;
}

function boneBall(nm, p, r){
  const m = BABYLON.MeshBuilder.CreateSphere(nm, {diameter:r*2, segments:6}, scene);
  m.position.copyFrom(p);
  return m;
}

function skeletonQuadruped(nm, s){
  const P = [];
  const V = (x,y,z) => new BABYLON.Vector3(x*s, y*s, z*s);
  // spine
  for (let i=0;i<11;i++){
    const z = -0.20 + i*0.038, y = 0.215 + Math.sin(i/10*Math.PI)*0.014;
    const v = BABYLON.MeshBuilder.CreateBox(nm+'_v'+i, {size:0.026*s}, scene);
    v.position.copyFrom(V(0,y,z)); P.push(v);
  }
  // ribs, two segments a side so they bow
  for (let i=0;i<5;i++){
    const z = -0.14 + i*0.05;
    [-1,1].forEach(sd => {
      P.push(boneSeg(nm+'_ra'+i+sd, V(0,0.215,z), V(sd*0.064,0.150,z-0.006), 0.0055*s));
      P.push(boneSeg(nm+'_rb'+i+sd, V(sd*0.064,0.150,z-0.006), V(sd*0.038,0.092,z-0.014), 0.005*s));
    });
  }
  // shoulder blades and pelvis
  [-1,1].forEach(sd => {
    const bl = BABYLON.MeshBuilder.CreateBox(nm+'_blade'+sd, {width:0.016*s, height:0.05*s, depth:0.055*s}, scene);
    bl.position.copyFrom(V(sd*0.048, 0.185, 0.115)); bl.rotation.z = sd*0.25; P.push(bl);
  });
  const pel = BABYLON.MeshBuilder.CreateBox(nm+'_pelvis', {width:0.075*s, height:0.035*s, depth:0.05*s}, scene);
  pel.position.copyFrom(V(0,0.205,-0.205)); P.push(pel);
  // skull, snout, jaw
  const sk = BABYLON.MeshBuilder.CreateBox(nm+'_skull', {width:0.048*s, height:0.044*s, depth:0.058*s}, scene);
  sk.position.copyFrom(V(0,0.222,0.248)); P.push(sk);
  const sn = BABYLON.MeshBuilder.CreateCylinder(nm+'_snout', {diameterTop:0.018*s, diameterBottom:0.034*s, height:0.048*s, tessellation:5}, scene);
  sn.rotation.x = Math.PI/2; sn.position.copyFrom(V(0,0.214,0.292)); P.push(sn);
  const jw = BABYLON.MeshBuilder.CreateBox(nm+'_jaw', {width:0.032*s, height:0.010*s, depth:0.072*s}, scene);
  jw.position.copyFrom(V(0,0.196,0.272)); P.push(jw);
  // four legs, three bones and a foot each
  [[0.052,0.132],[ -0.052,0.132],[0.052,-0.168],[-0.052,-0.168]].forEach(([lx,lz],li) => {
    const hip = V(lx, 0.200, lz), knee = V(lx*1.15, 0.105, lz + (li<2?0.020:-0.016)), ankle = V(lx*1.05, 0.030, lz + (li<2?0.004:-0.004));
    P.push(boneSeg(nm+'_l'+li+'a', hip, knee, 0.0065*s));
    P.push(boneSeg(nm+'_l'+li+'b', knee, ankle, 0.0052*s));
    P.push(boneBall(nm+'_l'+li+'k', knee, 0.0085*s));
    P.push(boneBall(nm+'_l'+li+'h', hip, 0.009*s));
    const foot = BABYLON.MeshBuilder.CreateBox(nm+'_l'+li+'f', {width:0.020*s, height:0.010*s, depth:0.040*s}, scene);
    foot.position.copyFrom(V(lx*1.05, 0.010, lz + (li<2?0.014:-0.014))); P.push(foot);
  });
  // tail
  for (let i=0;i<6;i++){
    const z = -0.225 - i*0.030, y = 0.205 + i*0.012;
    const v = BABYLON.MeshBuilder.CreateBox(nm+'_t'+i, {size:(0.020 - i*0.002)*s}, scene);
    v.position.copyFrom(V(0,y,z)); P.push(v);
  }
  return P;
}

function skeletonFish(nm, s){
  const P = [];
  const V = (x,y,z) => new BABYLON.Vector3(x*s, y*s, z*s);
  // spine along x, head at +x, lying flat
  for (let i=0;i<16;i++){
    const x = -0.17 + i*0.023;
    const v = BABYLON.MeshBuilder.CreateBox(nm+'_v'+i, {width:0.014*s, height:0.020*s, depth:0.030*s}, scene);
    v.position.copyFrom(V(x, 0.012, 0)); P.push(v);
  }
  // ribs sweeping back and out
  for (let i=0;i<9;i++){
    const x = -0.10 + i*0.028;
    [-1,1].forEach(sd => {
      P.push(boneSeg(nm+'_r'+i+sd, V(x,0.012,0), V(x-0.030, 0.008, sd*0.030), 0.0035*s));
      P.push(boneSeg(nm+'_r2'+i+sd, V(x-0.030,0.008,sd*0.030), V(x-0.052, 0.004, sd*0.044), 0.0030*s));
    });
  }
  // skull and jaw
  const sk = BABYLON.MeshBuilder.CreateCylinder(nm+'_skull', {diameterTop:0.020*s, diameterBottom:0.060*s, height:0.070*s, tessellation:6}, scene);
  sk.rotation.z = -Math.PI/2; sk.position.copyFrom(V(0.215, 0.014, 0)); P.push(sk);
  [-1,1].forEach(sd => {
    const jw = BABYLON.MeshBuilder.CreateBox(nm+'_jaw'+sd, {width:0.060*s, height:0.008*s, depth:0.014*s}, scene);
    jw.position.copyFrom(V(0.185, 0.006, sd*0.020)); P.push(jw);
  });
  const eye = boneBall(nm+'_eye', V(0.196, 0.026, 0.030), 0.011*s); P.push(eye);
  // tail fin, two fans
  [-1,1].forEach(sd => {
    const fin = BABYLON.MeshBuilder.CreateBox(nm+'_fin'+sd, {width:0.055*s, height:0.006*s, depth:0.030*s}, scene);
    fin.position.copyFrom(V(-0.205, 0.010, sd*0.028)); fin.rotation.y = sd*0.5; P.push(fin);
  });
  const fin2 = BABYLON.MeshBuilder.CreateBox(nm+'_finTop', {width:0.048*s, height:0.006*s, depth:0.024*s}, scene);
  fin2.position.copyFrom(V(-0.060, 0.038, 0)); P.push(fin2);
  return P;
}

function skeletonBird(nm, s){
  const P = [];
  const V = (x,y,z) => new BABYLON.Vector3(x*s, y*s, z*s);
  for (let i=0;i<8;i++){
    const z = -0.055 + i*0.017, y = 0.135 + Math.sin(i/7*Math.PI)*0.020;
    const v = BABYLON.MeshBuilder.CreateBox(nm+'_v'+i, {size:0.012*s}, scene);
    v.position.copyFrom(V(0,y,z)); P.push(v);
  }
  // ribs
  for (let i=0;i<3;i++){
    const z = -0.030 + i*0.022;
    [-1,1].forEach(sd => {
      P.push(boneSeg(nm+'_r'+i+sd, V(0,0.150,z), V(sd*0.030,0.120,z-0.006), 0.0030*s));
    });
  }
  // wishbone
  [-1,1].forEach(sd => {
    P.push(boneSeg(nm+'_wish'+sd, V(0,0.148,0.052), V(sd*0.026,0.108,0.020), 0.0035*s));
  });
  // skull and beak
  const sk = boneBall(nm+'_skull', V(0,0.180,0.070), 0.022*s); P.push(sk);
  const bk = BABYLON.MeshBuilder.CreateCylinder(nm+'_beak', {diameterTop:0, diameterBottom:0.020*s, height:0.045*s, tessellation:5}, scene);
  bk.rotation.x = Math.PI/2; bk.position.copyFrom(V(0,0.178,0.104)); P.push(bk);
  // folded wings
  [-1,1].forEach(sd => {
    P.push(boneSeg(nm+'_wa'+sd, V(sd*0.030,0.148,0.030), V(sd*0.052,0.120,-0.010), 0.0045*s));
    P.push(boneSeg(nm+'_wb'+sd, V(sd*0.052,0.120,-0.010), V(sd*0.040,0.100,-0.060), 0.0035*s));
    P.push(boneBall(nm+'_wj'+sd, V(sd*0.052,0.120,-0.010), 0.006*s));
  });
  // legs and feet
  [-1,1].forEach(sd => {
    P.push(boneSeg(nm+'_la'+sd, V(sd*0.018,0.100,-0.020), V(sd*0.024,0.055,0.004), 0.0045*s));
    P.push(boneSeg(nm+'_lb'+sd, V(sd*0.024,0.055,0.004), V(sd*0.022,0.006,0.000), 0.0035*s));
    const ft = BABYLON.MeshBuilder.CreateBox(nm+'_ft'+sd, {width:0.026*s, height:0.006*s, depth:0.030*s}, scene);
    ft.position.copyFrom(V(sd*0.022,0.004,0.010)); P.push(ft);
  });
  // tail feathers
  [-1,1].forEach(sd => {
    const tf = BABYLON.MeshBuilder.CreateBox(nm+'_tf'+sd, {width:0.012*s, height:0.006*s, depth:0.070*s}, scene);
    tf.position.copyFrom(V(sd*0.014,0.120,-0.095)); tf.rotation.x = -0.35; tf.rotation.y = sd*0.18; P.push(tf);
  });
  return P;
}

// Build one animal and merge it to a single mesh.
function makeSkeleton(nm, kind, x, y, z, opts){
  const o = Object.assign({s:1, rotY:0, tiltX:0, tiltZ:0, key:null}, opts || {});
  let parts;
  if (kind === 'fish') parts = skeletonFish(nm, o.s);
  else if (kind === 'bird') parts = skeletonBird(nm, o.s);
  else parts = skeletonQuadruped(nm, o.s);
  parts = parts.filter(Boolean);
  parts.forEach(m => { m.bakeCurrentTransformIntoVertices(); m.isPickable = false; });
  const one = BABYLON.Mesh.MergeMeshes(parts, true, true, undefined, false, false);
  if (!one) return null;
  one.name = nm;
  one.material = boneShared();
  one.position.set(x, y, z);
  one.rotation.set(o.tiltX, o.rotY, o.tiltZ);
  one.isPickable = !!o.key;
  if (o.key) interactables.set(nm, o.key);
  return one;
}

// The wire a specimen hangs from: from the ceiling to the scruff.
function specimenWire(nm, x, z, topY, botY){
  const len = Math.max(0.02, topY - botY);
  const w = BABYLON.MeshBuilder.CreateCylinder(nm, {diameter:0.008, height:len, tessellation:4}, scene);
  w.position.set(x, (topY+botY)/2, z);
  const wm = mat(nm + '_m');
  wm.diffuseColor = new BABYLON.Color3(0.22, 0.21, 0.19);
  w.material = wm;
  w.isPickable = false;
  return w;
}

// ── large mirrors ───────────────────────────────────────────────────────────
// A wall mirror with no real reflection, because a live reflection per mirror
// costs a render target each. What sells it is the glass itself: a cold gradient
// with a pale smear where a window would fall, the edges darkened, and a specular
// so it takes the room's light. Cracked ones carry the cracks in the glass.
function mirrorGlassTex(name, opts){
  const o = Object.assign({cracked:false, seed:3}, opts || {});
  const W = 256, H = 512;
  const dt = new BABYLON.DynamicTexture(name, {width:W, height:H}, scene, false);
  const c = dt.getContext();
  let st = o.seed * 7919 + 13;
  const rnd = () => { st = (Math.imul(st, 1664525) + 1013904223) >>> 0; return st / 4294967296; };

  const g = c.createLinearGradient(0,0,0,H);
  g.addColorStop(0, '#080c10'); g.addColorStop(0.42, '#101820'); g.addColorStop(1, '#1b252d');
  c.fillStyle = g; c.fillRect(0,0,W,H);

  // the pale smear of a window that is not in this room
  c.fillStyle = 'rgba(150,172,186,0.10)';
  c.fillRect(W*0.52, H*0.16, W*0.17, H*0.46);
  c.fillStyle = 'rgba(150,172,186,0.06)';
  c.fillRect(W*0.24, H*0.30, W*0.10, H*0.34);

  for (let i=0;i<10;i++){
    const x = rnd()*W, y = rnd()*H, r = 20 + rnd()*70;
    const rg = c.createRadialGradient(x,y,0,x,y,r);
    rg.addColorStop(0,'rgba(200,212,222,0.045)'); rg.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle = rg; c.beginPath(); c.arc(x,y,r,0,6.29); c.fill();
  }

  // tarnish creeping in from the edges, worst at the bottom
  const vg = c.createRadialGradient(W/2, H*0.46, H*0.16, W/2, H*0.52, H*0.78);
  vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(0.7,'rgba(4,6,8,0.30)'); vg.addColorStop(1,'rgba(2,3,4,0.72)');
  c.fillStyle = vg; c.fillRect(0,0,W,H);

  if (o.cracked){
    const cx = W*(0.30 + rnd()*0.40), cy = H*(0.28 + rnd()*0.34);
    c.strokeStyle = 'rgba(226,236,244,0.62)'; c.lineCap = 'round';
    const spokes = 8 + Math.floor(rnd()*4);
    for (let i=0;i<spokes;i++){
      const a = (i/spokes)*6.283 + (rnd()-0.5)*0.5;
      let x = cx, y = cy, len = 30 + rnd()*140, seg = 5;
      c.lineWidth = 1.6 + rnd()*1.1;
      c.beginPath(); c.moveTo(x,y);
      for (let s=0;s<seg;s++){
        x += Math.cos(a + (rnd()-0.5)*0.5) * (len/seg);
        y += Math.sin(a + (rnd()-0.5)*0.5) * (len/seg);
        c.lineTo(x,y);
      }
      c.stroke();
    }
    c.strokeStyle = 'rgba(210,224,234,0.40)'; c.lineWidth = 1.2;
    for (let r=1;r<=2;r++){
      c.beginPath();
      for (let i=0;i<=spokes;i++){
        const a = (i/spokes)*6.283;
        const rr = r*34 + (rnd()-0.5)*16;
        const x = cx + Math.cos(a)*rr, y = cy + Math.sin(a)*rr;
        if (i===0) c.moveTo(x,y); else c.lineTo(x,y);
      }
      c.stroke();
    }
    // the struck point, gone white
    const bg = c.createRadialGradient(cx,cy,0,cx,cy,22);
    bg.addColorStop(0,'rgba(240,248,255,0.55)'); bg.addColorStop(1,'rgba(240,248,255,0)');
    c.fillStyle = bg; c.beginPath(); c.arc(cx,cy,22,0,6.29); c.fill();
  }

  dt.update();
  return dt;
}

// Cracks on their own, on nothing: the overlay that appears when the glass goes.
function crackOverlayTex(name, seed){
  const W = 256, H = 512;
  const dt = new BABYLON.DynamicTexture(name, {width:W, height:H}, scene, false);
  dt.hasAlpha = true;
  const c = dt.getContext();
  let st = seed * 104729 + 7;
  const rnd = () => { st = (Math.imul(st, 1664525) + 1013904223) >>> 0; return st / 4294967296; };
  c.clearRect(0,0,W,H);

  const cx = W*(0.34 + rnd()*0.32), cy = H*(0.30 + rnd()*0.30);
  const spokes = 9 + Math.floor(rnd()*4);
  c.lineCap = 'round';
  for (let i=0;i<spokes;i++){
    const a = (i/spokes)*6.283 + (rnd()-0.5)*0.45;
    let x = cx, y = cy;
    const len = 60 + rnd()*230, seg = 6;
    c.strokeStyle = 'rgba(232,242,250,' + (0.55 + rnd()*0.35).toFixed(2) + ')';
    c.lineWidth = 1.3 + rnd()*1.4;
    c.beginPath(); c.moveTo(x,y);
    for (let s=0;s<seg;s++){
      x += Math.cos(a + (rnd()-0.5)*0.55) * (len/seg);
      y += Math.sin(a + (rnd()-0.5)*0.55) * (len/seg);
      c.lineTo(x,y);
    }
    c.stroke();
  }
  c.strokeStyle = 'rgba(206,222,236,0.42)'; c.lineWidth = 1.1;
  for (let r=1;r<=2;r++){
    c.beginPath();
    for (let i=0;i<=spokes;i++){
      const a = (i/spokes)*6.283;
      const rr = r*40 + (rnd()-0.5)*18;
      const x = cx + Math.cos(a)*rr, y = cy + Math.sin(a)*rr;
      if (i===0) c.moveTo(x,y); else c.lineTo(x,y);
    }
    c.stroke();
  }
  // the struck point
  const bg = c.createRadialGradient(cx,cy,0,cx,cy,26);
  bg.addColorStop(0,'rgba(246,252,255,0.85)');
  bg.addColorStop(0.35,'rgba(226,240,250,0.35)');
  bg.addColorStop(1,'rgba(226,240,250,0)');
  c.fillStyle = bg; c.beginPath(); c.arc(cx,cy,26,0,6.29); c.fill();
  // a couple of loose shards near the strike
  c.fillStyle = 'rgba(220,236,246,0.18)';
  for (let i=0;i<3;i++){
    const a = rnd()*6.283, d = 18 + rnd()*40;
    c.beginPath();
    c.moveTo(cx + Math.cos(a)*d, cy + Math.sin(a)*d);
    c.lineTo(cx + Math.cos(a+0.5)*(d+16), cy + Math.sin(a+0.5)*(d+16));
    c.lineTo(cx + Math.cos(a+1.1)*(d+6), cy + Math.sin(a+1.1)*(d+6));
    c.closePath(); c.fill();
  }
  dt.update();
  return dt;
}

function makeBigMirror(name, x, y, z, rotY, opts){
  const o = Object.assign({w:1.10, h:1.90, cracked:false, gilt:false, seed:3, key:null}, opts || {});
  const node = new BABYLON.TransformNode(name, scene);
  node.position.set(x, y, z);
  node.rotation.y = rotY;

  const frameM = mat(name + '_frameM');
  if (o.gilt){
    frameM.diffuseColor = new BABYLON.Color3(0.30, 0.24, 0.11);
    frameM.specularColor = new BABYLON.Color3(0.62, 0.54, 0.26);
    frameM.emissiveColor = new BABYLON.Color3(0.035, 0.028, 0.012);
  } else {
    frameM.diffuseColor = new BABYLON.Color3(0.11, 0.075, 0.045);
    frameM.specularColor = new BABYLON.Color3(0.10, 0.08, 0.06);
    frameM.emissiveColor = new BABYLON.Color3(0.020, 0.014, 0.009);
  }
  const t = 0.07, d = 0.055;
  const parts = [];
  [[0, o.h/2 + t/2, o.w + t*2, t], [0, -o.h/2 - t/2, o.w + t*2, t]].forEach(([px, py, pw, ph]) => {
    const b = BABYLON.MeshBuilder.CreateBox(name + '_fh' + py, {width:pw, height:ph, depth:d}, scene);
    b.parent = node; b.position.set(px, py, 0); b.material = frameM; parts.push(b);
  });
  [[-1, o.w/2 + t/2], [1, o.w/2 + t/2]].forEach(([sd, px]) => {
    const b = BABYLON.MeshBuilder.CreateBox(name + '_fv' + (sd<0?'L':'R'), {width:t, height:o.h, depth:d}, scene);
    b.parent = node; b.position.set(sd*px, 0, 0); b.material = frameM; parts.push(b);
  });

  const glassM = mat(name + '_glassM');
  glassM.diffuseTexture = mirrorGlassTex(name + '_tex', {cracked:o.cracked, seed:o.seed});
  glassM.emissiveTexture = glassM.diffuseTexture;
  glassM.emissiveColor = new BABYLON.Color3(0.42, 0.45, 0.48);
  glassM.specularColor = new BABYLON.Color3(0.85, 0.88, 0.92);
  glassM.specularPower = 128;
  glassM.backFaceCulling = false;

  const glass = BABYLON.MeshBuilder.CreatePlane(name + '_glass', {width:o.w, height:o.h}, scene);
  glass.parent = node;
  glass.position.z = 0.012;
  glass.material = glassM;
  glass.isPickable = true;
  if (o.key) interactables.set(glass.name, o.key);
  parts.forEach(b => { b.isPickable = !!o.key; if (o.key) interactables.set(b.name, o.key); });

  node._glass = glass;
  return node;
}

// ── the covered mirror ──────────────────────────────────────────────────────
// The one in the bathroom. Glass, a cloth over it, a crack layer that is not
// visible yet and something standing behind the glass that is not visible either.
// All four pieces are named off one root so the sequence can find them.
function makeHauntedMirror(name, x, y, z, rotY){
  const o = {w:1.05, h:1.85, cracked:false, seed:11};
  const node = makeBigMirror(name, x, y, z, rotY, o);

  const clothM = mat(name + '_clothM');
  clothM.diffuseColor = new BABYLON.Color3(0.20, 0.19, 0.20);
  clothM.emissiveColor = new BABYLON.Color3(0.045, 0.043, 0.045);
  clothM.specularColor = new BABYLON.Color3(0.03, 0.03, 0.03);
  clothM.backFaceCulling = false;

  // the sheet, hanging over the frame and pooling a little at the bottom
  const cloth = BABYLON.MeshBuilder.CreateBox(name + '_cloth', {width:o.w + 0.22, height:o.h + 0.16, depth:0.05}, scene);
  cloth.parent = node; cloth.position.set(0, 0.01, 0.075); cloth.material = clothM;
  cloth.isPickable = true;
  interactables.set(cloth.name, 'haunted_mirror');
  const fold = BABYLON.MeshBuilder.CreateBox(name + '_clothFold', {width:o.w + 0.26, height:0.14, depth:0.10}, scene);
  fold.parent = node; fold.position.set(0, -o.h/2 - 0.05, 0.10); fold.material = clothM;
  fold.isPickable = true; interactables.set(fold.name, 'haunted_mirror');

  // The cracks and the shape behind the glass are built in world space rather
  // than parented to the mirror node. A textured alpha plane under a rotated
  // parent would not draw, and this is not the release to go hunting for why.
  const nx = Math.sin(rotY), nz = Math.cos(rotY);
  const at = (off) => new BABYLON.Vector3(x + nx*off, y, z + nz*off);

  const crackM = mat(name + '_crackM');
  const crackTex = crackOverlayTex(name + '_crackTex', 29);
  crackM.diffuseTexture = crackTex;
  crackM.opacityTexture = crackTex;
  crackM.emissiveTexture = crackTex;
  crackM.emissiveColor = new BABYLON.Color3(0.75, 0.80, 0.86);
  crackM.diffuseColor = new BABYLON.Color3(0,0,0);
  crackM.specularColor = new BABYLON.Color3(0,0,0);
  crackM.alpha = 0;
  crackM.backFaceCulling = false;
  const cracks = BABYLON.MeshBuilder.CreatePlane(name + '_cracks', {width:o.w, height:o.h}, scene);
  const cp = at(0.030);
  cracks.position.set(cp.x, cp.y, cp.z);
  cracks.rotation.y = rotY;
  cracks.material = crackM;
  cracks.isPickable = false; cracks.setEnabled(false);

  const gTex = new BABYLON.Texture(APP_TEX, scene, true);
  gTex.hasAlpha = true;
  const gM = mat(name + '_ghostM');
  gM.diffuseTexture = gTex;
  gM.useAlphaFromDiffuseTexture = true;
  gM.emissiveTexture = gTex;
  gM.emissiveColor = new BABYLON.Color3(1.25, 1.20, 1.15);
  gM.diffuseColor = new BABYLON.Color3(0,0,0);
  gM.specularColor = new BABYLON.Color3(0,0,0);
  gM.alpha = 0;
  // Additive, so the figure adds its own light to the glass instead of sitting on
  // top of it. The apparition art averages 64 out of 255, which is a dark ghost
  // over a dark mirror and reads as nothing; additive makes it spectral and visible.
  gM.alphaMode = BABYLON.Engine.ALPHA_ADD;
  gM.disableLighting = true;
  gM.backFaceCulling = false;
  const gh = o.h * 0.86, gw = gh * 280/831;
  const ghost = BABYLON.MeshBuilder.CreatePlane(name + '_ghost', {width:gw, height:gh}, scene);
  const gp = at(0.026);
  ghost.position.set(gp.x, gp.y - o.h*0.06, gp.z);
  ghost.rotation.y = rotY;
  ghost.material = gM;
  ghost.isPickable = false; ghost.setEnabled(false);

  // a cold fog on the glass behind it, so the whole mirror goes wrong at once
  const mistTex = new BABYLON.DynamicTexture(name + '_mistTex', {width:128, height:256}, scene, false);
  {
    const mc = mistTex.getContext();
    mc.clearRect(0,0,128,256);
    const rg = mc.createRadialGradient(64, 128, 4, 64, 128, 150);
    rg.addColorStop(0, 'rgba(196,214,232,0.55)');
    rg.addColorStop(0.45, 'rgba(150,176,200,0.22)');
    rg.addColorStop(1, 'rgba(120,150,180,0)');
    mc.fillStyle = rg; mc.fillRect(0,0,128,256);
    mistTex.update();
    mistTex.hasAlpha = true;
  }
  const mistM = mat(name + '_mistM');
  mistM.diffuseTexture = mistTex;
  mistM.opacityTexture = mistTex;
  mistM.emissiveTexture = mistTex;
  mistM.emissiveColor = new BABYLON.Color3(0.9, 0.95, 1.0);
  mistM.diffuseColor = new BABYLON.Color3(0,0,0);
  mistM.specularColor = new BABYLON.Color3(0,0,0);
  mistM.alphaMode = BABYLON.Engine.ALPHA_ADD;
  mistM.disableLighting = true;
  mistM.alpha = 0;
  mistM.backFaceCulling = false;
  const mist = BABYLON.MeshBuilder.CreatePlane(name + '_mist', {width:o.w*0.98, height:o.h*0.98}, scene);
  const mp = at(0.020);
  mist.position.set(mp.x, mp.y, mp.z);
  mist.rotation.y = rotY;
  mist.material = mistM;
  mist.isPickable = false; mist.setEnabled(false);

  // the glass itself is clickable once the sheet is off
  const hGlass = scene.getMeshByName(name + '_glass');
  if (hGlass){ hGlass.isPickable = true; interactables.set(hGlass.name, 'haunted_mirror'); }

  // Coming back to the room: if it has already happened, it stays happened.
  if (state && state.hauntMirrorDone){
    cloth.setEnabled(false); fold.setEnabled(false);
    cracks.setEnabled(true); crackM.alpha = 1;
  }

  node._cloth = cloth; node._clothFold = fold; node._cracks = cracks;
  node._ghost = ghost; node._crackM = crackM; node._ghostM = gM;
  return node;
}

// ── framed insects ──────────────────────────────────────────────────────────
// Entomology cases: a shallow shadow box with a dark board, a sheet of glass, and
// insects pinned in rows. Each insect is a thorax, an abdomen, a head, antennae,
// two pairs of wings and a pin through the back. Butterflies and beetles
// alternate, in the browns and ochres of a collection that has faded in a kitchen.
function makeInsectFrame(name, x, y, z, rotY, opts){
  const o = Object.assign({w:0.52, h:0.66, n:6, seed:9, key:'insect_frame'}, opts || {});
  let st = o.seed * 104729 + 31;
  const rnd = () => { st = (Math.imul(st, 1664525) + 1013904223) >>> 0; return st / 4294967296; };

  const node = new BABYLON.TransformNode(name, scene);
  node.position.set(x, y, z);
  node.rotation.y = rotY;

  const frameM = mat(name + '_frameM');
  frameM.diffuseColor = new BABYLON.Color3(0.14, 0.10, 0.06);
  frameM.specularColor = new BABYLON.Color3(0.12, 0.10, 0.07);
  frameM.emissiveColor = new BABYLON.Color3(0.020, 0.015, 0.009);

  // A pale board with dark insects on it, which is how these cases were made and
  // the only way a pinned collection reads in a kitchen lit by one hearth.
  const boardM = mat(name + '_boardM');
  boardM.diffuseColor = new BABYLON.Color3(0.40, 0.38, 0.32);
  boardM.emissiveColor = new BABYLON.Color3(0.105, 0.100, 0.084);
  boardM.specularColor = new BABYLON.Color3(0.02, 0.02, 0.02);

  const board = BABYLON.MeshBuilder.CreateBox(name + '_board', {width:o.w, height:o.h, depth:0.02}, scene);
  board.parent = node; board.position.z = 0.012; board.material = boardM; board.isPickable = true;

  const t = 0.045, d = 0.075;
  const parts = [];
  [[0, o.h/2 + t/2, o.w + t*2, t], [0, -o.h/2 - t/2, o.w + t*2, t]].forEach(([px, py, pw, ph], i) => {
    const b = BABYLON.MeshBuilder.CreateBox(name + '_fh' + i, {width:pw, height:ph, depth:d}, scene);
    b.parent = node; b.position.set(px, py, 0.02); b.material = frameM; parts.push(b);
  });
  [[-1, o.w/2 + t/2], [1, o.w/2 + t/2]].forEach(([sd, px], i) => {
    const b = BABYLON.MeshBuilder.CreateBox(name + '_fv' + i, {width:t, height:o.h, depth:d}, scene);
    b.parent = node; b.position.set(sd*px, 0, 0.02); b.material = frameM; parts.push(b);
  });
  parts.forEach(b => { b.isPickable = true; });

  // glass, a whisper of it: enough to catch the kitchen light and no more
  const glassM = mat(name + '_glassM');
  glassM.diffuseColor = new BABYLON.Color3(0.10, 0.12, 0.13);
  glassM.emissiveColor = new BABYLON.Color3(0.045, 0.050, 0.055);
  glassM.specularColor = new BABYLON.Color3(0.95, 0.97, 1.0);
  glassM.specularPower = 160;
  glassM.alpha = 0.13;
  glassM.backFaceCulling = false;
  const glass = BABYLON.MeshBuilder.CreatePlane(name + '_glass', {width:o.w, height:o.h}, scene);
  glass.parent = node; glass.position.z = 0.058; glass.material = glassM; glass.isPickable = false;

  // the collection
  const wingM = mat(name + '_wingM');
  wingM.diffuseColor = new BABYLON.Color3(0.30, 0.21, 0.11);
  wingM.emissiveColor = new BABYLON.Color3(0.075, 0.052, 0.026);
  wingM.specularColor = new BABYLON.Color3(0.10, 0.08, 0.05);
  wingM.backFaceCulling = false;
  const bodyM = mat(name + '_bodyM');
  bodyM.diffuseColor = new BABYLON.Color3(0.030, 0.026, 0.022);
  bodyM.emissiveColor = new BABYLON.Color3(0.016, 0.014, 0.012);
  const pinM = mat(name + '_pinM');
  pinM.diffuseColor = new BABYLON.Color3(0.34, 0.28, 0.14);
  pinM.emissiveColor = new BABYLON.Color3(0.09, 0.07, 0.03);
  pinM.specularColor = new BABYLON.Color3(0.55, 0.50, 0.30);

  const bodies = [], wings = [], pins = [];
  const cols = o.n <= 4 ? 2 : 3;
  const rows = Math.ceil(o.n / cols);
  for (let i = 0; i < o.n; i++){
    const cx = (i % cols + 0.5) / cols * o.w - o.w/2;
    const cy = o.h/2 - ((Math.floor(i / cols) + 0.5) / rows) * o.h;
    const px = cx + (rnd() - 0.5) * 0.04;
    const py = cy + (rnd() - 0.5) * 0.04;
    const sc = 0.85 + rnd() * 0.45;
    const spin = (rnd() - 0.5) * 0.5;
    const beetle = (i % 2) === 1;

    const add = (mesh, list) => { mesh.parent = node; list.push(mesh); };
    const place = (mesh, lx, ly, lz) => { mesh.position.set(px + lx*sc, py + ly*sc, lz); mesh.rotation.z = spin; };

    // thorax and abdomen
    const th = BABYLON.MeshBuilder.CreateCylinder(name + '_th' + i, {diameter:0.020*sc, height:0.026*sc, tessellation:8}, scene);
    place(th, 0, 0, 0.034); add(th, bodies);
    const ab = BABYLON.MeshBuilder.CreateCylinder(name + '_ab' + i, {diameterTop:0.016*sc, diameterBottom:0.008*sc, height:(beetle ? 0.040 : 0.055)*sc, tessellation:8}, scene);
    place(ab, 0, -(beetle ? 0.030 : 0.042)*sc, 0.034); add(ab, bodies);
    const hd = BABYLON.MeshBuilder.CreateSphere(name + '_hd' + i, {diameter:0.016*sc, segments:6}, scene);
    place(hd, 0, 0.020*sc, 0.034); add(hd, bodies);

    // antennae
    for (const sd of [-1, 1]){
      const an = BABYLON.MeshBuilder.CreateCylinder(name + '_an' + i + sd, {diameter:0.0022*sc, height:0.030*sc, tessellation:4}, scene);
      place(an, sd*0.008*sc, 0.040*sc, 0.034);
      an.rotation.z = spin + sd*0.35; add(an, bodies);
    }

    // wings: broad and patterned on the butterflies, hard cases on the beetles
    for (const sd of [-1, 1]){
      const upper = BABYLON.MeshBuilder.CreateBox(name + '_w' + i + sd, {
        width:(beetle ? 0.020 : 0.042)*sc, height:(beetle ? 0.046 : 0.034)*sc, depth:0.0035
      }, scene);
      place(upper, sd*(beetle ? 0.012 : 0.030)*sc, (beetle ? -0.012 : 0.004)*sc, 0.038);
      upper.rotation.z = spin + sd*(beetle ? 0.06 : 0.55);
      add(upper, wings);
      if (!beetle){
        const lower = BABYLON.MeshBuilder.CreateBox(name + '_w2' + i + sd, {width:0.030*sc, height:0.026*sc, depth:0.0035}, scene);
        place(lower, sd*0.024*sc, -0.022*sc, 0.038);
        lower.rotation.z = spin + sd*0.20;
        add(lower, wings);
      }
    }

    // the pin through the back
    const pin = BABYLON.MeshBuilder.CreateCylinder(name + '_pin' + i, {diameter:0.0018, height:0.016, tessellation:4}, scene);
    pin.parent = node;
    pin.position.set(px, py, 0.048);
    pin.rotation.x = Math.PI/2;
    pins.push(pin);
  }

  const merge = (list, nm, m) => {
    if (!list.length) return;
    const one = BABYLON.Mesh.MergeMeshes(list, true, true, undefined, false, false);
    if (!one) return;
    one.name = name + '_' + nm;
    one.material = m;
    one.isPickable = true;
    if (o.key) interactables.set(one.name, o.key);
  };
  merge(bodies, 'bodies', bodyM);
  merge(wings, 'wings', wingM);
  merge(pins, 'pins', pinM);

  if (o.key){
    [board].concat(parts).forEach(b => interactables.set(b.name, o.key));
  }
  return node;
}
