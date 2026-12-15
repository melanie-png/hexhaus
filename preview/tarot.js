// ─── THE DECK ───────────────────────────────────────────────────────────────
// Helga's own tarot deck. The cards on the library desk and the landing console
// are two of these, drawn from the same code as the reading panel, so what lies
// on the furniture and what is dealt in front of you are the same cards.
//
// The deck is deliberately short: twelve of the twenty-two majors. She has taken
// the others out and does not say which.
//
// Every card is drawn on a canvas in a 256 x 440 space and scaled to whatever
// surface needs it, so the art is identical on a 3D card and in the panel.

const TAROT_FIELD = '#161c2e';
const TAROT_GOLD  = '#a8863f';
const TAROT_PALE  = '#e6dfc7';

// helpers, all in the 256 x 440 card space
function tarotFrame(c, field, numeral, name){
  c.fillStyle = field; c.fillRect(0,0,256,440);
  // aged blotches, so no two cards look printed
  for (let i=0;i<26;i++){
    const x = (i*97)%256, y = (i*151)%440, r = 14 + (i*13)%34;
    const g = c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'rgba(214,204,176,0.035)');
    g.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x,y,r,0,6.29); c.fill();
  }
  c.strokeStyle = TAROT_GOLD; c.lineWidth = 5; c.strokeRect(11,11,234,418);
  c.lineWidth = 1.4; c.strokeRect(19,19,218,402);
  c.fillStyle = TAROT_GOLD; c.textAlign = 'center';
  c.font = '600 15px Georgia, serif'; c.fillText(numeral, 128, 44);
  c.font = '600 13px Georgia, serif'; c.fillText(name, 128, 410);
}

function tMoon(c){
  c.fillStyle = 'rgba(200,175,110,0.85)';
  for (let i=0;i<14;i++){ const x = 34+((i*53)%188), y = 74+((i*37)%74);
    c.beginPath(); c.arc(x,y,1.7,0,6.29); c.fill(); }
  c.fillStyle = TAROT_PALE; c.beginPath(); c.arc(128,148,46,0,6.29); c.fill();
  c.strokeStyle = '#1b2136'; c.lineWidth = 3.2; c.lineCap = 'round';
  c.beginPath(); c.arc(113,138,12,0.15*Math.PI,0.85*Math.PI); c.stroke();
  c.beginPath(); c.arc(143,138,12,0.15*Math.PI,0.85*Math.PI); c.stroke();
  c.lineWidth = 2.6;
  c.beginPath(); c.moveTo(124,158); c.lineTo(132,158); c.stroke();
  c.beginPath(); c.arc(128,168,11,0.15*Math.PI,0.85*Math.PI); c.stroke();
  [[30,190],[202,190]].forEach(t => {
    c.fillStyle = '#232b45'; c.fillRect(t[0],t[1],24,112);
    c.strokeStyle = TAROT_GOLD; c.lineWidth = 2; c.strokeRect(t[0],t[1],24,112);
    c.fillStyle = '#c9a24a'; c.fillRect(t[0]+8,t[1]+26,8,11);
    c.fillStyle = '#232b45'; c.fillRect(t[0]-2,t[1]-12,28,12);
    c.strokeStyle = TAROT_GOLD; c.strokeRect(t[0]-2,t[1]-12,28,12);
  });
  c.fillStyle = '#cfc7ab';
  c.beginPath(); c.moveTo(58,400); c.lineTo(96,300); c.lineTo(150,300); c.lineTo(198,400); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(27,33,54,0.45)'; c.lineWidth = 1.4;
  c.beginPath(); c.moveTo(104,300); c.quadraticCurveTo(140,340,96,392); c.stroke();
  c.beginPath(); c.moveTo(150,300); c.quadraticCurveTo(120,350,162,392); c.stroke();
}

