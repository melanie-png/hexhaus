function buildBasement(){
  const W=14, D=12, H=4.0;
  const wallM = pbr('bs_wallM', TEX.rock_d, TEX.rock_n, 3, 2, new BABYLON.Color3(0.15,0.12,0.14));
  const floorM = pbr('bs_floorM', TEX.wood_d, TEX.wood_n, 4, 3, new BABYLON.Color3(0.15,0.1,0.06));
  const ceilM = pbr('bs_ceilM', TEX.stone_d, TEX.stone_n, 3, 2, new BABYLON.Color3(0.1,0.08,0.1));

  // Solid floor throughout: the flight now climbs off it toward a doorway in the
  // front wall, so there is no hole to cut around any more.
  floorPiece('bs_floor', W, D, 0, 0, floorM, 4/14, 3/12);
  const ceil=BABYLON.MeshBuilder.CreatePlane('bs_ceil',{width:W,height:D},scene); ceil.position.y=H; ceil.rotation.x=Math.PI/2; ceilM.backFaceCulling=false; ceil.material=ceilM;
  function bsWall(n,w,h,pos,ry){ const m=BABYLON.MeshBuilder.CreatePlane(n,{width:w,height:h},scene); m.position.copyFrom(pos); m.rotation.y=ry; const wm=wallM.clone(n+'_m'); wm.backFaceCulling=false; m.material=wm; }
  bsWall('bs_wB',W,H,new BABYLON.Vector3(0,H/2,-D/2),0); bsWall('bs_wL',D,H,new BABYLON.Vector3(-W/2,H/2,0),Math.PI/2); bsWall('bs_wR',D,H,new BABYLON.Vector3(W/2,H/2,0),-Math.PI/2);
  // The front wall carries two openings: the stair head, where the flight up to
  // the entrance hall arrives at 1.19m, and the outside door at floor level,
  // which is the way in from the bulkhead hatch in the yard.
  const STAIR_TOP = 0.17*7;                 // matches the flight below
  const DOOR_B = { x0: 3.3, x1: 5.1, y1: 2.2 };   // the way out to the yard
  function wpiece(n, x0, x1, y0, y1){
    const m = BABYLON.MeshBuilder.CreateBox(n, {width: x1-x0, height: y1-y0, depth: 0.14}, scene);
    m.position.set((x0+x1)/2, (y0+y1)/2, D/2 - 0.07);
    const wm = wallM.clone(n+'_m'); m.material = wm; return m;
  }
  wpiece('bs_wF', -W/2, -0.95, 0, H);
  wpiece('bs_wF_a', -0.95, 0.95, 0, STAIR_TOP);
  wpiece('bs_wF_b', -0.95, 0.95, STAIR_TOP + 2.0, H);
  wpiece('bs_wF_c', 0.95, DOOR_B.x0, 0, H);
  wpiece('bs_wF_d', DOOR_B.x0, DOOR_B.x1, DOOR_B.y1, H);
  wpiece('bs_wF_e', DOOR_B.x1, W/2, 0, H);
  // stone surrounds round both openings
  const frameM = mat('bs_frameM'); frameM.diffuseColor = new BABYLON.Color3(0.20,0.19,0.18);
  function surround(n, x0, x1, y0, y1){
    const w = x1-x0;
    const t = BABYLON.MeshBuilder.CreateBox(n+'_lintel', {width: w+0.26, height: 0.16, depth: 0.22}, scene);
    t.position.set((x0+x1)/2, y1+0.08, D/2 - 0.11); t.material = frameM;
    for (const sd of [-1, 1]) {
      const j = BABYLON.MeshBuilder.CreateBox(n+'_jamb'+(sd<0?'L':'R'), {width: 0.13, height: y1-y0+0.16, depth: 0.22}, scene);
      j.position.set((x0+x1)/2 + sd*(w/2+0.065), (y0+y1)/2 + 0.08, D/2 - 0.11); j.material = frameM;
    }
  }
  surround('bs_stairdoor', -0.95, 0.95, STAIR_TOP, STAIR_TOP + 2.0);
  surround('bs_outdoor', DOOR_B.x0, DOOR_B.x1, 0, DOOR_B.y1);
  // the door at the stair head, up to the entrance hall
  const stDoorM = mat('bs_stDoorM'); stDoorM.diffuseColor = new BABYLON.Color3(0.17,0.12,0.07);
  const stDoor = BABYLON.MeshBuilder.CreateBox('bs_stairDoor', {width: 1.80, height: 1.96, depth: 0.08}, scene);
  stDoor.position.set(0, STAIR_TOP + 1.0, D/2 - 0.12); stDoor.material = stDoorM;
  stDoor.isPickable = true; interactables.set(stDoor.name, 'door_entrance');
  // the outside door, and the bulkhead's underside sloping up over it
  const outDoorM = mat('bs_outDoorM'); outDoorM.diffuseColor = new BABYLON.Color3(0.16,0.115,0.07);
  const outDoor = BABYLON.MeshBuilder.CreateBox('bs_outDoor', {width: 1.72, height: 2.14, depth: 0.08}, scene);
  outDoor.position.set((DOOR_B.x0+DOOR_B.x1)/2, 1.07, D/2 - 0.12); outDoor.material = outDoorM;
  outDoor.isPickable = true; interactables.set(outDoor.name, 'door_exterior');
  const hoodM = mat('bs_hoodM'); hoodM.diffuseColor = new BABYLON.Color3(0.13,0.10,0.07);
  const hood = BABYLON.MeshBuilder.CreateBox('bs_bulkheadHood', {width: 1.9, height: 0.07, depth: 1.55}, scene);
  hood.position.set((DOOR_B.x0+DOOR_B.x1)/2, 2.62, D/2 - 0.85);
  hood.rotation.x = -0.42; hood.material = hoodM;
  // daylight and wet air under the hatch, so the outside way in reads from inside.
  // A self-lit seam rather than another light: the cellar's light budget is spent.
  const seamM = mat('bs_outSeamM');
  seamM.diffuseColor = new BABYLON.Color3(0.02,0.03,0.04);
  seamM.emissiveColor = new BABYLON.Color3(0.30,0.38,0.52);
  const seam = BABYLON.MeshBuilder.CreateBox('bs_outSeam', {width: 1.70, height: 0.035, depth: 0.03}, scene);
  seam.position.set((DOOR_B.x0+DOOR_B.x1)/2, 0.02, D/2 - 0.155); seam.material = seamM;
  const seam2 = BABYLON.MeshBuilder.CreateBox('bs_outSeam2', {width: 0.03, height: 2.10, depth: 0.03}, scene);
  seam2.position.set(DOOR_B.x1 - 0.03, 1.06, D/2 - 0.155); seam2.material = seamM;

  // Domed leaded window
  makeWindow('bs_win', 0, 2.5, -D/2 + 0.02, 0, 2.0, 2.5, {seed:53, glow:0.37, cols:2, rows:3});
  const archM=mat('bs_archM'); archM.diffuseColor=new BABYLON.Color3(0.12,0.14,0.12);
  for(let a=0;a<7;a++){ const ang=(a/6)*Math.PI; const ax=Math.cos(ang)*0.9; const ay=3.75+Math.sin(ang)*0.4; const b=BABYLON.MeshBuilder.CreateBox('bs_arch'+a,{width:0.25,height:0.35,depth:0.3},scene); b.position.set(ax,ay,-D/2+0.1); b.material=archM; }

  // ─── THE GREAT CAULDRON — shrunk and hung from the ceiling on black chains ───
  const CXC=0, CZC=-2.6;                       // cauldron centre
  const CR=0.73;                               // body radius (was 1.30)
  const CY=1.95;                               // body centre height, clear of the floor
  const CHH=CR*0.82;                           // body half-height
  const rimY=CY+CHH-0.08;                      // rim just under the widest point
  const ironM=pbr('bs_ironM',TEX.rock_d,TEX.rock_n,2,2,new BABYLON.Color3(0.115,0.115,0.135)); ironM.specularColor=new BABYLON.Color3(0.32,0.32,0.36); ironM.specularPower=40;
  // Bulbous body
  const body=BABYLON.MeshBuilder.CreateSphere('bs_greatcauldron',{diameter:CR*2,segments:20},scene); body.scaling.y=0.82; body.position.set(CXC,CY,CZC); body.material=ironM;
  // Heavy rim
  const rim=BABYLON.MeshBuilder.CreateTorus('bs_gcrim',{diameter:CR*1.52,thickness:0.078,tessellation:28},scene); rim.position.set(CXC,rimY,CZC); rim.material=ironM;
  // Belly bands, sized off the shell so they sit proud of it
  const srAt=dy=>Math.sqrt(Math.max(0.001,CR*CR-(dy/0.82)*(dy/0.82)));
  [[-0.17,0.015],[-0.48,0.11]].forEach(([dy,out],bI)=>{ const band=BABYLON.MeshBuilder.CreateTorus('bs_gband'+bI,{diameter:(srAt(dy)+out)*2,thickness:0.028,tessellation:24},scene); band.position.set(CXC,CY+dy,CZC); band.material=ironM; });
  // Black chains up to a ceiling hook — the cauldron hangs, it does not stand
  const chainM=mat('bs_chainM'); chainM.diffuseColor=new BABYLON.Color3(0.028,0.028,0.033); chainM.specularColor=new BABYLON.Color3(0.20,0.20,0.24); chainM.specularPower=72;
  const EYE=new BABYLON.Vector3(CXC,H-0.13,CZC);
  const mount=BABYLON.MeshBuilder.CreateCylinder('bs_gmount',{diameter:0.17,height:0.05,tessellation:14},scene); mount.position.set(CXC,H-0.025,CZC); mount.material=ironM;
  const eyeRing=BABYLON.MeshBuilder.CreateTorus('bs_geye',{diameter:0.14,thickness:0.026,tessellation:12},scene); eyeRing.position.copyFrom(EYE); eyeRing.material=chainM;
  function makeChain(nm,from,to){
    const d=to.subtract(from); const len=d.length(); const dir=d.normalize();
    const n=Math.max(6,Math.round(len/0.062));
    const ref=Math.abs(dir.y)>0.92?new BABYLON.Vector3(1,0,0):new BABYLON.Vector3(0,1,0);
    const p1=BABYLON.Vector3.Cross(dir,ref).normalize(); const p2=BABYLON.Vector3.Cross(dir,p1).normalize();
    const links=[];
    for(let i=0;i<n;i++){
      const t=(i+0.5)/n;
      const link=BABYLON.MeshBuilder.CreateTorus(nm+'_l'+i,{diameter:0.094,thickness:0.022,tessellation:8},scene);
      link.position.set(from.x+dir.x*len*t, from.y+dir.y*len*t, from.z+dir.z*len*t);
      const axis=(i%2===0)?p1:p2; const zax=BABYLON.Vector3.Cross(dir,axis).normalize();
      const bm=BABYLON.Matrix.Identity(); BABYLON.Matrix.FromXYZAxesToRef(dir,axis,zax,bm);
      link.rotationQuaternion=BABYLON.Quaternion.FromRotationMatrix(bm);
      link.scaling.set(1.55,1,1);
      link.material=chainM;
      links.push(link);
    }
    // one draw per chain, not twenty-three
    const merged=BABYLON.Mesh.MergeMeshes(links,true,true,undefined,false,false);
    if(merged){ merged.name=nm; merged.material=chainM; }
  }
  const rimR=CR*0.76;
  for(let k=0;k<3;k++){ const ka=k/3*Math.PI*2+0.7;
    const rx=CXC+Math.cos(ka)*rimR, rz=CZC+Math.sin(ka)*rimR;
    const lug=BABYLON.MeshBuilder.CreateTorus('bs_glug'+k,{diameter:0.08,thickness:0.02,tessellation:10},scene); lug.position.set(rx,rimY+0.02,rz); lug.rotation.x=Math.PI/2; lug.material=chainM;
    makeChain('bs_chain'+k, new BABYLON.Vector3(rx,rimY+0.04,rz), EYE);
  }
  // Brew surface + bubbles
  const BREWY=rimY+0.015, BRAD=0.48;
  const brewM=emitM('bs_brewM',0.10,0.42,0.16,0.9);
  const brew=BABYLON.MeshBuilder.CreateDisc('bs_brew',{radius:BRAD,tessellation:28},scene); brew.rotation.x=Math.PI/2; brew.position.set(CXC,BREWY,CZC); brew.material=brewM;
  const bubM=emitM('bs_bubM',0.2,0.65,0.25,1.0);
  const bubbles=[];
  for(let bI=0;bI<3;bI++){ const bub=BABYLON.MeshBuilder.CreateSphere('bs_bub'+bI,{diameter:0.06,segments:8},scene); bub.material=bubM; bubbles.push(bub); }
  // Ladle hooked over the rim
  const ladleM=pbr('bs_ladleM',TEX.darkwood_d,TEX.darkwood_n,1,1,new BABYLON.Color3(0.2,0.14,0.08));
  const ladle=BABYLON.MeshBuilder.CreateCylinder('bs_ladle',{diameter:0.028,height:0.84,tessellation:8},scene); ladle.position.set(CXC+0.60,rimY-0.08,CZC+0.30); ladle.rotation.z=0.85; ladle.rotation.x=0.25; ladle.material=ladleM;
  const lcup=BABYLON.MeshBuilder.CreateSphere('bs_ladlecup',{diameter:0.11,segments:8},scene); lcup.position.set(CXC+0.92,rimY+0.20,CZC+0.47); lcup.scaling.y=0.6; lcup.material=ironM;

  // ─── Ritual circle around the cauldron ───
  const chalkM=mat('bs_chalkM'); chalkM.diffuseColor=new BABYLON.Color3(0.35,0.33,0.30); chalkM.emissiveColor=new BABYLON.Color3(0.12,0.11,0.10);
  const ring=BABYLON.MeshBuilder.CreateTorus('bs_pent',{diameter:3.9,thickness:0.055,tessellation:40},scene); ring.position.set(CXC,0.015,CZC); ring.material=chalkM;
  for(let t=0;t<8;t++){ const ta=t/8*Math.PI*2; const tick=BABYLON.MeshBuilder.CreateBox('bs_rtick'+t,{width:0.14,height:0.02,depth:0.06},scene); tick.position.set(CXC+Math.cos(ta)*1.95,0.02,CZC+Math.sin(ta)*1.95); tick.rotation.y=-ta; tick.material=chalkM; }
  // Pentagram star inside the ring
  const lineM=emitM('bs_lineM',0.4,0.05,0.02,0.5);
  for(let i=0;i<5;i++){ const a1=i/5*Math.PI*2-Math.PI/2; const a2=(i+2)/5*Math.PI*2-Math.PI/2; const r=1.65;
    const x1=Math.cos(a1)*r, z1=Math.sin(a1)*r, x2=Math.cos(a2)*r, z2=Math.sin(a2)*r;
    const lx=(x1+x2)/2, lz=(z1+z2)/2; const len=Math.sqrt((x2-x1)**2+(z2-z1)**2); const ang=Math.atan2(z2-z1,x2-x1);
    const line=BABYLON.MeshBuilder.CreateBox('bs_pline'+i,{width:len,height:0.02,depth:0.045},scene); line.position.set(CXC+lx,0.03,CZC+lz); line.rotation.y=-ang; line.material=lineM; }
  // Candle ring on the chalk line
  const waxM=mat('bs_waxM'); waxM.diffuseColor=new BABYLON.Color3(0.82,0.78,0.68);
  const tipM=emitM('bs_tipM',1.0,0.62,0.22,0.95);
  for(let c=0;c<10;c++){ const ca=c/10*Math.PI*2+0.31; const cx=CXC+Math.cos(ca)*1.95, cz=CZC+Math.sin(ca)*1.95;
    const hgt=0.12+((c*37)%5)*0.02; const cnd=BABYLON.MeshBuilder.CreateCylinder('bs_candle'+c,{diameter:0.07,height:hgt,tessellation:8},scene); cnd.position.set(cx,hgt/2+0.01,cz); cnd.material=waxM;
    if(c===3||c===7){ cnd.rotation.z=0.9; cnd.position.y=0.05; }
    else { const tip=BABYLON.MeshBuilder.CreateSphere('bs_ctip'+c,{diameter:0.05,segments:6},scene); tip.position.set(cx,hgt+0.02,cz); tip.material=tipM; } }

  // ─── Grimoire lectern, facing the circle ───
  const lectM=pbr('bs_lectM',TEX.darkwood_d,TEX.darkwood_n,1,1,new BABYLON.Color3(0.16,0.11,0.07));
  [[-0.28,-0.2],[0.28,-0.2],[-0.28,0.2],[0.28,0.2]].forEach(([lx,lz],li)=>{ const legb=BABYLON.MeshBuilder.CreateBox('bs_lleg'+li,{width:0.07,height:1.05,depth:0.07},scene); legb.position.set(3.4+lx,0.52,0.9+lz); legb.material=lectM; });
  const slant=BABYLON.MeshBuilder.CreateBox('bs_ltop',{width:0.85,height:0.06,depth:0.65},scene); slant.position.set(3.4,1.13,0.9); slant.rotation.x=-0.42; slant.material=lectM;
  const pageM=mat('bs_pageM'); pageM.diffuseColor=new BABYLON.Color3(0.45,0.42,0.36); pageM.emissiveColor=new BABYLON.Color3(0.16,0.15,0.12);
  const pgL=BABYLON.MeshBuilder.CreateBox('bs_gpageL',{width:0.4,height:0.02,depth:0.55},scene); pgL.position.set(3.19,1.19,0.9); pgL.rotation.x=-0.42; pgL.rotation.y=0.10; pgL.material=pageM;
  const pgR=BABYLON.MeshBuilder.CreateBox('bs_gpageR',{width:0.4,height:0.02,depth:0.55},scene); pgR.position.set(3.61,1.19,0.9); pgR.rotation.x=-0.42; pgR.rotation.y=-0.10; pgR.material=pageM;
  const runeM=emitM('bs_runeM',0.5,0.12,0.4,0.7);
  for(let r=0;r<4;r++){ const rune=BABYLON.MeshBuilder.CreateBox('bs_rune'+r,{width:0.05,height:0.015,depth:0.05},scene); rune.position.set(3.02+r*0.25,1.235,0.78+((r%2)*0.1)); rune.material=runeM; }
  const grimoire=pgR; grimoire.name='bs_grimoire'; pgL.name='bs_grimoireL';

  // ─── Bone heap + skull, east wall ───
  const boneM=mat('bs_boneM'); boneM.diffuseColor=new BABYLON.Color3(0.4,0.35,0.25);
  [[6.15,-1.3,0.3],[6.4,-1.75,0.5],[5.95,-2.0,0.15],[6.35,-2.4,0.4],[6.1,-1.05,0.55]].forEach(([hx,hz,hy],hi)=>{ const bnh=BABYLON.MeshBuilder.CreateCylinder('bs_heapBone'+hi,{diameterTop:0.025,diameterBottom:0.04,height:0.35,tessellation:6},scene); bnh.position.set(hx,hy,hz); bhn_fix(bnh); bnh.material=boneM; });
  function bhn_fix(m){ m.rotation.set(1.2+Math.random()*0.4,Math.random()*Math.PI,0.5+Math.random()*0.6); }
  const skull=BABYLON.MeshBuilder.CreateSphere('bs_skull',{diameter:0.26,segments:10},scene); skull.position.set(6.28,0.62,-1.7); skull.scaling.y=0.85; skull.material=boneM;
  const jaw=BABYLON.MeshBuilder.CreateBox('bs_skulljaw',{width:0.16,height:0.06,depth:0.12},scene); jaw.position.set(6.28,0.49,-1.6); jaw.material=boneM;
  const eyeM=emitM('bs_skulleyeM',0.55,0.1,0.05,0.6);
  [[6.36,0.63,-1.63],[6.22,0.63,-1.63]].forEach(([ex,ey,ez],ei)=>{ const socket=BABYLON.MeshBuilder.CreateSphere('bs_skulleye'+ei,{diameter:0.05,segments:6},scene); socket.position.set(ex,ey,ez); socket.material=eyeM; });

  // ─── Specimen jars by the nook ───
  const jarGlassM=mat('bs_jglassM'); jarGlassM.diffuseColor=new BABYLON.Color3(0.1,0.14,0.10); jarGlassM.emissiveColor=new BABYLON.Color3(0.05,0.1,0.05); jarGlassM.alpha=0.55;
  const floatM=emitM('bs_jfloatM',0.45,0.55,0.15,0.8);
  [[-6.35,-0.9],[-6.35,-1.35],[-6.9,-0.65]].forEach(([jx,jz],ji)=>{ const jar=BABYLON.MeshBuilder.CreateCylinder('bs_specjar'+ji,{diameterTop:0.15,diameterBottom:0.17,height:0.3,tessellation:10},scene); jar.position.set(jx,0.15,jz); jar.material=jarGlassM;
    const spec=BABYLON.MeshBuilder.CreateSphere('bs_specobj'+ji,{diameter:0.09,segments:8},scene); spec.position.set(jx,0.17+ji*0.04,jz); spec.material=floatM; });

  // Copper alchemy still
  const copperM=mat('bs_copperM'); copperM.diffuseColor=new BABYLON.Color3(0.3,0.15,0.06); copperM.specularColor=new BABYLON.Color3(0.3,0.2,0.1); copperM.specularPower=32;
  const glassM=mat('bs_glassM'); glassM.diffuseColor=new BABYLON.Color3(0.05,0.1,0.06); glassM.emissiveColor=new BABYLON.Color3(0.04,0.15,0.08); glassM.alpha=0.5;
  const flask=BABYLON.MeshBuilder.CreateSphere('bs_flask',{diameter:0.5,segments:12},scene); flask.position.set(-3,0.6,-1); flask.material=glassM;
  const tube=BABYLON.MeshBuilder.CreateCylinder('bs_tube',{diameter:0.05,height:1.5,tessellation:8},scene); tube.position.set(-3,1.3,-1); tube.material=copperM;
  const bulb=BABYLON.MeshBuilder.CreateSphere('bs_bulb',{diameter:0.25,segments:10},scene); bulb.position.set(-3,2.1,-1); bulb.material=glassM;
  const arm=BABYLON.MeshBuilder.CreateCylinder('bs_arm',{diameter:0.04,height:0.8,tessellation:8},scene); arm.position.set(-2.7,2.1,-1); arm.rotation.z=Math.PI/2; arm.material=copperM;
  const cFlask=BABYLON.MeshBuilder.CreateSphere('bs_cflask',{diameter:0.3,segments:10},scene); cFlask.position.set(-2.3,1.8,-1); cFlask.material=glassM;
  const stand=BABYLON.MeshBuilder.CreateCylinder('bs_stand',{diameter:0.3,height:0.4,tessellation:10},scene); stand.position.set(-3,0.2,-1); stand.material=copperM;
  const heatM=emitM('bs_heatM',0.8,0.3,0.05,0.7);
  const heat=BABYLON.MeshBuilder.CreateSphere('bs_heat',{diameter:0.1,segments:6},scene); heat.position.set(-3,0.15,-1); heat.material=heatM;

  // Workbench with mortar & pestle, pouch, candle
  const benchM=pbr('bs_benchM',TEX.darkwood_d,TEX.darkwood_n,2,1,new BABYLON.Color3(0.25,0.18,0.1));
  const bench=BABYLON.MeshBuilder.CreateBox('bs_bench',{width:2.5,height:0.9,depth:1.0},scene); bench.position.set(3.6,0.45,-3); bench.material=benchM;
  const mortar=BABYLON.MeshBuilder.CreateCylinder('bs_mortar',{diameterTop:0.16,diameterBottom:0.1,height:0.14,tessellation:10},scene); mortar.position.set(3.0,0.97,-2.8); mortar.material=ironM;
  const pestle=BABYLON.MeshBuilder.CreateCylinder('bs_pestle',{diameterTop:0.02,diameterBottom:0.035,height:0.2,tessellation:6},scene); pestle.position.set(3.02,1.1,-2.75); pestle.rotation.z=0.4; pestle.material=stoneMat();
  function stoneMat(){ const s=mat('bs_stoneM'); s.diffuseColor=new BABYLON.Color3(0.35,0.34,0.3); return s; }
  const pouch=BABYLON.MeshBuilder.CreateSphere('bs_pouch',{diameter:0.22,segments:8},scene); pouch.position.set(4.1,0.97,-3.2); pouch.scaling.y=0.7; const pm=mat('bs_pouchM'); pm.diffuseColor=new BABYLON.Color3(0.16,0.1,0.06); pouch.material=pm;
  const bCandle=BABYLON.MeshBuilder.CreateCylinder('bs_bcandle',{diameter:0.06,height:0.18,tessellation:8},scene); bCandle.position.set(4.5,0.99,-2.7); bCandle.material=waxM;
  const bTip=BABYLON.MeshBuilder.CreateSphere('bs_bctip',{diameter:0.04,segments:6},scene); bTip.position.set(4.5,1.1,-2.7); bTip.material=tipM;

  // Scattered approach bones
  [[1,2.5],[2,3],[1.5,2],[0.5,3.5]].forEach(([bx,bz])=>{ const bone=BABYLON.MeshBuilder.CreateCylinder('bs_bone',{diameterTop:0.02,diameterBottom:0.03,height:0.2,tessellation:6},scene); bone.position.set(bx,0.02,bz); bone.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI); const bm=mat('bs_boneM'); bm.diffuseColor=new BABYLON.Color3(0.4,0.35,0.25); bone.material=bm; });

  // Crates
  // ── house elements ──
  makeWeb('el_bs_web1',-6.7,3.55,-5.6,0,1.05);
  makeWeb('el_bs_web2',6.7,3.55,5.6,Math.PI,1.05);
  makeCauldron('el_bs_cauldron',-3.0,0.5);
  makeSigils('el_bs_sigils',3.2,2.2,1.05);
  makeDrip('el_bs_bucket',5.5,4.6,6,4.0);

  [[-5,-4],[-4.2,-4]].forEach(([cx,cz],ci)=>{ const crate=BABYLON.MeshBuilder.CreateBox('bs_crate'+ci,{width:0.7,height:0.7,depth:0.7},scene); crate.position.set(cx,0.35,cz); const cm=mat('bs_crateM'); cm.diffuseColor=new BABYLON.Color3(0.2,0.14,0.08); crate.material=cm; });

  // Stone archway to specimen nook
  for(let a=0;a<7;a++){ const ang=(a/6)*Math.PI; const ay=0.5+Math.sin(ang)*1.2; const az=-2+Math.cos(ang)*1.0; const b=BABYLON.MeshBuilder.CreateBox('bs_sArch'+a,{width:0.25,height:0.35,depth:0.3},scene); b.position.set(-W/2+0.15,ay,az); b.material=wallM; }
  for(let s=0;s<2;s++){ const shelf=BABYLON.MeshBuilder.CreateBox('bs_nShelf'+s,{width:0.8,height:0.04,depth:0.3},scene); shelf.position.set(-W/2+0.5,1.0+s*0.6,-2); shelf.material=benchM;
    for(let j=0;j<3;j++){ const jar=BABYLON.MeshBuilder.CreateCylinder('bs_nJar'+s+j,{diameterTop:0.06,diameterBottom:0.08,height:0.18,tessellation:8},scene); jar.position.set(-W/2+0.5-0.2+j*0.2,1.1+s*0.6,-2); const jm=mat('bs_njm'+s+j); jm.diffuseColor=new BABYLON.Color3(0.2+Math.random()*0.2,0.1+Math.random()*0.1,0.05+Math.random()*0.05); jar.material=jm; }
  }

  // ─── Dead plants on the west wall ──────────────────────────────────────────
  // What hung here was four tapered cones in olive green, which read as fresh
  // bunches. These are bunches that died on the hook: black stems, shrivelled
  // leaves, and most of the leaf already on the floor underneath.
  const deadStemA=mat('bs_deadStemA'); deadStemA.diffuseColor=new BABYLON.Color3(0.300,0.250,0.180); deadStemA.emissiveColor=new BABYLON.Color3(0.085,0.070,0.048); deadStemA.specularColor=new BABYLON.Color3(0.02,0.02,0.02);
  const deadStemB=mat('bs_deadStemB'); deadStemB.diffuseColor=new BABYLON.Color3(0.420,0.380,0.300); deadStemB.emissiveColor=new BABYLON.Color3(0.115,0.100,0.075); deadStemB.specularColor=new BABYLON.Color3(0.02,0.02,0.02);
  const deadLeafM=mat('bs_deadLeafM'); deadLeafM.diffuseColor=new BABYLON.Color3(0.280,0.200,0.110); deadLeafM.emissiveColor=new BABYLON.Color3(0.080,0.056,0.030); deadLeafM.specularColor=new BABYLON.Color3(0.02,0.02,0.02); deadLeafM.backFaceCulling=false;
  const deadLeafPale=mat('bs_deadLeafPale'); deadLeafPale.diffuseColor=new BABYLON.Color3(0.440,0.380,0.270); deadLeafPale.emissiveColor=new BABYLON.Color3(0.130,0.110,0.078); deadLeafPale.specularColor=new BABYLON.Color3(0.02,0.02,0.02); deadLeafPale.backFaceCulling=false;
  const twineM=mat('bs_twineM'); twineM.diffuseColor=new BABYLON.Color3(0.135,0.105,0.070);
  const deadUmbelM=mat('bs_deadUmbelM'); deadUmbelM.diffuseColor=new BABYLON.Color3(0.460,0.420,0.330); deadUmbelM.emissiveColor=new BABYLON.Color3(0.140,0.125,0.095); deadUmbelM.specularColor=new BABYLON.Color3(0.02,0.02,0.02); deadUmbelM.backFaceCulling=false;

  const deadStemsA=[], deadStemsB=[], deadLeavesDark=[], deadLeavesPale=[], deadUmbels=[];
  function deadBunch(name,x,z,seed,bare){
    let s=seed; const rnd=()=>{ s=(s*16807)%2147483647; return s/2147483647; };
    const ceilY=H, knotY=ceilY-0.30;
    const hook=BABYLON.MeshBuilder.CreateTorus(name+'_hook',{diameter:0.055,thickness:0.012,tessellation:8},scene);
    hook.position.set(x,ceilY-0.035,z); hook.rotation.x=Math.PI/2; hook.material=ironM; hook.isPickable=false;
    const cord=BABYLON.MeshBuilder.CreateCylinder(name+'_cord',{diameter:0.009,height:0.24,tessellation:5},scene);
    cord.position.set(x,ceilY-0.16,z); cord.material=twineM; cord.isPickable=false;
    const knot=BABYLON.MeshBuilder.CreateSphere(name+'_knot',{diameter:0.075,segments:6},scene);
    knot.position.set(x,knotY,z); knot.scaling.y=0.75; knot.material=twineM; knot.isPickable=false;
    const up=new BABYLON.Vector3(0,1,0);
    function aim(mesh,dx,dy,dz){
      const dir=new BABYLON.Vector3(dx,dy,dz).normalize();
      const axis=BABYLON.Vector3.Cross(up,dir);
      if(axis.length()>1e-6){ mesh.rotationQuaternion=BABYLON.Quaternion.RotationAxis(axis.normalize(),Math.acos(BABYLON.Vector3.Dot(up,dir))); }
    }
    const nStems=bare?9:14;
    for(let i=0;i<nStems;i++){
      const ang=rnd()*Math.PI*2, lean=0.10+rnd()*0.55, len=(bare?0.26:0.34)+rnd()*0.30;
      const dx=Math.abs(Math.cos(ang))*Math.sin(lean), dz=Math.sin(ang)*Math.sin(lean), dy=-Math.cos(lean);
      const st=BABYLON.MeshBuilder.CreateCylinder(name+'_stem'+i,{diameterTop:0.013,diameterBottom:0.004,height:len,tessellation:5},scene);
      st.position.set(x+dx*len*0.5, knotY+dy*len*0.5, z+dz*len*0.5);
      aim(st,dx,dy,dz); st.isPickable=false;
      (i%3===0?deadStemsB:deadStemsA).push(st);
      if(!bare){
        const nLeaf=Math.floor(rnd()*3);
        for(let l=0;l<nLeaf;l++){
          const t=0.35+rnd()*0.6;
          const leaf=BABYLON.MeshBuilder.CreatePlane(name+'_leaf'+i+'_'+l,{width:0.026+rnd()*0.016,height:0.055+rnd()*0.04,sideOrientation:BABYLON.Mesh.DOUBLESIDE},scene);
          leaf.position.set(x+dx*len*t, knotY+dy*len*t, z+dz*len*t);
          leaf.rotation.set((rnd()-0.5)*1.6, rnd()*Math.PI, (rnd()-0.5)*1.6);
          leaf.isPickable=false;
          (rnd()>0.72?deadLeavesPale:deadLeavesDark).push(leaf);
        }
      }
    }
    const nUmb=bare?1:3;
    for(let u=0;u<nUmb;u++){
      const ang=rnd()*Math.PI*2, lean=0.35+rnd()*0.55, len=0.26+rnd()*0.26;
      const ux=Math.abs(Math.cos(ang))*Math.sin(lean), uz=Math.sin(ang)*Math.sin(lean), uy=-Math.cos(lean);
      const umb=BABYLON.MeshBuilder.CreateDisc(name+'_umbel'+u,{radius:0.030+rnd()*0.022,tessellation:7,sideOrientation:BABYLON.Mesh.DOUBLESIDE},scene);
      umb.position.set(x+ux*len, knotY+uy*len, z+uz*len);
      umb.rotation.set((rnd()-0.5)*2.2, rnd()*Math.PI*2, (rnd()-0.5)*2.2);
      umb.isPickable=false; deadUmbels.push(umb);
    }
    const strag=BABYLON.MeshBuilder.CreateCylinder(name+'_straggler',{diameterTop:0.008,diameterBottom:0.003,height:0.66,tessellation:5},scene);
    strag.position.set(x+0.05,knotY-0.30,z+0.02); strag.rotation.z=-0.22; strag.rotation.x=-0.12; strag.isPickable=false; deadStemsA.push(strag);
    const nFallen=bare?4:7;
    for(let i=0;i<nFallen;i++){
      const fl=BABYLON.MeshBuilder.CreatePlane(name+'_fallen'+i,{width:0.024+rnd()*0.02,height:0.05+rnd()*0.035,sideOrientation:BABYLON.Mesh.DOUBLESIDE},scene);
      fl.rotation.x=Math.PI/2+(rnd()-0.5)*0.35; fl.rotation.y=rnd()*Math.PI*2;
      fl.position.set(x-0.18+rnd()*0.44, 0.006+rnd()*0.012, z-0.22+rnd()*0.44);
      fl.isPickable=false;
      (rnd()>0.6?deadLeavesPale:deadLeavesDark).push(fl);
    }
    return knotY;
  }
  deadBunch('bs_dead1',-W/2+0.22,-3.0,17,false);
  deadBunch('bs_dead2',-W/2+0.22,-1.5,53,false);
  deadBunch('bs_dead3',-W/2+0.22, 0.0,91,true);
  deadBunch('bs_dead4',-W/2+0.22, 1.5,137,false);
  // stems and leaves merged per material, so four dead bunches cost five draws
  [[deadStemsA,'bs_deadStemsA',deadStemA],[deadStemsB,'bs_deadStemsB',deadStemB],[deadLeavesDark,'bs_deadLeavesDark',deadLeafM],[deadLeavesPale,'bs_deadLeavesPale',deadLeafPale],[deadUmbels,'bs_deadUmbels',deadUmbelM]].forEach(function(cfg){
    if(!cfg[0].length) return;
    const merged=BABYLON.Mesh.MergeMeshes(cfg[0],true,true,undefined,false,false);
    if(merged){ merged.name=cfg[1]; merged.material=cfg[2]; merged.isPickable=false; }
  });
  // a dim warm catch on the wall so the dead bunches read, without lighting the room
  const herbL=new BABYLON.PointLight('bs_herbL',new BABYLON.Vector3(-W/2+0.9,3.15,-0.75),scene);
  herbL.diffuse=new BABYLON.Color3(0.88,0.66,0.38); herbL.intensity=1.00; herbL.range=4.0;

  // ─── The portrait in the cellar ────────────────────────────────────────────
  // Hung on the east wall, facing the cauldron: an oil portrait of a man in his
  // sixties, varnished brown and never cleaned. Not Helga. The name on the plate
  // is the first name cut into the wall opposite.
  const bpX = W/2 - 0.10, bpY = 2.34, bpZ = 0.95;
  const bpW = 0.92, bpH = 1.16;
  const bpTex = new BABYLON.DynamicTexture('bs_portTex', {width:512, height:646}, scene, true);
  (function paintPortrait(){
    const c = bpTex.getContext(), w = 512, h = 646;
    // ground: brown-black, warm behind the head
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#241c14'); bg.addColorStop(0.55, '#1b140f'); bg.addColorStop(1, '#120d09');
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    const glow = c.createRadialGradient(256, 290, 30, 256, 290, 300);
    glow.addColorStop(0, 'rgba(120,92,58,0.55)'); glow.addColorStop(1, 'rgba(120,92,58,0)');
    c.fillStyle = glow; c.fillRect(0, 0, w, h);

    // coat: broad shoulders, dark green-black wool
    const coat = c.createLinearGradient(70, 470, 442, 646);
    coat.addColorStop(0, '#1a1a17'); coat.addColorStop(0.45, '#26251f'); coat.addColorStop(1, '#111110');
    c.fillStyle = coat;
    c.beginPath();
    c.moveTo(150, 646); c.lineTo(160, 520);
    c.quadraticCurveTo(190, 470, 256, 462);
    c.quadraticCurveTo(322, 470, 352, 520);
    c.lineTo(362, 646); c.closePath(); c.fill();
    // lapel shadows
    c.strokeStyle = 'rgba(8,8,7,0.55)'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(214, 470); c.quadraticCurveTo(232, 540, 226, 646); c.stroke();
    c.beginPath(); c.moveTo(300, 470); c.quadraticCurveTo(282, 540, 290, 646); c.stroke();

    // neck
    c.fillStyle = '#8d6a4e';
    c.beginPath(); c.moveTo(216, 372); c.lineTo(296, 372); c.lineTo(306, 466); c.lineTo(206, 466); c.closePath(); c.fill();
    c.fillStyle = 'rgba(60,38,24,0.55)';
    c.beginPath(); c.moveTo(216, 372); c.lineTo(250, 372); c.lineTo(246, 470); c.lineTo(206, 466); c.closePath(); c.fill();

    // collar and stock
    c.fillStyle = '#d8d0bd';
    c.beginPath(); c.moveTo(198, 452); c.lineTo(256, 500); c.lineTo(314, 452); c.lineTo(330, 476); c.lineTo(256, 536); c.lineTo(182, 476); c.closePath(); c.fill();
    c.fillStyle = 'rgba(150,142,126,0.65)';
    c.beginPath(); c.moveTo(256, 500); c.lineTo(314, 452); c.lineTo(330, 476); c.lineTo(256, 536); c.closePath(); c.fill();
    c.fillStyle = '#b9ad96';
    c.beginPath(); c.ellipse(256, 512, 40, 22, 0, 0, Math.PI * 2); c.fill();

    // head
    c.fillStyle = '#a67b58';
    c.beginPath(); c.ellipse(256, 300, 96, 120, 0, 0, Math.PI * 2); c.fill();
    // shadow side (light from the left)
    c.fillStyle = 'rgba(74,48,30,0.42)';
    c.beginPath(); c.ellipse(292, 306, 70, 112, 0, 0, Math.PI * 2); c.fill();
    // ears
    c.fillStyle = '#966c4c';
    c.beginPath(); c.ellipse(162, 312, 15, 26, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(350, 312, 15, 26, 0, 0, Math.PI * 2); c.fill();

    // hair: iron grey, receding, brushed back
    c.fillStyle = '#8e8b84';
    c.beginPath();
    c.moveTo(162, 268); c.quadraticCurveTo(176, 168, 256, 158);
    c.quadraticCurveTo(336, 168, 350, 268);
    c.quadraticCurveTo(332, 216, 300, 206);
    c.quadraticCurveTo(256, 226, 212, 206);
    c.quadraticCurveTo(180, 216, 162, 268); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(190,186,178,0.45)'; c.lineWidth = 2;
    for (let i = 0; i < 22; i++) {
      const t = i / 21, sx = 176 + t * 160;
      c.beginPath(); c.moveTo(sx, 168 + Math.sin(t * 3) * 12); c.quadraticCurveTo(sx + 8, 196, sx + 4, 214); c.stroke();
    }

    // brows
    c.strokeStyle = '#6d6a63'; c.lineWidth = 9; c.lineCap = 'round';
    c.beginPath(); c.moveTo(196, 274); c.quadraticCurveTo(222, 262, 246, 272); c.stroke();
    c.beginPath(); c.moveTo(268, 272); c.quadraticCurveTo(294, 262, 318, 274); c.stroke();

    // eyes: deep set, hooded
    function eye(ex, ey, sc) {
      c.fillStyle = '#cbbba2';
      c.beginPath(); c.ellipse(ex, ey, 22 * sc, 11 * sc, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#5d4a33';
      c.beginPath(); c.arc(ex, ey, 9 * sc, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#171310';
      c.beginPath(); c.arc(ex, ey, 4.5 * sc, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(238,232,214,0.85)';
      c.beginPath(); c.arc(ex - 3 * sc, ey - 3 * sc, 2.2 * sc, 0, Math.PI * 2); c.fill();
      // upper lid
      c.strokeStyle = 'rgba(50,32,20,0.9)'; c.lineWidth = 4 * sc;
      c.beginPath(); c.moveTo(ex - 22 * sc, ey - 6 * sc); c.quadraticCurveTo(ex, ey - 16 * sc, ex + 22 * sc, ey - 6 * sc); c.stroke();
      // lower bag
      c.strokeStyle = 'rgba(70,46,30,0.5)'; c.lineWidth = 3 * sc;
      c.beginPath(); c.moveTo(ex - 18 * sc, ey + 12 * sc); c.quadraticCurveTo(ex, ey + 18 * sc, ex + 18 * sc, ey + 12 * sc); c.stroke();
    }
    eye(222, 300, 1); eye(292, 300, 0.94);

    // nose
    c.strokeStyle = 'rgba(58,36,22,0.75)'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(250, 306); c.quadraticCurveTo(238, 342, 236, 356); c.stroke();
    c.strokeStyle = 'rgba(214,178,140,0.5)'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(246, 306); c.quadraticCurveTo(238, 336, 240, 350); c.stroke();
    c.fillStyle = 'rgba(46,28,18,0.8)';
    c.beginPath(); c.ellipse(238, 362, 8, 5, 0.2, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(272, 362, 8, 5, -0.2, 0, Math.PI * 2); c.fill();

    // mouth: closed, turned down
    c.strokeStyle = 'rgba(66,34,26,0.9)'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(222, 398); c.quadraticCurveTo(256, 388, 292, 398); c.stroke();
    c.strokeStyle = 'rgba(180,132,104,0.55)'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(228, 410); c.quadraticCurveTo(256, 418, 286, 410); c.stroke();
    // nasolabial folds and chin
    c.strokeStyle = 'rgba(72,44,28,0.4)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(230, 356); c.quadraticCurveTo(216, 384, 224, 404); c.stroke();
    c.beginPath(); c.moveTo(284, 356); c.quadraticCurveTo(300, 384, 292, 404); c.stroke();
    c.fillStyle = 'rgba(214,176,138,0.22)';
    c.beginPath(); c.ellipse(256, 424, 26, 14, 0, 0, Math.PI * 2); c.fill();

    // craquelure
    c.strokeStyle = 'rgba(20,12,6,0.30)'; c.lineWidth = 1;
    for (let i = 0; i < 190; i++) {
      let x = Math.random() * w, y = Math.random() * h;
      c.beginPath(); c.moveTo(x, y);
      for (let s = 0; s < 4; s++) { x += (Math.random() - 0.5) * 26; y += (Math.random() - 0.5) * 26; c.lineTo(x, y); }
      c.stroke();
    }
    // a long crack through the varnish
    c.strokeStyle = 'rgba(200,190,170,0.20)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(96, 60); c.quadraticCurveTo(210, 210, 300, 330); c.quadraticCurveTo(390, 450, 470, 610); c.stroke();

    // yellowed varnish and grime
    c.fillStyle = 'rgba(126,92,34,0.13)'; c.fillRect(0, 0, w, h);
    const vg = c.createRadialGradient(256, 300, 120, 256, 320, 400);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)');
    c.fillStyle = vg; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) {
      c.fillStyle = 'rgba(30,20,10,' + (0.05 + Math.random() * 0.12) + ')';
      c.beginPath(); c.arc(Math.random() * w, Math.random() * h, 2 + Math.random() * 9, 0, Math.PI * 2); c.fill();
    }
  })();
  bpTex.update();
  const bpM = mat('bs_portM'); bpM.diffuseTexture = bpTex; bpM.emissiveTexture = bpTex;
  bpM.emissiveColor = new BABYLON.Color3(0.62, 0.56, 0.46);
  bpM.specularColor = new BABYLON.Color3(0.02, 0.02, 0.02);
  bpM.backFaceCulling = false;
  const bpCanvas = BABYLON.MeshBuilder.CreatePlane('bs_portrait', {width:bpW, height:bpH}, scene);
  bpCanvas.position.set(bpX, bpY, bpZ); bpCanvas.rotation.y = -Math.PI/2; bpCanvas.material = bpM;

  // frame: dark gilt, hung a touch crooked
  const bpFrameM = mat('bs_portFrameM');
  bpFrameM.diffuseColor = new BABYLON.Color3(0.205, 0.145, 0.062);
  bpFrameM.specularColor = new BABYLON.Color3(0.22, 0.17, 0.09); bpFrameM.specularPower = 22;
  const bpFw = bpW + 0.24, bpFh = bpH + 0.24, bpFrt = 0.075, bpFd = 0.075, bpFx = bpX - 0.035;
  [[0, bpFh/2 - bpFrt/2, bpFw, bpFrt], [0, -bpFh/2 + bpFrt/2, bpFw, bpFrt]].forEach(function(bar){
    const b = BABYLON.MeshBuilder.CreateBox('bs_portraitF', {width:bpFd, height:bar[3], depth:bar[2]}, scene);
    b.position.set(bpFx, bpY + bar[1], bpZ); b.material = bpFrameM;
  });
  [[bpFw/2 - bpFrt/2, 0, bpFrt, bpFh], [-bpFw/2 + bpFrt/2, 0, bpFrt, bpFh]].forEach(function(bar){
    const b = BABYLON.MeshBuilder.CreateBox('bs_portraitF', {width:bpFd, height:bar[3], depth:bar[2]}, scene);
    b.position.set(bpFx, bpY, bpZ + bar[0]); b.material = bpFrameM;
  });
  // brass plate with the name worn nearly smooth
  const bpPlateTex = new BABYLON.DynamicTexture('bs_portPlateTex', {width:256, height:64}, scene, true);
  (function(){
    const c = bpPlateTex.getContext();
    c.fillStyle = '#5d4a24'; c.fillRect(0, 0, 256, 64);
    c.fillStyle = 'rgba(120,98,52,0.9)'; c.fillRect(4, 4, 248, 56);
    c.fillStyle = 'rgba(38,30,16,0.85)'; c.font = 'bold 30px Georgia, serif'; c.textAlign = 'center';
    c.fillText('ALDRIC', 128, 44);
    for (let i = 0; i < 26; i++) {
      c.strokeStyle = 'rgba(96,78,42,' + (0.25 + Math.random() * 0.35) + ')'; c.lineWidth = 1 + Math.random() * 2;
      const y = Math.random() * 64;
      c.beginPath(); c.moveTo(Math.random() * 256, y); c.lineTo(Math.random() * 256, y + (Math.random() - 0.5) * 6); c.stroke();
    }
  })();
  bpPlateTex.update();
  const bpPlateM = mat('bs_portPlateM'); bpPlateM.diffuseTexture = bpPlateTex; bpPlateM.emissiveTexture = bpPlateTex;
  bpPlateM.emissiveColor = new BABYLON.Color3(0.30, 0.25, 0.14); bpPlateM.backFaceCulling = false;
  const bpPlate = BABYLON.MeshBuilder.CreatePlane('bs_portPlate', {width:0.26, height:0.065}, scene);
  bpPlate.position.set(bpFx - 0.045, bpY - bpFh/2 + 0.045, bpZ); bpPlate.rotation.y = -Math.PI/2; bpPlate.material = bpPlateM;
  // the nail it hangs on
  const bpNailM = mat('bs_portNailM'); bpNailM.diffuseColor = new BABYLON.Color3(0.09, 0.09, 0.10);
  const bpNail = BABYLON.MeshBuilder.CreateCylinder('bs_portNail', {diameter:0.022, height:0.05, tessellation:6}, scene);
  bpNail.position.set(bpX, bpY + bpFh/2 + 0.03, bpZ); bpNail.rotation.z = Math.PI/2; bpNail.material = bpNailM;
  // No picture light. The portrait used to carry its own point light, which put
  // this room at twelve lights, one more than any other room in the house, and
  // that is the build where the basement stopped drawing on Mel's machine. The
  // varnish reads off its own emissive and the lamp light, measurably unchanged
  // (centre 25.2 before, 25.3 after), and the room is back to eleven lights.
  interactables.set('bs_portrait', 'bs_portrait');
  interactables.set('bs_portraitF', 'bs_portrait');
  interactables.set('bs_portPlate', 'bs_portrait');

  // Lights
  const winLight=new BABYLON.PointLight('bs_wL',new BABYLON.Vector3(0,3,-D/2+1),scene);
  winLight.diffuse=new BABYLON.Color3(0.1,0.3,0.15); winLight.intensity=1.5; winLight.range=18;
  const stillLight=new BABYLON.PointLight('bs_sL',new BABYLON.Vector3(-3,1.5,-1),scene);
  stillLight.diffuse=new BABYLON.Color3(0.4,0.8,0.3); stillLight.intensity=1.8; stillLight.range=9;
  const spillLight=new BABYLON.PointLight('bs_pL',new BABYLON.Vector3(CXC,CY-CHH-0.12,CZC),scene);
  spillLight.diffuse=new BABYLON.Color3(0.24,0.60,0.22); spillLight.intensity=1.5; spillLight.range=6;
  const shellLight=new BABYLON.PointLight('bs_shellL',new BABYLON.Vector3(CXC,rimY+0.30,CZC+0.62),scene);
  shellLight.diffuse=new BABYLON.Color3(0.30,0.72,0.28); shellLight.intensity=1.0; shellLight.range=4;
  const brewLight=new BABYLON.PointLight('bs_brewL',new BABYLON.Vector3(CXC,BREWY+0.18,CZC),scene);
  brewLight.diffuse=new BABYLON.Color3(0.25,0.75,0.28); brewLight.intensity=1.0; brewLight.range=10;
  const lampLight=new BABYLON.PointLight('bs_lL',new BABYLON.Vector3(3.6,1.5,-3),scene);
  lampLight.diffuse=new BABYLON.Color3(0.7,0.4,0.1); lampLight.intensity=2.6; lampLight.range=12;
  const ambient=new BABYLON.HemisphericLight('bs_amb',new BABYLON.Vector3(0,1,0),scene);
  ambient.intensity=0.55; ambient.diffuse=new BABYLON.Color3(0.1,0.15,0.12); ambient.groundColor=new BABYLON.Color3(0.08,0.03,0.02);

  let ft=0;
  function flk(base,amp,sp,off){ return base+amp*(Math.sin(ft*sp+off)*0.5+Math.sin(ft*sp*2.3+off*1.7)*0.3+Math.sin(ft*sp*0.41+off*0.9)*0.2); }
  scene.registerBeforeRender(()=>{
    ft+=engine.getDeltaTime()*0.001;
    stillLight.intensity=flk(1.0,0.2,1.8,0.5);
    spillLight.intensity=flk(1.5,0.3,3.2,1.5);
    shellLight.intensity=flk(1.0,0.18,1.3,0.8);
    brewLight.intensity=flk(1.0,0.25,0.9,2.5);
    lampLight.intensity=flk(1.5,0.2,2.1,2.0);
    if(heat) heat.material.emissiveColor=new BABYLON.Color3(flk(0.8,0.2,4,0),flk(0.3,0.1,4,1),0.02);
    // brew glow pulse
    brewM.emissiveColor=new BABYLON.Color3(flk(0.10,0.03,0.8,0.3),flk(0.42,0.08,0.8,0.3),flk(0.16,0.03,0.8,0.3));
    bubbles.forEach((bub,bI)=>{ const ba=ft*0.7+bI*2.1; const br=BRAD*(0.55+0.28*Math.sin(bI*2.4));
      bub.position.set(CXC+Math.cos(ba)*br, BREWY+0.035*Math.abs(Math.sin(ba*1.7)), CZC+Math.sin(ba)*br);
      bub.scaling.setAll(0.7+0.5*Math.abs(Math.sin(ba*1.7))); });
  });

  interactables.set('bs_flask','still'); interactables.set('bs_bulb','still'); interactables.set('bs_tube','still');
  interactables.set('bs_greatcauldron','hungcauldron'); interactables.set('bs_gcrim','hungcauldron'); interactables.set('bs_brew','hungcauldron'); for(let k=0;k<3;k++){ interactables.set('bs_chain'+k,'hungcauldron'); interactables.set('bs_glug'+k,'hungcauldron'); }
  interactables.set('bs_pent','pentagram'); interactables.set('bs_pline0','pentagram');
  interactables.set('bs_bone','bones'); interactables.set('bs_skull','bones');
  for(let hb=0;hb<5;hb++) interactables.set('bs_heapBone'+hb,'bones');
  interactables.set('bs_grimoire','grimoire'); interactables.set('bs_grimoireL','grimoire');
  interactables.set('bs_specjar0','specimens'); interactables.set('bs_specjar1','specimens'); interactables.set('bs_specjar2','specimens');
  interactables.set('bs_bench','bsworkbench');

  // The flight up to the entrance hall, climbing toward the doorway in the front
  // wall rather than descending into a hole in the floor.
  makeStairs('door_entrance', 0, D/2, Math.PI, {mode:'upIn', steps:7, rise:0.17, run:0.30, width:1.7});
  // The flight brings its own dim light. The cellar carries a fixed light budget
  // and a desktop GPU that will not fit one more source into a shader draws the
  // whole room empty, so this one is dropped.
  const stairGlow = scene.getLightByName('door_entrance_L');
  if (stairGlow) stairGlow.dispose();

  // Invisible surface over the stairwell opening, so the whole hole answers a tap.
  const entPick = BABYLON.MeshBuilder.CreateBox('bs_entPick', {width: 2.0, height: 0.02, depth: 2.7}, scene);
  entPick.position.set(0, 0.012, 4.6);
  entPick.visibility = 0;
  entPick.isPickable = true;
  interactables.set('bs_entPick', 'door_entrance');

  makeRoomSwitch('basement', 1.70, 1.40, 5.80, Math.PI);
  interactables.set('door_entrance','door_entrance');

  // ── the names, cut into the brick, in the order they went ───────────────────
  const cnTex = new BABYLON.DynamicTexture('bs_namesTex', {width:512, height:384}, scene, false);
  const cnCtx = cnTex.getContext();
  cnCtx.fillStyle = '#2a2622'; cnCtx.fillRect(0, 0, 512, 384);
  cnCtx.fillStyle = '#7a6d5c'; cnCtx.font = 'bold 11px serif';
  const cnNames = ['ALDRIC','MARA','TOBIAS','ELSPETH','ROWAN','HEDDA','CASSIUS','ILSE','BARNABY','ODILE','GUNTHER','MIRA','ANSELM','THEA','LORENZ','GRETA','EMIL','SIGRID','KASPAR','NELL','RUFUS','AGNES','JONAS','BRIGID','OTTO','LIESL','HUGO','MAGDA','FELIX','IRMA'];
  let cnK = 0;
  for (let cnCol = 0; cnCol < 6; cnCol++) {
    for (let cnRow = 0; cnRow < 13; cnRow++) {
      cnCtx.fillText(cnNames[cnK % cnNames.length], 18 + cnCol * 82, 26 + cnRow * 27);
      cnK++;
    }
  }
  cnTex.update();
  const cnM = mat('bs_namesWallM'); cnM.diffuseTexture = cnTex; cnM.emissiveColor = new BABYLON.Color3(0.055,0.048,0.040);
  cnM.backFaceCulling = false;
  const cnWall = BABYLON.MeshBuilder.CreatePlane('bs_namesWall', {width:2.6, height:1.9}, scene);
  cnWall.position.set(-W/2 + 0.07, 1.55, -2.00); cnWall.rotation.y = Math.PI/2; cnWall.material = cnM;
  const cnCandleM = mat('bs_cnCandleM'); cnCandleM.diffuseColor = new BABYLON.Color3(0.55,0.50,0.40);
  const cnCandleEm = mat('bs_cnCandleEmM'); cnCandleEm.emissiveColor = new BABYLON.Color3(0.55,0.32,0.10);
  for (let i = 0; i < 5; i++) {
    const ch = 0.10 + 0.05 * (i % 3);
    const c = BABYLON.MeshBuilder.CreateCylinder('bs_cnCandle' + i, {diameter:0.055, height:ch, tessellation:10}, scene);
    c.position.set(-W/2 + 0.22, ch/2, -3.00 + i * 0.45); c.material = cnCandleM;
    const fl = BABYLON.MeshBuilder.CreateSphere('bs_cnFlame' + i, {diameter:0.032, segments:6}, scene);
    fl.position.set(-W/2 + 0.22, ch + 0.02, -3.00 + i * 0.45); fl.material = cnCandleEm;
    interactables.set('bs_cnCandle' + i, 'carved_names');
    interactables.set('bs_cnFlame' + i, 'carved_names');
  }
  interactables.set('bs_namesWall','carved_names');

  // ── what she wired back together ──────────────────────────────────────────
  // A fox hanging at eye height off the stairs, a second one assembled on the
  // floor, a rat, and fish bones left on the bench.
  makeSkeleton('bs_skelFoxHang', 'quad', -2.60, 3.02, 3.40, {s:1.15, rotY:0.9, key:'wired_fox'});
  specimenWire('bs_skelFoxWire', -2.60, 3.40, 4.0, 3.27);
  makeSkeleton('bs_skelFoxFloor', 'quad', -4.30, 0.02, 3.10, {s:1.45, rotY:0.7});
  makeSkeleton('bs_skelRat', 'quad', 4.60, 0.02, 3.70, {s:0.45, rotY:1.2});
  const bsPlateM = mat('bs_skelPlateM'); bsPlateM.diffuseColor = new BABYLON.Color3(0.50,0.47,0.40);
  const bsPlate = BABYLON.MeshBuilder.CreateCylinder('bs_skelPlate', {diameter:0.26, height:0.012, tessellation:16}, scene);
  bsPlate.position.set(2.70, 0.936, -3.15); bsPlate.material = bsPlateM; bsPlate.isPickable = false;
  makeSkeleton('bs_skelFish', 'fish', 2.70, 0.952, -3.15, {s:0.85, rotY:1.35});

  // ── what grows in a cellar that has been damp for two centuries ───────────
  // Clusters along the walls and in every corner, tight to the stone where the
  // damp collects. The big one in the far right corner carries her card.
  makeCrystalCluster('bs_crystalHero', 5.85, -4.85, {n:16, size:1.35, mix:'mixed', rot:0.4, seed:11, key:'crystal_cluster'});
  makeCrystalCluster('bs_crystalSE', 5.95, 4.75, {n:11, size:1.00, mix:'amethyst', rot:1.1, seed:23});
  makeCrystalCluster('bs_crystalSW', -5.85, 4.70, {n:12, size:1.05, mix:'amethyst', rot:2.3, seed:31});
  makeCrystalCluster('bs_crystalNW', -5.90, -4.95, {n:8, size:0.85, mix:'quartz', rot:0.8, seed:43});
  makeCrystalCluster('bs_crystalE', 6.20, 2.30, {n:9, size:0.90, mix:'amethyst', rot:1.9, seed:57});
  makeCrystalCluster('bs_crystalW', -6.20, 1.90, {n:7, size:0.75, mix:'mixed', rot:2.7, seed:61});
  makeCrystalCluster('bs_crystalStill', -5.70, -2.90, {n:8, size:0.80, mix:'green', rot:0.2, seed:73});
  makeCrystalCluster('bs_crystalBench', 1.90, -3.70, {n:7, size:0.70, mix:'quartz', rot:1.5, seed:83});
  makeCrystalCluster('bs_crystalLectern', 4.90, 1.90, {n:8, size:0.80, mix:'amethyst', rot:2.1, seed:97});
  makeCrystalCluster('bs_crystalFront', -2.40, 5.35, {n:9, size:0.90, mix:'mixed', rot:0.9, seed:101});
  makeCrystalCluster('bs_crystalBack', -2.00, -5.35, {n:7, size:0.75, mix:'amethyst', rot:1.3, seed:113});
  // one small cluster on the bench itself, where she works
  makeCrystalCluster('bs_crystalOnBench', 4.35, -2.85, {n:6, size:0.55, mix:'amethyst', rot:0.6, seed:127, y:0.92});
}

// ─── ATTIC ────────────────────────────────────────────────────────────────────