function tDeath(c){
  c.fillStyle = '#c9a24a'; c.beginPath(); c.arc(128,336,52,0,6.29); c.fill();
  c.strokeStyle = '#8a6b2e'; c.lineWidth = 2;
  for (let i=0;i<12;i++){ const a = i/12*6.283;
    c.beginPath(); c.moveTo(128+Math.cos(a)*58,336+Math.sin(a)*58);
    c.lineTo(128+Math.cos(a)*70,336+Math.sin(a)*70); c.stroke(); }
  c.fillStyle = 'rgba(30,26,22,0.25)'; c.fillRect(24,372,208,10);
  c.fillStyle = '#14100e';
  c.beginPath(); c.ellipse(118,262,52,23,0,0,6.29); c.fill();
  c.beginPath(); c.moveTo(158,252); c.lineTo(176,206); c.lineTo(198,214); c.lineTo(174,266); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(200,214,16,10,-0.32,0,6.29); c.fill();
  c.beginPath(); c.moveTo(192,202); c.lineTo(196,190); c.lineTo(202,202); c.closePath(); c.fill();
  [88,106,138,156].forEach((lx,i) => { c.save(); c.translate(lx,280); c.rotate(i%2 ? 0.06 : -0.05);
    c.fillRect(-3.5,0,7,66); c.restore(); });
  c.beginPath(); c.moveTo(68,254); c.quadraticCurveTo(46,282,44,322); c.quadraticCurveTo(56,300,72,276); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(112,228,16,26,0,0,6.29); c.fill();
  c.beginPath(); c.arc(112,194,11,0,6.29); c.fill();
  c.save(); c.lineCap = 'round'; c.strokeStyle = '#14100e'; c.lineWidth = 5;
  c.beginPath(); c.moveTo(44,152); c.lineTo(206,322); c.stroke();
  c.lineWidth = 7; c.beginPath(); c.moveTo(44,152); c.quadraticCurveTo(120,116,168,132); c.stroke(); c.restore();
  c.fillStyle = '#c9a24a';
  c.beginPath(); c.moveTo(140,392); c.lineTo(146,378); c.lineTo(153,390);
  c.lineTo(160,376); c.lineTo(167,390); c.lineTo(174,378); c.lineTo(180,392); c.closePath(); c.fill();
}

function tTower(c){
  c.fillStyle = '#2a2338'; c.fillRect(96,180,64,180);
  c.strokeStyle = TAROT_GOLD; c.lineWidth = 2.5; c.strokeRect(96,180,64,180);
  c.fillStyle = '#2a2338'; c.fillRect(88,166,80,16);
  c.strokeStyle = TAROT_GOLD; c.strokeRect(88,166,80,16);
  for (let i=0;i<3;i++){ c.fillStyle = '#c9a24a'; c.fillRect(108+i*20,196,10,14); }
  // the strike
  c.strokeStyle = '#f2e6b8'; c.lineWidth = 6; c.lineJoin = 'miter';
  c.beginPath(); c.moveTo(196,86); c.lineTo(158,150); c.lineTo(178,158); c.lineTo(134,222); c.stroke();
  // the crown coming off
  c.fillStyle = '#c9a24a';
  c.save(); c.translate(128,120); c.rotate(-0.5);
  c.beginPath(); c.moveTo(-26,8); c.lineTo(-18,-10); c.lineTo(-8,4);
  c.lineTo(0,-12); c.lineTo(8,4); c.lineTo(18,-10); c.lineTo(26,8); c.closePath(); c.fill(); c.restore();
  // and two falling
  c.fillStyle = '#14100e';
  c.beginPath(); c.ellipse(78,300,9,16,0.5,0,6.29); c.fill();
  c.beginPath(); c.arc(66,278,7,0,6.29); c.fill();
  c.beginPath(); c.ellipse(182,318,9,16,-0.4,0,6.29); c.fill();
  c.beginPath(); c.arc(196,298,7,0,6.29); c.fill();
}

function tStar(c){
  c.fillStyle = 'rgba(200,175,110,0.9)';
  for (let i=0;i<20;i++){ const x = 30+((i*61)%196), y = 60+((i*43)%150);
    c.beginPath(); c.arc(x,y,1.6,0,6.29); c.fill(); }
  c.save(); c.translate(128,176); c.fillStyle = TAROT_PALE;
  c.beginPath();
  for (let i=0;i<16;i++){ const a = i/16*6.283, r = i%2 ? 16 : 62;
    const x = Math.cos(a)*r, y = Math.sin(a)*r;
    if (i===0) c.moveTo(x,y); else c.lineTo(x,y); }
  c.closePath(); c.fill(); c.restore();
  c.strokeStyle = 'rgba(230,223,199,0.5)'; c.lineWidth = 1.6;
  for (let i=0;i<8;i++){ const a = i/8*6.283;
    c.beginPath(); c.moveTo(128+Math.cos(a)*70,176+Math.sin(a)*70);
    c.lineTo(128+Math.cos(a)*96,176+Math.sin(a)*96); c.stroke(); }
  // the water it is poured into
  c.fillStyle = '#3d5470'; c.fillRect(34,320,188,54);
  c.strokeStyle = 'rgba(230,223,199,0.55)'; c.lineWidth = 2;
  for (let i=0;i<3;i++){ c.beginPath(); c.moveTo(46,336+i*14);
    c.quadraticCurveTo(128,326+i*14,210,336+i*14); c.stroke(); }
}

function tSun(c){
  c.save(); c.translate(128,196);
  c.strokeStyle = '#e8c477'; c.lineWidth = 4;
  for (let i=0;i<16;i++){ const a = i/16*6.283;
    c.beginPath(); c.moveTo(Math.cos(a)*76,Math.sin(a)*76);
    c.lineTo(Math.cos(a)*(i%2?104:118),Math.sin(a)*(i%2?104:118)); c.stroke(); }
  c.fillStyle = '#e8c477'; c.beginPath(); c.arc(0,0,66,0,6.29); c.fill();
  c.fillStyle = '#7a5a20';
  c.beginPath(); c.arc(-20,-10,5,0,6.29); c.fill();
  c.beginPath(); c.arc(20,-10,5,0,6.29); c.fill();
  c.strokeStyle = '#7a5a20'; c.lineWidth = 3; c.lineCap = 'round';
  c.beginPath(); c.arc(0,6,22,0.15*Math.PI,0.85*Math.PI); c.stroke();
  c.restore();
  c.fillStyle = 'rgba(232,196,119,0.25)'; c.fillRect(24,352,208,8);
  c.fillStyle = '#e8c477';
  for (let i=0;i<2;i++){ c.beginPath(); c.arc(96+i*64,344,9,0,6.29); c.fill(); }
}

function tHermit(c){
  c.fillStyle = '#1b2230';
  c.beginPath(); c.moveTo(128,120); c.lineTo(176,300); c.lineTo(80,300); c.closePath(); c.fill();
  c.beginPath(); c.arc(128,116,26,0,6.29); c.fill();
  c.fillStyle = '#0d1119'; c.beginPath(); c.arc(128,120,18,0,6.29); c.fill();
  // the lamp, and what it actually lights
  c.strokeStyle = '#c9a24a'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(170,250); c.lineTo(196,206); c.stroke();
  c.fillStyle = '#f0dfa8'; c.beginPath(); c.arc(200,198,15,0,6.29); c.fill();
  c.strokeStyle = 'rgba(240,223,168,0.55)'; c.lineWidth = 2;
  for (let i=0;i<8;i++){ const a = i/8*6.283;
    c.beginPath(); c.moveTo(200+Math.cos(a)*20,198+Math.sin(a)*20);
    c.lineTo(200+Math.cos(a)*32,198+Math.sin(a)*32); c.stroke(); }
  c.fillStyle = '#2a2233'; c.fillRect(60,300,136,10);
}

function tPriestess(c){
  c.fillStyle = '#241d33'; c.fillRect(46,150,34,190);
  c.strokeStyle = TAROT_GOLD; c.lineWidth = 2; c.strokeRect(46,150,34,190);
  c.fillStyle = '#4a3f5e'; c.fillRect(176,150,34,190);
  c.strokeStyle = TAROT_GOLD; c.strokeRect(176,150,34,190);
  c.fillStyle = TAROT_PALE;
  c.beginPath(); c.arc(128,190,34,0,6.29); c.fill();
  c.fillStyle = '#241d33'; c.beginPath(); c.arc(142,182,30,0,6.29); c.fill();
  c.fillStyle = '#c9a24a';
  for (let i=0;i<5;i++){ c.beginPath(); c.arc(84+i*22,300,3.4,0,6.29); c.fill(); }
  c.strokeStyle = 'rgba(230,223,199,0.6)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(96,250); c.quadraticCurveTo(128,236,160,250); c.stroke();
}

function tWheel(c){
  c.save(); c.translate(128,232);
  c.strokeStyle = '#c9a24a'; c.lineWidth = 9;
  c.beginPath(); c.arc(0,0,84,0,6.29); c.stroke();
  c.lineWidth = 6; c.beginPath(); c.arc(0,0,34,0,6.29); c.stroke();
  c.strokeStyle = '#c9a24a'; c.lineWidth = 5;
  for (let i=0;i<8;i++){ const a = i/8*6.283;
    c.beginPath(); c.moveTo(Math.cos(a)*34,Math.sin(a)*34);
    c.lineTo(Math.cos(a)*84,Math.sin(a)*84); c.stroke(); }
  c.fillStyle = '#e8dfc4';
  for (let i=0;i<8;i++){ const a = i/8*6.283;
    c.beginPath(); c.arc(Math.cos(a)*84,Math.sin(a)*84,7,0,6.29); c.fill(); }
  c.restore();
  c.fillStyle = '#14100e';
  c.beginPath(); c.ellipse(128,110,10,15,0,0,6.29); c.fill();
  c.beginPath(); c.ellipse(128,354,10,15,0,0,6.29); c.fill();
}

function tHanged(c){
  c.strokeStyle = '#8a6b2e'; c.lineWidth = 8;
  c.beginPath(); c.moveTo(64,140); c.lineTo(196,140); c.stroke();
  c.beginPath(); c.moveTo(128,140); c.lineTo(128,176); c.stroke();
  c.fillStyle = '#c9a24a';
  c.beginPath(); c.ellipse(128,190,14,20,0,0,6.29); c.fill();
  c.fillStyle = '#14100e';
  c.beginPath(); c.arc(128,176,13,0,6.29); c.fill();
  c.beginPath(); c.ellipse(128,232,20,14,0,0,6.29); c.fill();
  c.beginPath(); c.moveTo(128,246); c.lineTo(112,300); c.lineTo(124,300); c.lineTo(132,258);
  c.lineTo(150,296); c.lineTo(160,290); c.lineTo(140,244); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(230,223,199,0.35)'; c.lineWidth = 2;
  for (let i=0;i<4;i++){ c.beginPath(); c.arc(128,210,46+i*12,0.2*Math.PI,0.8*Math.PI); c.stroke(); }
}

function tSwords(c){
  c.save(); c.translate(128,230);
  c.strokeStyle = '#9aa4b4'; c.lineWidth = 7; c.lineCap = 'butt';
  [-0.9,0,0.9].forEach((a,i) => {
    c.save(); c.rotate(a);
    c.beginPath(); c.moveTo(0,-104); c.lineTo(0,104); c.stroke();
    c.strokeStyle = '#c9a24a'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(-16,-88); c.lineTo(16,-88); c.stroke();
    c.strokeStyle = '#9aa4b4'; c.lineWidth = 7;
    c.restore();
  });
  c.restore();
  c.fillStyle = '#7a1f2b';
  c.beginPath();
  c.moveTo(128,300); c.bezierCurveTo(70,262,86,208,128,222);
  c.bezierCurveTo(170,208,186,262,128,300); c.fill();
}

function tFool(c){
  c.fillStyle = '#2c2a1c'; c.fillRect(24,352,208,26);
  c.fillStyle = '#12100c';
  c.beginPath(); c.moveTo(24,352); c.lineTo(196,352); c.lineTo(196,378); c.lineTo(24,378); c.closePath(); c.fill();
  // the edge, and the drop past it
  c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(196,352,36,26);
  c.fillStyle = '#c9a24a'; c.beginPath(); c.arc(186,120,16,0,6.29); c.fill();
  c.fillStyle = '#14100e';
  c.beginPath(); c.arc(150,220,14,0,6.29); c.fill();
  c.beginPath(); c.moveTo(150,236); c.lineTo(136,306); c.lineTo(164,306); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(150,250); c.lineTo(180,268); c.lineTo(178,276); c.lineTo(148,262); c.closePath(); c.fill();
  c.fillStyle = '#4a3b22'; c.beginPath(); c.arc(182,282,13,0,6.29); c.fill();
  c.strokeStyle = '#4a3b22'; c.lineWidth = 3;
  c.beginPath(); c.moveTo(170,272); c.lineTo(182,282); c.stroke();
}

function tJudgement(c){
  c.fillStyle = '#2a2a35';
  c.beginPath(); c.ellipse(128,110,64,26,0,0,6.29); c.fill();
  c.fillStyle = '#c9a24a';
  c.save(); c.translate(160,124); c.rotate(0.5);
  c.fillRect(-34,-7,60,14);
  c.beginPath(); c.moveTo(26,-9); c.lineTo(52,0); c.lineTo(26,9); c.closePath(); c.fill();
  c.restore();
  c.strokeStyle = 'rgba(232,196,119,0.5)'; c.lineWidth = 2;
  for (let i=0;i<5;i++){ const a = 0.6+i*0.2;
    c.beginPath(); c.moveTo(190+Math.cos(a)*20,132+Math.sin(a)*20);
    c.lineTo(190+Math.cos(a)*44,132+Math.sin(a)*44); c.stroke(); }
  c.fillStyle = '#cfc7ab';
  [[78,300],[128,282],[178,300]].forEach((p,i) => {
    c.beginPath(); c.arc(p[0],p[1]-30,13,0,6.29); c.fill();
    c.beginPath(); c.moveTo(p[0]-16,p[1]-16); c.lineTo(p[0]+16,p[1]-16);
    c.lineTo(p[0]+22,p[1]+40); c.lineTo(p[0]-22,p[1]+40); c.closePath(); c.fill();
  });
}

const TAROT = [
  { key:'moon',      num:'XVIII', name:'THE MOON',      field:'#161c2e', draw:tMoon,
    up:'Something is being kept from you kindly. Look at the part that will not hold still.',
    rev:'The fog thins. What frightened you was only the shape of the fog.' },
  { key:'death',     num:'XIII',  name:'DEATH',         field:'#b9ad8d', draw:tDeath,
    up:'An ending that has already begun. Do not dress it up as a change.',
    rev:'You are still holding a door open for something that has left.' },
  { key:'tower',     num:'XVI',   name:'THE TOWER',     field:'#241a2e', draw:tTower,
    up:'One thing you built will come down, and it will not be the one you expect.',
    rev:'The strike misses. The waiting is the hard part, not the blow.' },
  { key:'star',      num:'XVII',  name:'THE STAR',      field:'#101a2a', draw:tStar,
    up:'Something small is still lit. Keep it out of the wind.',
    rev:'Hope has gone quiet, not out. It will speak again when it is safe.' },
  { key:'sun',       num:'XIX',   name:'THE SUN',       field:'#2a1d10', draw:tSun,
    up:'A thing comes clear in daylight. Say it out loud and it stays true.',
    rev:'You are warm, but you are not yet well. Give it a season.' },
  { key:'hermit',    num:'IX',    name:'THE HERMIT',    field:'#141821', draw:tHermit,
    up:'Go on alone for a while. Take the lamp, not the company.',
    rev:'You have been alone long enough to mistake it for wisdom.' },
  { key:'priestess', num:'II',    name:'THE PRIESTESS', field:'#1a1526', draw:tPriestess,
    up:'The answer is already in the room. It is not being said.',
    rev:'A secret is doing more work than the truth could. Ask the question.' },
  { key:'wheel',     num:'X',     name:'THE WHEEL',     field:'#20180f', draw:tWheel,
    up:'The turn comes whether or not you are ready. Stand where you can see it.',
    rev:'The wheel has stopped for you. That is not mercy; it is a decision.' },
  { key:'hanged',    num:'XII',   name:'THE HANGED MAN',field:'#1b1a12', draw:tHanged,
    up:'Stop. From upside down this looks different, and that is the point.',
    rev:'You have been patient past the point of use.' },
  { key:'swords',    num:'III',   name:'THREE OF SWORDS', field:'#1d1620', draw:tSwords,
    up:'A truth cuts. Better a clean cut than a slow one.',
    rev:'The wound is old and still open. Stop picking the stitches.' },
  { key:'fool',      num:'0',     name:'THE FOOL',      field:'#12201a', draw:tFool,
    up:'Step off. The ground is there; it has just not been checked.',
    rev:'Not yet. The step you are about to take is somebody else\'s idea.' },
  { key:'judgement', num:'XX',    name:'JUDGEMENT',     field:'#1a1a22', draw:tJudgement,
    up:'You are being called to account, and the account is fair.',
    rev:'You are judging yourself on evidence you would not accept from anyone else.' }
];

function tarotFind(key){
  for (let i=0;i<TAROT.length;i++) if (TAROT[i].key === key) return TAROT[i];
  return TAROT[0];
}

// Draw one card onto any 2D context, in a 256 x 440 space scaled to fit.
function tarotDraw(c, W, H, spec){
  c.save();
  c.setTransform(W/256, 0, 0, H/440, 0, 0);
  tarotFrame(c, spec.field, spec.num, spec.name);
  spec.draw(c);
  c.restore();
}

// A card as a data URL, for the reading panel.
function tarotImageURL(spec, reversed){
  const W = 180, H = 310;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const c = cv.getContext('2d');
  if (reversed){ c.translate(W, H); c.rotate(Math.PI); }
  tarotDraw(c, W, H, spec);
  return cv.toDataURL('image/png');
}

// The card as it sits on the furniture: same art, as a thin box so the face is
// on top the right way up with no orientation guesswork.
function makeTarotCard(name, x, y, z, rotY, key){
  const spec = tarotFind(key);
  const dt = new BABYLON.DynamicTexture(name + '_tex', {width:256, height:440}, scene, false);
  tarotDraw(dt.getContext(), 256, 440, spec);
  dt.update();

  const faceM = mat(name + '_m');
  faceM.diffuseTexture = dt;
  faceM.emissiveTexture = dt;
  faceM.emissiveColor = new BABYLON.Color3(0.34, 0.33, 0.30);
  faceM.specularColor = new BABYLON.Color3(0.02, 0.02, 0.02);

  const card = BABYLON.MeshBuilder.CreateBox(name, {width:0.092, height:0.004, depth:0.162}, scene);
  card.position.set(x, y, z);
  card.rotation.y = rotY;
  card.material = faceM;
  card.isPickable = true;
  interactables.set(name, 'tarot_' + key);
  return card;
}

// ─── THE READING ────────────────────────────────────────────────────────────
// Clicking a card does not open a description of a card. It deals three from
// her deck and reads them: what brought you here, what stands in the way, what
// is waiting. Nothing is offered back to you, and the cards are not turned over
// by the player.
const TAROT_POSITIONS = ['What brought you here', 'What stands in the way', 'What is waiting'];

const TAROT_OPENINGS = [
  'She deals without asking. Three cards, face up, and not one of them turned by you.',
  'The deck is short. She has taken some out, and she does not say which.',
  'She does not look at the cards. She looks at you while they land.'
];

const TAROT_CLOSINGS = [
  'The cards are gathered and put back face down. She does not tell you what she thinks.',
  'Nothing here is a promise. It is the shape of things, and shapes move.',
  'You are not asked whether it was helpful.'
];

function tarotPick(n){
  const pool = TAROT.slice(), out = [];
  for (let i=0;i<n && pool.length;i++){
    const j = Math.floor(Math.random()*pool.length);
    out.push(pool.splice(j,1)[0]);
  }
  return out;
}

function openTarotReading(touchedKey){
  const touched = touchedKey ? tarotFind(String(touchedKey).replace(/^tarot_/, '')) : null;
  const cards = tarotPick(3);

  const box = document.getElementById('tarot-reading');
  if (!box) return;
  box.classList.remove('hidden');
  state.activeModal = 'tarot_reading';

  const sub = document.getElementById('tarot-sub');
  sub.textContent = (touched ? touched.name.charAt(0) + touched.name.slice(1).toLowerCase() + '. ' : '')
    + TAROT_OPENINGS[Math.floor(Math.random()*TAROT_OPENINGS.length)];

  const wrap = document.getElementById('tarot-cards');
  wrap.innerHTML = '';
  cards.forEach((spec, i) => {
    const reversed = Math.random() < 0.5;
    const slot = document.createElement('div');
    slot.className = 'tarot-slot';

    const pos = document.createElement('div');
    pos.className = 'tarot-pos';
    pos.textContent = TAROT_POSITIONS[i];

    const img = document.createElement('img');
    img.className = 'tarot-face';
    img.alt = spec.name + (reversed ? ', reversed' : '');
    img.src = tarotImageURL(spec, reversed);

    const nm = document.createElement('div');
    nm.className = 'tarot-cname';
    nm.textContent = spec.name.toLowerCase().replace(/\b\w/g, m => m.toUpperCase());
    if (reversed){
      const r = document.createElement('span');
      r.className = 'tarot-rev';
      r.textContent = 'reversed';
      nm.appendChild(r);
    }

    const mean = document.createElement('div');
    mean.className = 'tarot-mean';
    mean.textContent = reversed ? spec.rev : spec.up;

    slot.appendChild(pos); slot.appendChild(img); slot.appendChild(nm); slot.appendChild(mean);
    wrap.appendChild(slot);
  });

  document.getElementById('tarot-close-line').textContent =
    TAROT_CLOSINGS[Math.floor(Math.random()*TAROT_CLOSINGS.length)];

  // the deck being cut: paper, not a click
  try { if (window.SFX && SFX.flutter) SFX.flutter(); } catch(e){}
}

function closeTarotReading(){
  const box = document.getElementById('tarot-reading');
  if (box) box.classList.add('hidden');
  if (state.activeModal === 'tarot_reading') state.activeModal = null;
}

document.addEventListener('DOMContentLoaded', function(){
  const back = document.getElementById('tarot-backdrop');
  if (back) back.addEventListener('click', closeTarotReading);
  const done = document.getElementById('tarot-done');
  if (done) done.addEventListener('click', closeTarotReading);
  const again = document.getElementById('tarot-again');
  if (again) again.addEventListener('click', function(){
    const t = document.getElementById('tarot-sub');
    openTarotReading(null);
    if (t) t.textContent = TAROT_OPENINGS[0];
  });
});
