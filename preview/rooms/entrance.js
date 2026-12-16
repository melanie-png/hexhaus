function buildEntranceHall(){
  // ── MATERIALS ──────────────────────────────────────────────────────────────
  // Dark plaster walls with warm green-brown tint (witch's cottage, not Victorian)
  const wallM = pbr('wallM', TEX.plaster_d, TEX.plaster_n, 3, 2,
    new BABYLON.Color3(0.52, 0.55, 0.46));

  const floorM = pbr('floorM', TEX.wood_d, TEX.wood_n, 5, 4, new BABYLON.Color3(0.48, 0.36, 0.25));
  floorM.specularColor = new BABYLON.Color3(0.06, 0.04, 0.02); floorM.specularPower = 20;

  // Dark wood beam ceiling
  const ceilM = pbr('ceilM', TEX.beam_d, TEX.beam_n, 4, 3,
    new BABYLON.Color3(0.25, 0.19, 0.12));

  // Dark wood for furniture/trim
  const woodM = pbr('woodM', TEX.darkwood_d, TEX.darkwood_n, 3, 2,
    new BABYLON.Color3(0.42, 0.31, 0.19));

  // Stone for fireplace
  const stoneM = pbr('stoneM', TEX.rock_d, TEX.rock_n, 2, 2,
    new BABYLON.Color3(0.54, 0.51, 0.46));

  // ── ROOM SHELL ─────────────────────────────────────────────────────────────
  const W=18, D=12, H=4.8;
  // Override global fog for this room (warmer, lighter)
  scene.fogColor = new BABYLON.Color3(0.08, 0.06, 0.05);
  scene.fogDensity = 0.012;
  scene.clearColor = new BABYLON.Color4(0.03, 0.025, 0.02, 1);

  // Floor
  // Floor with a stairwell opening cut at the right wall (x 7..9, z 2.05..3.95) —
  // the flight to the library descends through it.
  floorPiece('floor',  W-2, D,            -1, 0,                        floorM, 5/16, 4/12);
  floorPiece('floorB', 2,   2.05+D/2,      8, (2.05-D/2)/2,             floorM, 5/16, 4/12);   // z -6 .. 2.05
  floorPiece('floorC', 2,   (D/2)-3.95,    8, 3.95+(D/2-3.95)/2,        floorM, 5/16, 4/12);

  // Ceiling
  const ceil = BABYLON.MeshBuilder.CreatePlane('ceil',{width:W,height:D},scene);
  ceil.position.y = H; ceil.rotation.x = Math.PI/2;
  ceilM.backFaceCulling = false; ceil.material = ceilM;

  // Walls
  function wall(name,w,h,pos,rotY){
    const m = BABYLON.MeshBuilder.CreatePlane(name,{width:w,height:h},scene);
    m.position.copyFrom(pos); m.rotation.y = rotY;
    const wm = wallM.clone(name+'_m'); wm.backFaceCulling = false;
    m.material = wm; return m;
  }
  // The front wall was solid, so once you were inside there was no way back out
  // except the basement door. It now carries the front door, centred, with the
  // night showing in the gap round the leaf.
  doorwayWall('wFront', W, H, 0, D/2, Math.PI, wallM, [{dx: 0, dz: D/2, dw: 1.62, dh: 2.72}]);

  // Stone surround, threshold, and the dark of the porch beyond the opening.
  const eDSM = mat('e_doorStoneM');
  eDSM.diffuseColor  = new BABYLON.Color3(0.20, 0.195, 0.185);
  eDSM.specularColor = new BABYLON.Color3(0.05, 0.05, 0.05);
  for (const sd of [-1, 1]) {
    const jamb = BABYLON.MeshBuilder.CreateBox('e_doorJamb'+(sd<0?'L':'R'), {width:0.17, height:2.92, depth:0.24}, scene);
    jamb.position.set(sd*0.90, 1.46, D/2 - 0.05); jamb.material = eDSM;
  }
  const eDLintel = BABYLON.MeshBuilder.CreateBox('e_doorLintel', {width:2.12, height:0.20, depth:0.26}, scene);
  eDLintel.position.set(0, 2.82, D/2 - 0.05); eDLintel.material = eDSM;
  const eDThresh = BABYLON.MeshBuilder.CreateBox('e_doorThreshold', {width:1.92, height:0.05, depth:0.46}, scene);
  eDThresh.position.set(0, 0.025, D/2 - 0.16); eDThresh.material = eDSM; eDThresh.isPickable = false;

  // night air in the opening, dim enough to read as outside rather than a lamp
  const eDNightM = mat('e_doorNightM');
  eDNightM.diffuseColor  = new BABYLON.Color3(0.020, 0.028, 0.042);
  eDNightM.emissiveColor = new BABYLON.Color3(0.055, 0.075, 0.110);
  eDNightM.specularColor = new BABYLON.Color3(0, 0, 0);
  eDNightM.backFaceCulling = false;
  const eDNight = BABYLON.MeshBuilder.CreatePlane('e_doorNight', {width:1.60, height:2.70}, scene);
  eDNight.position.set(0, 1.35, D/2 + 0.22); eDNight.rotation.y = Math.PI; eDNight.material = eDNightM; eDNight.isPickable = false;

  // the door itself: first click swings it, second walks you out to the porch
  buildDoor('door_exterior', 0, D/2 - 0.07, 0, 1.40, 2.60);
  // Walls with real doorways — the doors open and close like doors.
  doorwayWall('e_wB', W, H, 0, -D/2, 0, wallM, [
    {dx: W/2-2.5, dz:-D/2, dw:1.3, dh:2.5},
    {dx:-5.2,    dz:-D/2, dw:1.9, dh:4.2}   // the opening the landing flight climbs through
  ]);
  doorwayWall('e_wL', D, H, -W/2, 0, Math.PI/2, wallM, [{dx:-W/2, dz:3, dw:1.5, dh:2.5}]);
  // Solid: the basement flight goes down through the floor, so this wall had a
  // 2m hole cut in it for no reason.
  wall('e_wR', D, H, new BABYLON.Vector3(W/2, H/2, 0), -Math.PI/2);
  makeStairs('door_basement', W/2, 3, -Math.PI/2, {mode:'downIn', steps:6, rise:0.17, run:0.30, width:1.9});   // down to the basement, through the floor opening

  // That flight is below floor level with no light reaching it, so it read as a
  // black hole. A little self-illumination on the treads plus a soft glow at the
  // foot of the stairs makes it read, without spending a ninth light.
  const bsTreadM = scene.getMaterialByName('door_basement_stM');
  if (bsTreadM) bsTreadM.emissiveColor = new BABYLON.Color3(0.115, 0.082, 0.048);
  const bsRailM = scene.getMaterialByName('door_basement_railM');
  if (bsRailM) bsRailM.emissiveColor = new BABYLON.Color3(0.075, 0.052, 0.030);

  const bsGlowTex = new BABYLON.DynamicTexture('bs_glowTex', {width: 128, height: 128}, scene, false);
  const bgc = bsGlowTex.getContext();
  const bgrad = bgc.createRadialGradient(64, 64, 0, 64, 64, 64);
  bgrad.addColorStop(0.00, 'rgba(255,206,150,0.85)');
  bgrad.addColorStop(0.45, 'rgba(196,140,80,0.40)');
  bgrad.addColorStop(1.00, 'rgba(0,0,0,0)');
  bgc.fillStyle = bgrad; bgc.fillRect(0, 0, 128, 128);
  bsGlowTex.update(); bsGlowTex.hasAlpha = true;
  const bsGlowM = mat('bs_glowM');
  bsGlowM.emissiveTexture = bsGlowTex;
  bsGlowM.opacityTexture  = bsGlowTex;
  bsGlowM.disableLighting = true;
  bsGlowM.backFaceCulling = false;
  const bsGlowPlane = BABYLON.MeshBuilder.CreatePlane('bs_glowPlane', {size: 1.9}, scene);
  bsGlowPlane.position.set(W/2 - 0.10, -0.62, 3.0);
  bsGlowPlane.rotation.y = -Math.PI/2;
  bsGlowPlane.material = bsGlowM;
  bsGlowPlane.isPickable = false;

  // The stairwell is an open hole in the floor, so a tap on the dark gap hit
  // nothing at all. This invisible surface spans the whole opening.
  const bsPick = BABYLON.MeshBuilder.CreateBox('e_bsPick', {width: 2.0, height: 0.02, depth: 1.9}, scene);
  bsPick.position.set(8.0, 0.012, 3.0);
  bsPick.visibility = 0;
  bsPick.isPickable = true;
  interactables.set('e_bsPick', 'door_basement');
  makeStairs('door_landing', -5.2, -D/2-0.15, 0, {mode:'up', steps:10, rise:0.26, run:0.28, width:1.7});          // up to the landing, head at the wall

  // The wall above is cut floor-to-4.2 at the stair head, which would leave a
  // hole all the way down. Plug everything below the ninth tread so the opening
  // reads as a first-floor doorway and not a missing panel of wall.
  const stSill = 2.35;
  const stairPlug = BABYLON.MeshBuilder.CreatePlane('e_wB_stairPlug', {width:1.9, height:stSill}, scene);
  stairPlug.position.set(-5.2, stSill/2, -D/2);
  stairPlug.material = cloneWallMat(wallM, 'e_wB_stairPlug_m', 1.9/W, stSill/H);

  // The dark beyond, so the opening reads as a passage. Emissive, not a light:
  // this room is already at its eight-light budget.
  const beyondM = mat('e_wB_beyondM');
  beyondM.diffuseColor  = new BABYLON.Color3(0.010, 0.008, 0.006);
  beyondM.emissiveColor = new BABYLON.Color3(0.055, 0.035, 0.018);
  beyondM.specularColor = new BABYLON.Color3(0, 0, 0);
  // The opening at the head of the flight is what you aim at, but only the
  // treads and the threshold were registered, so most of the hole did nothing.
  // This spans the whole opening.
  const stairPick = BABYLON.MeshBuilder.CreateBox('e_stairPick', {width: 1.9, height: 1.85, depth: 0.6}, scene);
  stairPick.position.set(-5.2, 3.275, -5.85);
  stairPick.visibility = 0;
  stairPick.isPickable = true;
  interactables.set('e_stairPick', 'door_landing');

  const beyond = BABYLON.MeshBuilder.CreatePlane('e_wB_beyond', {width:1.9, height:4.2-stSill}, scene);
  beyond.position.set(-5.2, (stSill+4.2)/2, -D/2-0.06);
  beyond.material = beyondM;
  // Moonlit windows. Only the front wall faces outside: the living room is
  // through the left wall and the kitchen through the right, so the two side
  // squares were lighting rooms, not the night. Both survivors are on the
  // front, matched in size and height either side of the door.
  makeWindow('win_eF1', -4.5, 2.8, D/2, Math.PI, 1.6, 2.0, {seed:7,  glow:0.58, cols:2, rows:3});
  makeWindow('win_eF2',  4.5, 2.8, D/2, Math.PI, 1.6, 2.0, {seed:11, glow:0.58, cols:2, rows:3});

  // ── house elements ──
  makeWeb('el_entr_web1',-8.6,4.5,5.55,0,1.0);
  makeWeb('el_entr_web2',-8.95,3.05,-0.8,Math.PI/2,0.8);
  makeDust('el_entr_dust',-4.5,2.6,5.1);
  makeWax('el_entr_wax1',-0.4,4.72); makeWax('el_entr_wax2',0.55,4.6,0.10); makeWax('el_entr_wax3',-0.85,4.55,0.09);
  makeHat('el_entr_hat',5.6,1.72,5.88,Math.PI);
  makeLooseBoard('el_entr_board',5.0,-2.8,0);
  // The gramophone stood on the bare floor in the front-left corner, in front of
  // the living-room doorway and the standing mirror. Moved out of the corner to
  // the wall under the front-left window, on its own table, horn into the room.
  makeGramophone('el_entr_gram',-4.4,5.5,-Math.PI/2,0.72);
  makeRat('el_entr_rat',[{x:-5.2,z:-5.35},{x:-1.5,z:-5.4},{x:1.6,z:-5.35},{x:-0.6,z:-5.4}],3);
  makeMoths('el_entr_moths',0.2,1.05,4.9);

  // Exposed ceiling beams
  const beamPositions = [-7, -3.5, 0, 3.5, 7];
  beamPositions.forEach((bx, i) => {
    const beam = BABYLON.MeshBuilder.CreateBox('beam'+i, {width:0.32, height:0.28, depth:D}, scene);
    beam.position.set(bx, H-0.16, 0);
    const bm = mat('bm'+i); bm.diffuseColor = new BABYLON.Color3(0.14, 0.07, 0.03);
    bm.emissiveColor = new BABYLON.Color3(0.005, 0.003, 0.001);
    beam.material = bm;
  });

  // Skirting boards (dark wood)
  function skirt(nm, len, pos, ry=0) {
    const b = BABYLON.MeshBuilder.CreateBox(nm, {width:len, height:0.18, depth:0.06}, scene);
    b.position.copyFrom(pos); b.rotation.y = ry; b.material = woodM;
  }
  skirt('sB', W, new BABYLON.Vector3(0, 0.09, -D/2+0.04));
  skirt('sF', W, new BABYLON.Vector3(0, 0.09,  D/2-0.04), Math.PI);
  skirt('sL', D, new BABYLON.Vector3(-W/2+0.04, 0.09, 0), Math.PI/2);
  skirt('sR', D, new BABYLON.Vector3( W/2-0.04, 0.09, 0), -Math.PI/2);

  // ── FIREPLACE (back wall, dressed-stone surround, inglenook fire) ──────────
  // Vertical scheme, measured from the floor:
  //   0.00 hearth slab         2.05 arch springing / impost line
  //   0.07 chamber floor       2.30 arch crown (segmental, 0.25 rise over 1.60)
  //   2.70 mantel underside    2.90 mantel top; the chimney breast rises from there
  const fpX = 0;
  const fpBackZ = -D/2 + 0.06;    // -5.94  back of the fire chamber
  const fpFaceZ = -5.30;          // front plane of jambs and arch
  const fpHalf  = 0.80;           // half-width of the opening
  const fpSpring = 2.05, fpRise = 0.25, fpMantelY = 2.70;
  const fpArchR  = (fpHalf*fpHalf + fpRise*fpRise) / (2*fpRise);   // 1.405
  const fpArchCy = fpSpring + fpRise - fpArchR;                    // 0.895
  const fpArchA  = Math.asin(fpHalf / fpArchR);                    // 0.607 rad

  const fpBox=(n,w,h,d,x,y,z,m)=>{const b=BABYLON.MeshBuilder.CreateBox(n,{width:w,height:h,depth:d},scene);b.position.set(x,y,z);b.material=m;b.isPickable=false;return b;};
  const fpCyl=(n,dia,h,x,y,z,m,t=10)=>{const b=BABYLON.MeshBuilder.CreateCylinder(n,{diameter:dia,height:h,tessellation:t},scene);b.position.set(x,y,z);b.material=m;b.isPickable=false;return b;};

  const fpStoneM  = pbr('fpStoneM',  TEX.rock_d,  TEX.rock_n, 1.2, 1.2, new BABYLON.Color3(0.40, 0.34, 0.29));
  const fpStone2M = pbr('fpStone2M', TEX.rock_d,  TEX.rock_n, 1.6, 1.6, new BABYLON.Color3(0.33, 0.28, 0.25));
  const fpArchM   = pbr('fpArchM',   TEX.mstone_d,TEX.mstone_n,0.7, 0.7, new BABYLON.Color3(0.50, 0.42, 0.35));
  const fpKeyM    = pbr('fpKeyM',    TEX.mstone_d,TEX.mstone_n,0.7, 0.7, new BABYLON.Color3(0.58, 0.49, 0.40));
  const fpBackM   = pbr('fpBackM',   TEX.rock_d,  TEX.rock_n, 1.5, 1.5, new BABYLON.Color3(0.19, 0.16, 0.14));
  const fpSlabM   = pbr('fpSlabM',   TEX.stone_d, TEX.stone_n, 2, 1,  new BABYLON.Color3(0.36, 0.32, 0.28));
  const fpMantelM = pbr('fpMantelM', TEX.beam_d,  TEX.beam_n, 2, 1,  new BABYLON.Color3(0.33, 0.23, 0.14));
  const fpMouldM  = pbr('fpMouldM',  TEX.beam_d,  TEX.beam_n, 2, 1,  new BABYLON.Color3(0.44, 0.32, 0.20));
  fpMantelM.specularColor = new BABYLON.Color3(0.10, 0.08, 0.05); fpMantelM.specularPower = 26;
  const fpIronM = mat('fpIronM'); fpIronM.diffuseColor=new BABYLON.Color3(0.11,0.10,0.09);
  fpIronM.specularColor=new BABYLON.Color3(0.22,0.20,0.17); fpIronM.specularPower=40;

  // Fire chamber: a real recess with a back wall, a floor and a throat, so the
  // opening reads as depth instead of a dark panel painted on the stone.
  const fpChamberBack = fpBox('fpChamberBack', 2.4, 2.4, 0.10, fpX, 1.20, fpBackZ, fpBackM);
  fpChamberBack.isPickable = true;
  fpBox('fpChamberFloor', 1.90, 0.10, 0.72, fpX, 0.05, -5.60, fpBackM);

  // Jambs: six courses of hand-cut ashlar, alternate courses split into two
  // blocks and alternate blocks set 4cm back, so the joints read in raking light.
  for(const s of [-1,1]){
    const jx = s*1.05, ch = fpSpring/6;
    for(let i=0;i<6;i++){
      const cy = ch*(i+0.5), dep = (i%2===0)?0.64:0.60, cz = fpBackZ + dep/2;
      if(i%2===1){
        for(const o of [-1,1]){
          const b = fpBox('fpJamb'+s+'_'+i+(o>0?'b':'a'), 0.245, ch-0.012, dep, jx+o*0.1275, cy, cz, fpStoneM);
          b.isPickable = true;
        }
      } else {
        const b = fpBox('fpJamb'+s+'_'+i, 0.50, ch-0.012, dep, jx, cy, cz, fpStoneM);
        b.isPickable = true;
      }
    }
  }

  // Pilasters framing the whole surround, with plinth blocks and an impost band
  // on the arch springing line.
  for(const s of [-1,1]){
    const px = s*1.45;
    fpBox('fpPilaster'+s, 0.30, fpMantelY, 0.66, px, fpMantelY/2, -5.61, fpStone2M);
    fpBox('fpPlinth'+s, 0.38, 0.40, 0.68, px, 0.20, -5.60, fpStone2M);
    fpBox('fpImpost'+s, 0.36, 0.10, 0.68, px, fpSpring, -5.60, fpStoneM);
  }

  // Spandrels: the flat stone between the arch and the jambs, set 10cm behind
  // the arch ring so the arch stands proud of it.
  fpBox('fpSpandrelL', 0.50, fpMantelY-fpSpring, 0.54, -1.05, (fpSpring+fpMantelY)/2, fpBackZ+0.27, fpStoneM);
  fpBox('fpSpandrelR', 0.50, fpMantelY-fpSpring, 0.54,  1.05, (fpSpring+fpMantelY)/2, fpBackZ+0.27, fpStoneM);
  fpBox('fpSpandrelT', 1.60, fpMantelY-(fpSpring+fpRise), 0.54, fpX, (fpSpring+fpRise+fpMantelY)/2, fpBackZ+0.27, fpStoneM);

  // A true radial arch: eleven tapered voussoirs on the segmental curve, each
  // turned so its long axis follows the radius, with a proud keystone.
  const fpArchN = 11, fpArchW = 0.30, fpArchD = 0.34;
  for(let i=0;i<fpArchN;i++){
    const th = -fpArchA + (i/(fpArchN-1))*2*fpArchA;
    const mid = (i===5);
    const r = fpArchR + fpArchW/2 + (i%2?0.004:-0.004);
    const w = mid ? 0.24 : 0.20;
    const dep = mid ? 0.40 : fpArchD;
    const b = fpBox(mid?'fpKeyStone':'fpArch'+i, w, mid?0.34:fpArchW, dep,
                    Math.sin(th)*r, fpArchCy + Math.cos(th)*r, fpFaceZ - dep/2 + (mid?0.03:0),
                    mid ? fpKeyM : fpArchM);
    b.rotation.z = -th;
    b.isPickable = mid;
  }

  // Mantel: a chunky timber beam on two stepped corbels, with a moulded front
  // edge. It spans the full surround and the chimney breast sits on it.
  const fpBeam = fpBox('fpMantelBeam', 3.34, 0.20, 0.86, fpX, fpMantelY+0.10, -5.47, fpMantelM);
  fpBeam.isPickable = true;
  fpBox('fpMantelMould', 3.42, 0.060, 0.14, fpX, fpMantelY-0.032, -5.00, fpMouldM);
  fpBox('fpMantelMould2', 3.36, 0.050, 0.09, fpX, fpMantelY-0.088, -5.045, fpMouldM);
  for(const s of [-1,1]){
    const cx = s*1.42;
    fpBox('fpCorbel'+s+'a', 0.24, 0.09, 0.80, cx, fpMantelY-0.065, -5.50, fpMantelM);
    fpBox('fpCorbel'+s+'b', 0.21, 0.09, 0.66, cx, fpMantelY-0.155, -5.57, fpMantelM);
    fpBox('fpCorbel'+s+'c', 0.18, 0.09, 0.52, cx, fpMantelY-0.245, -5.64, fpMantelM);
  }


  // The candle that stood on the old plank now sits on the beam.
  const candleBase = BABYLON.MeshBuilder.CreateCylinder('candleBase', {diameter:0.08, height:0.25, tessellation:8}, scene);
  candleBase.position.set(fpX + 0.62, fpMantelY + 0.325, -5.18);
  candleBase.material = mat('candleMat'); candleBase.material.diffuseColor = new BABYLON.Color3(0.5, 0.45, 0.3);
  const candleDish = BABYLON.MeshBuilder.CreateCylinder('candleDish', {diameter:0.16, height:0.02, tessellation:12}, scene);
  candleDish.position.set(fpX + 0.62, fpMantelY + 0.21, -5.18); candleDish.material = fpIronM;
  const candleFlame = BABYLON.MeshBuilder.CreateSphere('candleFlame', {diameter:0.04, segments:6}, scene);
  candleFlame.position.set(fpX + 0.62, fpMantelY + 0.46, -5.18);
  candleFlame.scaling.y = 2.0;
  candleFlame.material = emitM('candleFlameM', 1.0, 0.65, 0.15, 1.0);

  // Chimney breast above the mantel, with a soot plume drawn up its face.
  const fpBreast = fpBox('fpBreast', 2.70, H-(fpMantelY+0.20), 0.68, fpX, (fpMantelY+0.20+(H-(fpMantelY+0.20))/2), -D/2+0.34, stoneM);
  const sootTex=(function(){
    const w=128,h=256;
    const tex=new BABYLON.DynamicTexture('fpSootTex',{width:w,height:h},scene,false);
    const c=tex.getContext();
    c.clearRect(0,0,w,h);
    const g=c.createLinearGradient(0,h,0,0);
    g.addColorStop(0,'rgba(10,8,6,0.55)'); g.addColorStop(0.40,'rgba(10,8,6,0.24)'); g.addColorStop(1,'rgba(10,8,6,0)');
    c.fillStyle=g; c.fillRect(0,0,w,h);
    const side=c.createLinearGradient(0,0,w,0);
    side.addColorStop(0,'rgba(0,0,0,1)'); side.addColorStop(0.20,'rgba(0,0,0,0)');
    side.addColorStop(0.80,'rgba(0,0,0,0)'); side.addColorStop(1,'rgba(0,0,0,1)');
    c.globalCompositeOperation='destination-out'; c.fillStyle=side; c.fillRect(0,0,w,h);
    c.globalCompositeOperation='source-over';
    tex.update(false); tex.hasAlpha=true; return tex;
  })();
  const fpSootM=mat('fpSootM'); fpSootM.diffuseColor=new BABYLON.Color3(0,0,0); fpSootM.emissiveColor=new BABYLON.Color3(0,0,0);
  fpSootM.disableLighting=true; fpSootM.opacityTexture=sootTex; fpSootM.backFaceCulling=false;
  const fpSootPlume=BABYLON.MeshBuilder.CreatePlane('fpSootPlume',{width:2.35,height:1.80},scene);
  fpSootPlume.position.set(fpX, fpMantelY+0.20+0.90, -5.315); fpSootPlume.material=fpSootM; fpSootPlume.isPickable=false;

  // Hearth slab, extended to meet the new surround face.
  const fpSlab = fpBox('fpSlab', 3.40, 0.07, 1.00, fpX, 0.035, -4.80, fpSlabM);

  // ── The fire ───────────────────────────────────────────────────────────────
  const emberM = mat('emberM'); emberM.emissiveColor = new BABYLON.Color3(0.7,0.22,0.04);
  const embers = fpBox('embers', 1.20, 0.05, 0.42, fpX, 0.11, -5.62, emberM);
  embers.isPickable = true;
  const emberHotM = mat('fpEmberHotM'); emberHotM.emissiveColor = new BABYLON.Color3(1.0,0.42,0.09);
  fpBox('fpEmberCore', 0.66, 0.03, 0.26, fpX, 0.145, -5.60, emberHotM);

  // The wood itself never chars: the card says so, and it still doesn't.
  const fpLogM = pbr('fpLogM', TEX.wood_d, TEX.wood_n, 1, 1, new BABYLON.Color3(0.30, 0.20, 0.12));
  [[0.00,0.19,-5.68],[-0.16,0.19,-5.52],[0.15,0.31,-5.60],[-0.04,0.43,-5.56]].forEach(([lx,ly,lz],li)=>{
    const lg=BABYLON.MeshBuilder.CreateCylinder('fpLog'+li,{diameterTop:0.11,diameterBottom:0.13,height:0.52,tessellation:8},scene);
    lg.rotation.x=Math.PI/2; lg.rotation.y=(li-1.5)*0.16; lg.position.set(fpX+lx,ly,lz); lg.material=fpLogM; lg.isPickable=false;
  });
  const fpAshM = mat('fpAshM'); fpAshM.diffuseColor=new BABYLON.Color3(0.22,0.20,0.18);
  const fpAsh = BABYLON.MeshBuilder.CreateSphere('fpAsh',{diameter:0.55,segments:8},scene);
  fpAsh.scaling.y=0.22; fpAsh.position.set(fpX+0.34,0.09,-5.66); fpAsh.material=fpAshM; fpAsh.isPickable=false;

  // Firedogs, not two bare iron bars: feet, uprights, a log bar and a turned knop.
  for(const s of [-1,1]){
    const x = s*0.46;
    fpBox('fpFiredogFoot'+s,  0.16, 0.028, 0.12, x, 0.085, -5.40, fpIronM);
    fpBox('fpFiredogFoot2'+s, 0.16, 0.028, 0.12, x, 0.085, -5.86, fpIronM);
    fpCyl('fpFiredogPost'+s,  0.028, 0.34, x, 0.26, -5.40, fpIronM, 8);
    fpCyl('fpFiredogPost2'+s, 0.024, 0.18, x, 0.18, -5.86, fpIronM, 8);
    const bar=fpCyl('fpFiredogBar'+s, 0.026, 0.48, x, 0.185, -5.63, fpIronM, 8);
    bar.rotation.x=Math.PI/2;
    const fin=fpBox('fpFiredogKnop'+s, 0.058, 0.058, 0.058, x, 0.452, -5.40, fpIronM);
    fin.rotation.y=Math.PI/4;
  }

  // Flame tongues: additive billboards on a procedural teardrop, three depths so
  // the fire has a body, a middle and a hot core. All of it moves.
  const fpFlameTex=(function(){
    const w=96,h=192;
    const tex=new BABYLON.DynamicTexture('fpFlameTex',{width:w,height:h},scene,false);
    const c=tex.getContext(); const img=c.createImageData(w,h);
    for(let y=0;y<h;y++){
      const v=1-y/h, hw=0.80*Math.pow(Math.max(0,1-v),0.40)+0.015;
      for(let x=0;x<w;x++){
        const u=(x/(w-1)-0.5)*2, d=Math.abs(u)/hw;
        let a = d<1 ? Math.pow(1-d*d,1.1) : 0;
        if(v<0.10) a*=v/0.10;
        const i=(y*w+x)*4;
        img.data[i]=255; img.data[i+1]=246; img.data[i+2]=228;
        img.data[i+3]=Math.round(255*Math.min(1,a*1.05));
      }
    }
    c.putImageData(img,0,0); tex.update(false); tex.hasAlpha=true;
    tex.wrapU=tex.wrapV=BABYLON.Texture.CLAMP_ADDRESSMODE;
    return tex;
  })();
  function fpFlameMat(name,r,g,b){
    const m=new BABYLON.StandardMaterial(name,scene);
    m.diffuseTexture=fpFlameTex; m.opacityTexture=fpFlameTex; m.emissiveTexture=fpFlameTex;
    m.diffuseColor=new BABYLON.Color3(0,0,0); m.emissiveColor=new BABYLON.Color3(r,g,b);
    m.specularColor=new BABYLON.Color3(0,0,0);
    m.disableLighting=true; m.backFaceCulling=false; m.alphaMode=BABYLON.Engine.ALPHA_ADD;
    m.fogEnabled=false;
    return m;
  }
  const fpFlames=[];
  [
    {m:fpFlameMat('fpFlameBack',0.55,0.16,0.03), n:5, w:0.36, h:0.88, z:-5.78, spread:0.46, sp:2.5},
    {m:fpFlameMat('fpFlameMid', 0.78,0.34,0.07), n:6, w:0.28, h:0.66, z:-5.64, spread:0.40, sp:3.2},
    {m:fpFlameMat('fpFlameHot', 0.92,0.62,0.26), n:5, w:0.19, h:0.44, z:-5.52, spread:0.30, sp:4.1},
  ].forEach((L,li)=>{
    for(let i=0;i<L.n;i++){
      const f=BABYLON.MeshBuilder.CreatePlane('fpFlame'+li+'_'+i,{width:L.w,height:L.h},scene);
      f.billboardMode=BABYLON.Mesh.BILLBOARDMODE_ALL; f.material=L.m; f.isPickable=false;
      const bx=(i/(L.n-1)-0.5)*2*L.spread*(0.62+0.38*Math.sin(i*2.1+li*1.7));
      f.position.set(bx, 0.13+L.h*0.5, L.z+(i%3-1)*0.02);
      fpFlames.push({m:f, x:bx, z:L.z+(i%3-1)*0.02, y0:0.13, h:L.h, ph:i*1.7+li*2.3, sp:L.sp*(0.85+0.12*(i%4))});
    }
  });

  // Sparks rising off the embers, and a warm haze drifting up the throat.
  const fpSparkM=new BABYLON.StandardMaterial('fpSparkM',scene);
  fpSparkM.diffuseTexture=dotTex(); fpSparkM.opacityTexture=dotTex(); fpSparkM.emissiveTexture=dotTex();
  fpSparkM.diffuseColor=new BABYLON.Color3(0,0,0); fpSparkM.emissiveColor=new BABYLON.Color3(1.0,0.55,0.16);
  fpSparkM.disableLighting=true; fpSparkM.backFaceCulling=false; fpSparkM.alphaMode=BABYLON.Engine.ALPHA_ADD; fpSparkM.fogEnabled=false;
  const fpSparks=[];
  for(let i=0;i<12;i++){
    const s=BABYLON.MeshBuilder.CreatePlane('fpSpark'+i,{width:0.055,height:0.055},scene);
    s.billboardMode=BABYLON.Mesh.BILLBOARDMODE_ALL; s.material=fpSparkM; s.isPickable=false;
    const sp={m:s, x:(Math.random()-0.5)*0.78, z:-5.72+Math.random()*0.32, y:0.2+Math.random()*1.3,
              vy:0.26+Math.random()*0.34, ph:Math.random()*6.28, amp:0.03+Math.random()*0.05};
    s.position.set(sp.x, sp.y, sp.z);
    fpSparks.push(sp);
  }
  const fpSmokeM=new BABYLON.StandardMaterial('fpSmokeM',scene);
  fpSmokeM.diffuseTexture=dotTex(); fpSmokeM.opacityTexture=dotTex(); fpSmokeM.emissiveTexture=dotTex();
  fpSmokeM.diffuseColor=new BABYLON.Color3(0,0,0); fpSmokeM.emissiveColor=new BABYLON.Color3(0.20,0.155,0.12);
  fpSmokeM.disableLighting=true; fpSmokeM.backFaceCulling=false; fpSmokeM.alphaMode=BABYLON.Engine.ALPHA_ADD; fpSmokeM.fogEnabled=false;
  const fpSmoke=[];
  for(let i=0;i<5;i++){
    const s=BABYLON.MeshBuilder.CreatePlane('fpSmoke'+i,{width:0.6,height:0.6},scene);
    s.billboardMode=BABYLON.Mesh.BILLBOARDMODE_ALL; s.material=fpSmokeM; s.isPickable=false;
    const sp={m:s, x:(Math.random()-0.5)*0.4, z:-5.66+Math.random()*0.14, y:0.95+Math.random()*0.9,
              vy:0.14+Math.random()*0.08, ph:Math.random()*6.28};
    s.position.set(sp.x, sp.y, sp.z);
    fpSmoke.push(sp);
  }
  elAnim(fpFlames[0].m, (dt,t)=>{
    for(const f of fpFlames){
      const s=1+0.20*Math.sin(t*f.sp+f.ph)+0.09*Math.sin(t*f.sp*2.3+f.ph*1.7);
      f.m.scaling.set(1+0.10*Math.sin(t*f.sp*1.5+f.ph*1.3), s, 1);
      f.m.position.set(f.x+0.035*Math.sin(t*1.6+f.ph), f.y0+f.h*s*0.5, f.z);
      f.m.visibility=0.70+0.18*Math.sin(t*f.sp*1.9+f.ph*0.8);
    }
    for(const s of fpSparks){
      s.y+=s.vy*dt;
      if(s.y>1.95){ s.y=0.18+Math.random()*0.22; s.x=(Math.random()-0.5)*0.72; s.z=-5.72+Math.random()*0.30; }
      const k=Math.min(1,Math.max(0,(1.95-s.y)/1.5));
      s.m.position.set(s.x+s.amp*Math.sin(t*2.6+s.ph), s.y, s.z);
      s.m.visibility=k*(0.55+0.45*Math.sin(t*7+s.ph));
      s.m.scaling.set(0.5+0.6*k,0.5+0.6*k,1);
    }
    for(const s of fpSmoke){
      s.y+=s.vy*dt;
      if(s.y>2.15){ s.y=0.92; s.x=(Math.random()-0.5)*0.36; }
      const k=Math.min(1,Math.max(0,(2.15-s.y)/1.23));
      s.m.position.set(s.x+0.09*Math.sin(t*0.7+s.ph), s.y, s.z);
      s.m.scaling.set(0.55+0.85*(1-k),0.55+0.85*(1-k),1);
      s.m.visibility=0.30*Math.sin(Math.PI*Math.min(1,Math.max(0,k)));
    }
  });

  // ── Fire furniture: tools, bellows, fender, log basket ────────────────────
  const fpHandleM = pbr('fpHandleM', TEX.darkwood_d, TEX.darkwood_n, 1, 1, new BABYLON.Color3(0.30,0.20,0.11));

  // Tool stand to the right of the hearth: poker, tongs and shovel on a ring.
  const fpStandX = 2.02, fpStandZ = -4.62;
  fpCyl('fpStandBase', 0.24, 0.035, fpStandX, 0.018, fpStandZ, fpIronM, 14);
  const fpStandPost = fpCyl('fpTools', 0.032, 0.92, fpStandX, 0.48, fpStandZ, fpIronM, 8);
  fpStandPost.isPickable = true;
  const ring=BABYLON.MeshBuilder.CreateTorus('fpStandRing',{diameter:0.17,thickness:0.022,tessellation:12},scene);
  ring.position.set(fpStandX,0.955,fpStandZ); ring.rotation.x=Math.PI/2; ring.material=fpIronM; ring.isPickable=false;
  const poker=fpCyl('fpPoker', 0.018, 0.74, fpStandX-0.055, 0.56, fpStandZ+0.03, fpIronM, 8);
  poker.rotation.z=0.05;
  const pokerHook=fpCyl('fpPokerHook', 0.018, 0.09, fpStandX-0.083, 0.945, fpStandZ+0.03, fpIronM, 8);
  pokerHook.rotation.z=Math.PI/2;
  const pokerHandle=fpCyl('fpPokerHandle', 0.030, 0.16, fpStandX-0.035, 0.86, fpStandZ+0.03, fpHandleM, 8);
  pokerHandle.rotation.z=0.05;
  for(const o of [-1,1]){
    const arm=fpCyl('fpTongs'+o, 0.014, 0.64, fpStandX+0.02+o*0.028, 0.58, fpStandZ-0.02, fpIronM, 6);
    arm.rotation.x=o*0.05;
  }
  const tongsPivot=BABYLON.MeshBuilder.CreateTorus('fpTongsPivot',{diameter:0.055,thickness:0.014,tessellation:10},scene);
  tongsPivot.position.set(fpStandX+0.02,0.86,fpStandZ-0.02); tongsPivot.rotation.x=Math.PI/2; tongsPivot.material=fpIronM; tongsPivot.isPickable=false;
  const shovel=fpCyl('fpShovel', 0.016, 0.70, fpStandX+0.10, 0.57, fpStandZ+0.05, fpIronM, 6);
  shovel.rotation.z=-0.05;
  const scoop=fpBox('fpShovelScoop', 0.10, 0.11, 0.022, fpStandX+0.117, 0.235, fpStandZ+0.05, fpIronM);
  scoop.rotation.z=-0.05;

  // Bellows leaning on the right jamb.
  const fpBellowsRoot=new BABYLON.TransformNode('fpBellowsRoot',scene);
  fpBellowsRoot.position.set(1.28,0.31,-5.15); fpBellowsRoot.rotation.x=-0.58; fpBellowsRoot.rotation.z=0.06;
  const fpLeatherM=mat('fpLeatherM'); fpLeatherM.diffuseColor=new BABYLON.Color3(0.26,0.15,0.08);
  [1,-1].forEach(s=>{
    const b=fpBox('fpBellowsBoard'+s, 0.19, 0.46, 0.035, 0, s*0.045, 0, fpHandleM);
    b.parent=fpBellowsRoot;
  });
  const bel=fpBox('fpBellows', 0.175, 0.44, 0.075, 0, 0, 0, fpLeatherM);
  bel.parent=fpBellowsRoot; bel.isPickable=true;
  const nozzle=fpCyl('fpBellowsNozzle', 0.034, 0.14, 0, -0.26, -0.03, fpIronM, 8);
  nozzle.parent=fpBellowsRoot; nozzle.rotation.x=Math.PI/2;
  const belHandle=fpCyl('fpBellowsHandle', 0.020, 0.12, 0, 0.24, 0, fpIronM, 6);
  belHandle.parent=fpBellowsRoot; belHandle.rotation.z=Math.PI/2;

  // Fender rail across the front of the slab.
  const fender=fpCyl('fpFenderRail', 0.030, 3.00, fpX, 0.30, -4.36, fpIronM, 8);
  fender.rotation.z=Math.PI/2; fender.isPickable=true;
  for(const s of [-1,1]){
    fpCyl('fpFenderPost'+s, 0.028, 0.30, s*1.46, 0.15, -4.36, fpIronM, 8);
    fpBox('fpFenderFoot'+s, 0.11, 0.022, 0.13, s*1.46, 0.011, -4.36, fpIronM);
  }
  for(let i=0;i<5;i++){
    fpCyl('fpFenderSpindle'+i, 0.014, 0.26, -1.10+i*0.55, 0.15, -4.36, fpIronM, 6);
  }

  // Split logs and kindling in a wicker basket to the left of the hearth.
  const fpWeaveTex=new BABYLON.DynamicTexture('fpWeaveTex',{width:128,height:128},scene,false), fwc=fpWeaveTex.getContext();
  fwc.fillStyle='#6f5730'; fwc.fillRect(0,0,128,128);
  fwc.strokeStyle='rgba(38,28,13,0.6)'; fwc.lineWidth=2;
  for(let k=0;k<128;k+=8){ fwc.beginPath(); fwc.moveTo(0,k); fwc.lineTo(128,k+6); fwc.stroke();
    fwc.beginPath(); fwc.moveTo(k,0); fwc.lineTo(k+6,128); fwc.stroke(); }
  fpWeaveTex.update();
  const fpWeaveM=mat('fpWeaveM'); fpWeaveM.diffuseTexture=fpWeaveTex;
  const basketX=-2.10, basketZ=-4.62;
  const bk=BABYLON.MeshBuilder.CreateCylinder('fpLogBasket',{diameterTop:0.46,diameterBottom:0.34,height:0.34,tessellation:14},scene);
  bk.position.set(basketX,0.17,basketZ); bk.material=fpWeaveM; bk.isPickable=true;
  const bkRim=BABYLON.MeshBuilder.CreateTorus('fpLogBasketRim',{diameter:0.46,thickness:0.024,tessellation:14},scene);
  bkRim.position.set(basketX,0.34,basketZ); bkRim.material=fpWeaveM; bkRim.isPickable=false;
  [[-0.10,0.44,0.06,0.55],[0.06,0.46,-0.04,-0.35],[0.00,0.50,0.10,0.15]].forEach(([ox,oy,oz,ry],i)=>{
    const lg=BABYLON.MeshBuilder.CreateCylinder('fpBasketLog'+i,{diameterTop:0.075,diameterBottom:0.09,height:0.42,tessellation:7},scene);
    lg.position.set(basketX+ox,oy,basketZ+oz); lg.rotation.set(1.25,ry,0.12); lg.material=fpLogM; lg.isPickable=false;
  });
  for(let i=0;i<3;i++){
    const st=BABYLON.MeshBuilder.CreateCylinder('fpKindling'+i,{diameterTop:0.022,diameterBottom:0.026,height:0.30,tessellation:5},scene);
    st.position.set(basketX-0.06+i*0.07, 0.40, basketZ+0.10); st.rotation.set(1.35+i*0.12,0.4*i,0.2); st.material=fpHandleM; st.isPickable=false;
  }

  // ── GRANDFATHER CLOCK (right wall, stopped at 3:17) ─────────────────────────
  // A longcase is tall and narrow: plinth, base, a waist with the trunk door, then
  // the hood with its columns and swan neck. The old build was one slab 0.82 wide
  // along the wall, which read as a wardrobe, so it is rebuilt to real proportions.
  const clockZ = -3.0;
  const clockBack = 8.98;                       // against the wall at x = 9
  const clockM     = pbr('clockM',     TEX.darkwood_d, TEX.darkwood_n, 1, 2, new BABYLON.Color3(0.30,0.20,0.11));
  const clockTrimM = pbr('clockTrimM', TEX.darkwood_d, TEX.darkwood_n, 2, 3, new BABYLON.Color3(0.22,0.14,0.075));
  const clockDarkM = mat('clockDarkM'); clockDarkM.diffuseColor = new BABYLON.Color3(0.075,0.055,0.035);
  const entrBrassM = mat('entrBrassM'); entrBrassM.diffuseColor=new BABYLON.Color3(0.36,0.29,0.15); entrBrassM.specularColor=new BABYLON.Color3(0.55,0.45,0.25); entrBrassM.specularPower=48;
  const clkBox=(n,w,h,d,x,y,z,m)=>{const b=BABYLON.MeshBuilder.CreateBox(n,{width:w,height:h,depth:d},scene);b.position.set(x,y,z);b.material=m;b.isPickable=false;return b;};

  // plinth
  clkBox('clockPlinth',     0.40, 0.14, 0.56, clockBack-0.20, 0.070, clockZ, clockTrimM);
  clkBox('clockPlinthCap',  0.42, 0.035,0.58, clockBack-0.21, 0.157, clockZ, clockTrimM);
  // base
  clkBox('clockBase',       0.34, 0.51, 0.52, clockBack-0.17, 0.420, clockZ, clockM);
  clkBox('clockBasePanel',  0.03, 0.34, 0.30, clockBack-0.335,0.420, clockZ, clockTrimM);
  clkBox('clockBaseMould',  0.36, 0.04, 0.54, clockBack-0.18, 0.680, clockZ, clockTrimM);
  // waist: hollow, not a solid box, or the pendulum would be buried in the wood
  clkBox('clockBody',       0.02, 0.98, 0.44, clockBack-0.01, 1.170, clockZ, clockDarkM);   // back of the case
  clkBox('clockSideL',      0.28, 0.98, 0.02, clockBack-0.14, 1.170, clockZ-0.21, clockM);
  clkBox('clockSideR',      0.28, 0.98, 0.02, clockBack-0.14, 1.170, clockZ+0.21, clockM);
  const clkDoorX = clockBack-0.295;   // proud of the waist front face at 8.70
  clkBox('clockDoorTop',    0.03, 0.07, 0.44, clkDoorX, 1.585, clockZ, clockTrimM);
  clkBox('clockDoorBot',    0.03, 0.07, 0.44, clkDoorX, 0.755, clockZ, clockTrimM);
  clkBox('clockDoorL',      0.03, 0.90, 0.10, clkDoorX, 1.170, clockZ-0.170, clockTrimM);
  clkBox('clockDoorR',      0.03, 0.90, 0.10, clkDoorX, 1.170, clockZ+0.170, clockTrimM);
  const clkPick = BABYLON.MeshBuilder.CreatePlane('clockDoorPick',{width:0.44,height:0.98},scene);
  clkPick.rotation.y=-Math.PI/2; clkPick.position.set(clockBack-0.315,1.170,clockZ);
  clkPick.visibility=0; clkPick.isPickable=true;
  const clkGlassM = mat('entrClockGlassM'); clkGlassM.diffuseColor=new BABYLON.Color3(0.05,0.05,0.06);
  clkGlassM.emissiveColor=new BABYLON.Color3(0.015,0.015,0.02); clkGlassM.specularColor=new BABYLON.Color3(0.25,0.25,0.3);
  clkGlassM.specularPower=96; clkGlassM.alpha=0.18;
  const clockGlass = BABYLON.MeshBuilder.CreatePlane('clockGlass',{width:0.24,height:0.75},scene);
  clockGlass.rotation.y = -Math.PI/2; clockGlass.position.set(clkDoorX+0.013, 1.170, clockZ);
  clockGlass.material = clkGlassM; clockGlass.isPickable = false;
  // pendulum and weights, behind the trunk glass
  const clkPendM = mat('entrPendM'); clkPendM.diffuseColor=new BABYLON.Color3(0.40,0.32,0.16);
  clkPendM.specularColor=new BABYLON.Color3(0.6,0.5,0.28); clkPendM.specularPower=48;
  clkPendM.emissiveColor=new BABYLON.Color3(0.085,0.065,0.028);   // so it reads behind the glass
  const pendRod = BABYLON.MeshBuilder.CreateCylinder('pendRod',{diameter:0.012,height:0.66,tessellation:6},scene);
  pendRod.position.set(clockBack-0.12,1.19,clockZ); pendRod.material=clkPendM; pendRod.isPickable=false;
  const pendBob = BABYLON.MeshBuilder.CreateCylinder('pendBob',{diameter:0.13,height:0.022,tessellation:14},scene);
  pendBob.rotation.z = Math.PI/2; pendBob.position.set(clockBack-0.12,0.90,clockZ); pendBob.material=clkPendM; pendBob.isPickable=false;
  [[-0.09,1.22],[0.09,1.18]].forEach(([dz,wy],wi)=>{
    const chain=BABYLON.MeshBuilder.CreateCylinder('clockChain'+wi,{diameter:0.006,height:0.34,tessellation:4},scene);
    chain.position.set(clockBack-0.12,1.38,clockZ+dz); chain.material=clkPendM; chain.isPickable=false;
    const weight=BABYLON.MeshBuilder.CreateCylinder('clockWeight'+wi,{diameter:0.055,height:0.17,tessellation:10},scene);
    weight.position.set(clockBack-0.12,wy,clockZ+dz); weight.material=clkPendM; weight.isPickable=false;
  });
  // hood
  clkBox('clockHoodMould',  0.38, 0.06, 0.58, clockBack-0.19, 1.690, clockZ, clockTrimM);
  clkBox('clockHood',       0.32, 0.44, 0.56, clockBack-0.16, 1.930, clockZ, clockM);
  // the dial, recessed behind its own frame and glass
  const clockFaceX = clockBack-0.325;
  clkBox('clockFrameT',     0.03, 0.06, 0.40, clockBack-0.38, 2.130, clockZ, clockTrimM);
  clkBox('clockFrameB',     0.03, 0.06, 0.40, clockBack-0.38, 1.750, clockZ, clockTrimM);
  clkBox('clockFrameL',     0.03, 0.44, 0.06, clockBack-0.38, 1.940, clockZ-0.190, clockTrimM);
  clkBox('clockFrameR',     0.03, 0.44, 0.06, clockBack-0.38, 1.940, clockZ+0.190, clockTrimM);
  const clkDialGlass = BABYLON.MeshBuilder.CreatePlane('clockDialGlass',{width:0.30,height:0.30},scene);
  clkDialGlass.rotation.y=-Math.PI/2; clkDialGlass.position.set(clockBack-0.375,1.940,clockZ);
  clkDialGlass.material=clkGlassM; clkDialGlass.isPickable=false;
  // turned columns either side of the dial
  for(const sgn of [-1,1]){
    const col=BABYLON.MeshBuilder.CreateCylinder('clockCol'+sgn,{diameter:0.048,height:0.39,tessellation:12},scene);
    col.position.set(clockBack-0.36,1.940,clockZ+sgn*0.235); col.material=clockTrimM; col.isPickable=false;
    const cap=BABYLON.MeshBuilder.CreateCylinder('clockColCap'+sgn,{diameter:0.058,height:0.035,tessellation:12},scene);
    cap.position.set(clockBack-0.36,2.130,clockZ+sgn*0.235); cap.material=entrBrassM; cap.isPickable=false;
    const foot=BABYLON.MeshBuilder.CreateCylinder('clockColFoot'+sgn,{diameter:0.058,height:0.035,tessellation:12},scene);
    foot.position.set(clockBack-0.36,1.752,clockZ+sgn*0.235); foot.material=entrBrassM; foot.isPickable=false;
  }
  // swan neck pediment
  clkBox('clockTopMould',   0.34, 0.05, 0.60, clockBack-0.17, 2.175, clockZ, clockTrimM);
  for(const sgn of [-1,1]){
    const curve = BABYLON.Curve3.CreateQuadraticBezier(
      new BABYLON.Vector3(clockBack-0.17, 2.195, clockZ+sgn*0.285),
      new BABYLON.Vector3(clockBack-0.17, 2.360, clockZ+sgn*0.255),
      new BABYLON.Vector3(clockBack-0.17, 2.335, clockZ+sgn*0.055), 14);
    const horn = BABYLON.MeshBuilder.CreateTube('clockHorn'+sgn,{path:curve.getPoints(),radius:0.017,tessellation:8,cap:BABYLON.Mesh.CAP_ALL},scene);
    horn.material = clockTrimM; horn.isPickable=false;
    const fin=BABYLON.MeshBuilder.CreateSphere('clockFinial'+(sgn<0?'L':'R'),{diameter:0.055,segments:10},scene);
    fin.position.set(clockBack-0.17,2.250,clockZ+sgn*0.285); fin.material=entrBrassM; fin.isPickable=false;
    const finStem=BABYLON.MeshBuilder.CreateCylinder('clockFinialStem'+(sgn<0?'L':'R'),{diameter:0.014,height:0.06,tessellation:6},scene);
    finStem.position.set(clockBack-0.17,2.212,clockZ+sgn*0.285); finStem.material=entrBrassM; finStem.isPickable=false;
  }
  clkBox('clockPedBlock',   0.10, 0.075,0.11, clockBack-0.17, 2.345, clockZ, clockTrimM);
  const clockFinial = BABYLON.MeshBuilder.CreateSphere('clockFinial',{diameter:0.075,segments:10},scene);
  clockFinial.position.set(clockBack-0.17,2.415,clockZ); clockFinial.material=entrBrassM; clockFinial.isPickable=false;
  // Painted dial — Roman numerals, hands stopped at 3:17
  const dialTex = new BABYLON.DynamicTexture('entr_dialTex', {width:256, height:256}, scene, false);
  const dc = dialTex.getContext();
  dc.fillStyle='#ddd0b0'; dc.fillRect(0,0,256,256);
  dc.strokeStyle='#3a2410'; dc.lineWidth=6; dc.beginPath(); dc.arc(128,128,120,0,Math.PI*2); dc.stroke();
  dc.strokeStyle='#7a5a30'; dc.lineWidth=3; dc.beginPath(); dc.arc(128,128,110,0,Math.PI*2); dc.stroke();
  for(let b=0;b<26;b++){ dc.fillStyle='rgba(120,90,50,'+(0.04+Math.random()*0.05)+')'; dc.beginPath(); dc.arc(20+Math.random()*216,20+Math.random()*216,8+Math.random()*20,0,Math.PI*2); dc.fill(); }
  dc.fillStyle='#2a1a08'; dc.textAlign='center'; dc.textBaseline='middle'; dc.font='bold 24px Georgia, serif';
  ['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'].forEach((n,i)=>{
    const a=i/12*Math.PI*2-Math.PI/2; dc.fillText(n,128+Math.cos(a)*92,128+Math.sin(a)*92);
  });
  dc.strokeStyle='#2a1a08';
  for(let t=0;t<60;t++){ const a=t/60*Math.PI*2-Math.PI/2; const r2=(t%5===0)?96:101;
    dc.lineWidth=(t%5===0)?2.5:1.2; dc.beginPath(); dc.moveTo(128+Math.cos(a)*104,128+Math.sin(a)*104); dc.lineTo(128+Math.cos(a)*r2,128+Math.sin(a)*r2); dc.stroke();
  }
  const hA=(3+17/60)/12*Math.PI*2-Math.PI/2, mA=(17/60)*Math.PI*2-Math.PI/2;
  dc.strokeStyle='#1a0e04'; dc.lineCap='round';
  dc.lineWidth=7; dc.beginPath(); dc.moveTo(128,128); dc.lineTo(128+Math.cos(hA)*58,128+Math.sin(hA)*58); dc.stroke();
  dc.lineWidth=4; dc.beginPath(); dc.moveTo(128,128); dc.lineTo(128+Math.cos(mA)*88,128+Math.sin(mA)*88); dc.stroke();
  dc.fillStyle='#1a0e04'; dc.beginPath(); dc.arc(128,128,7,0,Math.PI*2); dc.fill();
  dialTex.update();
  const clockFace = BABYLON.MeshBuilder.CreateDisc('clockFace', {radius:0.16, tessellation:40}, scene);
  clockFace.rotation.y = -Math.PI/2;
  clockFace.position.set(clockFaceX, 1.940, clockZ);
  const dialM = mat('entrDialM'); dialM.diffuseTexture = dialTex; dialM.emissiveTexture = dialTex;
  dialM.emissiveColor = new BABYLON.Color3(0.34, 0.30, 0.22); clockFace.material = dialM;

  // ── FAMILY PORTRAIT (left wall) ─────────────────────────────────────────────
  const portFrame = BABYLON.MeshBuilder.CreateBox('portFrame', {width:1.0, height:1.3, depth:0.06}, scene);
  portFrame.position.set(-W/2 + 0.06, 2.8, -2);
  portFrame.rotation.y = Math.PI/2;
  portFrame.material = woodM;
  const portCanvas = BABYLON.MeshBuilder.CreatePlane('portCanvas', {width:0.85, height:1.15}, scene);
  portCanvas.position.set(-W/2 + 0.09, 2.8, -2);
  portCanvas.rotation.y = Math.PI/2;
  // ── PAINTED FAMILY GROUP ────────────────────────────────────────────────────
  // Three of them look out at you. The smallest one is turned to the wall.
  const famTex = new BABYLON.DynamicTexture('entr_familyTex', {width:320, height:430}, scene, false);
  const fc = famTex.getContext();
  const W2 = 320, H2 = 430;
  let rs = 20261209;
  const rnd = () => { rs = (rs * 1103515245 + 12345) & 0x7fffffff; return rs / 0x7fffffff; };

  // the room behind them: warm wall, a dark dado, a smudge of light
  const bgGrad = fc.createLinearGradient(0, 0, 0, H2);
  bgGrad.addColorStop(0, '#3a2a19'); bgGrad.addColorStop(0.45, '#2c1f13'); bgGrad.addColorStop(0.72, '#1e150d'); bgGrad.addColorStop(1, '#140e08');
  fc.fillStyle = bgGrad; fc.fillRect(0, 0, W2, H2);
  for (let b = 0; b < 70; b++) {
    fc.fillStyle = 'rgba(120,88,48,' + (0.02 + rnd() * 0.05) + ')';
    fc.beginPath(); fc.ellipse(rnd() * W2, rnd() * H2 * 0.8, 18 + rnd() * 60, 12 + rnd() * 40, rnd() * 3, 0, Math.PI * 2); fc.fill();
  }
  // dado rail and skirting behind the sitters
  fc.fillStyle = 'rgba(18,12,7,0.55)'; fc.fillRect(0, H2 * 0.66, W2, H2 * 0.34);
  fc.fillStyle = 'rgba(96,70,38,0.30)'; fc.fillRect(0, H2 * 0.655, W2, 3);

  // Painted narrow and pale: long jaw, deep-set eyes, hollow cheeks, thin mouth.
  // Helga is the centre sitter — iron-grey hair loose past the shoulders.
  function paintedFigure(o) {
    const cx = o.cx, baseY = o.baseY, h = o.h, facing = o.facing;
    const headR = h * 0.104;
    const headCY = baseY - h * 0.800;
    const torsoTop = headCY + headR * 1.18;
    const skin = o.skin, skinSh = o.skinSh;

    // torso: squared shoulders
    const grd = fc.createLinearGradient(cx - h*0.22, torsoTop, cx + h*0.22, baseY);
    grd.addColorStop(0, o.clothB); grd.addColorStop(0.40, o.clothA); grd.addColorStop(1, o.clothB);
    fc.fillStyle = grd;
    fc.beginPath();
    fc.moveTo(cx - h*0.060, torsoTop);
    fc.quadraticCurveTo(cx - h*0.168, torsoTop + h*0.048, cx - h*0.212, baseY);
    fc.lineTo(cx + h*0.212, baseY);
    fc.quadraticCurveTo(cx + h*0.168, torsoTop + h*0.048, cx + h*0.060, torsoTop);
    fc.closePath(); fc.fill();

    if (facing) {
      // long neck
      fc.fillStyle = skinSh;
      fc.beginPath();
      fc.moveTo(cx - headR*0.28, headCY + headR*0.58);
      fc.lineTo(cx + headR*0.28, headCY + headR*0.58);
      fc.lineTo(cx + headR*0.38, torsoTop + h*0.014);
      fc.lineTo(cx - headR*0.38, torsoTop + h*0.014);
      fc.closePath(); fc.fill();
      // lace at the throat
      fc.fillStyle = 'rgba(206,198,184,0.38)';
      fc.beginPath();
      fc.moveTo(cx - headR*0.60, torsoTop + h*0.022);
      fc.quadraticCurveTo(cx, torsoTop - h*0.018, cx + headR*0.60, torsoTop + h*0.022);
      fc.lineTo(cx + headR*0.32, torsoTop + h*0.066);
      fc.quadraticCurveTo(cx, torsoTop + h*0.034, cx - headR*0.32, torsoTop + h*0.066);
      fc.closePath(); fc.fill();
    }

    // head: long oval, narrower than it is tall
    fc.fillStyle = facing ? skin : o.clothB;
    fc.beginPath(); fc.ellipse(cx, headCY, headR*0.73, headR*1.07, 0, 0, Math.PI*2); fc.fill();

    // hair behind the face
    fc.fillStyle = o.hairDark;
    if (o.style === 'long') {
      // falls past the shoulders on both sides
      fc.beginPath();
      fc.moveTo(cx - headR*0.74, headCY - headR*0.30);
      fc.quadraticCurveTo(cx - headR*1.05, headCY + headR*0.70, cx - headR*0.86, headCY + headR*1.95);
      fc.lineTo(cx - headR*0.34, headCY + headR*1.85);
      fc.quadraticCurveTo(cx - headR*0.60, headCY + headR*0.70, cx - headR*0.52, headCY - headR*0.20);
      fc.closePath(); fc.fill();
      fc.beginPath();
      fc.moveTo(cx + headR*0.74, headCY - headR*0.30);
      fc.quadraticCurveTo(cx + headR*1.05, headCY + headR*0.70, cx + headR*0.86, headCY + headR*1.95);
      fc.lineTo(cx + headR*0.34, headCY + headR*1.85);
      fc.quadraticCurveTo(cx + headR*0.60, headCY + headR*0.70, cx + headR*0.52, headCY - headR*0.20);
      fc.closePath(); fc.fill();
    } else if (o.style === 'bun') {
      // hair drawn back tight: a knot behind, narrow wings at the temples
      fc.beginPath(); fc.ellipse(cx + headR*0.62, headCY + headR*0.06, headR*0.34, headR*0.32, 0, 0, Math.PI*2); fc.fill();
      fc.beginPath(); fc.ellipse(cx - headR*0.76, headCY - headR*0.06, headR*0.20, headR*0.46, 0.15, 0, Math.PI*2); fc.fill();
      fc.beginPath(); fc.ellipse(cx + headR*0.76, headCY - headR*0.06, headR*0.20, headR*0.46, -0.15, 0, Math.PI*2); fc.fill();
    }

    if (facing) {
      // painterly shading: light from the left, shadow down the right
      const fg = fc.createLinearGradient(cx - headR*0.75, headCY - headR, cx + headR*0.75, headCY + headR);
      fg.addColorStop(0, 'rgba(0,0,0,0.04)'); fg.addColorStop(0.42, 'rgba(0,0,0,0)'); fg.addColorStop(1, 'rgba(0,0,0,0.40)');
      fc.fillStyle = fg;
      fc.beginPath(); fc.ellipse(cx, headCY, headR*0.73, headR*1.07, 0, 0, Math.PI*2); fc.fill();
      // hollow cheeks
      fc.fillStyle = 'rgba(96,78,68,0.20)';
      fc.beginPath(); fc.ellipse(cx - headR*0.42, headCY + headR*0.30, headR*0.20, headR*0.28, 0.3, 0, Math.PI*2); fc.fill();
      fc.beginPath(); fc.ellipse(cx + headR*0.42, headCY + headR*0.30, headR*0.20, headR*0.28, -0.3, 0, Math.PI*2); fc.fill();

      // hair on top of the skull
      fc.fillStyle = o.hairDark;
      fc.beginPath();
      fc.ellipse(cx, headCY - headR*0.52, headR*0.80, headR*0.62, 0, Math.PI, Math.PI*2);
      fc.fill();
      if (o.style === 'swept') {
        fc.beginPath(); fc.ellipse(cx - headR*0.80, headCY - headR*0.10, headR*0.16, headR*0.34, 0.2, 0, Math.PI*2); fc.fill();
        fc.beginPath(); fc.ellipse(cx + headR*0.80, headCY - headR*0.10, headR*0.16, headR*0.34, -0.2, 0, Math.PI*2); fc.fill();
      }
      // centre parting and a few loose strands
      fc.strokeStyle = o.hairLight; fc.lineWidth = headR*0.05; fc.lineCap='round';
      fc.beginPath(); fc.moveTo(cx, headCY - headR*1.02); fc.lineTo(cx + headR*0.04, headCY - headR*0.66); fc.stroke();
      if (o.style === 'long') {
        for (let st = 0; st < 4; st++) {
          const sgn = st < 2 ? -1 : 1, off = headR*(0.40 + (st % 2) * 0.34);
          fc.strokeStyle = o.hairLight; fc.lineWidth = headR*0.035;
          fc.beginPath();
          fc.moveTo(cx + sgn*off, headCY - headR*0.30);
          fc.quadraticCurveTo(cx + sgn*off*1.28, headCY + headR*0.80, cx + sgn*off*0.96, headCY + headR*1.85);
          fc.stroke();
        }
      }

      // brow ridge shadow, then the socket hollow
      fc.fillStyle = 'rgba(40,28,22,0.22)';
      fc.beginPath(); fc.ellipse(cx - headR*0.30, headCY - headR*0.20, headR*0.29, headR*0.12, 0.05, 0, Math.PI*2); fc.fill();
      fc.beginPath(); fc.ellipse(cx + headR*0.30, headCY - headR*0.20, headR*0.29, headR*0.12, -0.05, 0, Math.PI*2); fc.fill();
      fc.fillStyle = 'rgba(64,46,38,0.40)';
      fc.beginPath(); fc.ellipse(cx - headR*0.30, headCY - headR*0.01, headR*0.21, headR*0.14, 0, 0, Math.PI*2); fc.fill();
      fc.beginPath(); fc.ellipse(cx + headR*0.30, headCY - headR*0.01, headR*0.21, headR*0.14, 0, 0, Math.PI*2); fc.fill();

      // eyes: small, deep-set, heavy upper lid
      fc.fillStyle = 'rgba(226,216,200,0.55)';
      fc.beginPath(); fc.ellipse(cx - headR*0.30, headCY - headR*0.02, headR*0.125, headR*0.058, 0, 0, Math.PI*2); fc.fill();
      fc.beginPath(); fc.ellipse(cx + headR*0.30, headCY - headR*0.02, headR*0.125, headR*0.058, 0, 0, Math.PI*2); fc.fill();
      fc.fillStyle = 'rgba(48,54,50,0.92)';
      fc.beginPath(); fc.ellipse(cx - headR*0.30, headCY - headR*0.015, headR*0.058, headR*0.055, 0, 0, Math.PI*2); fc.fill();
      fc.beginPath(); fc.ellipse(cx + headR*0.30, headCY - headR*0.015, headR*0.058, headR*0.055, 0, 0, Math.PI*2); fc.fill();
      fc.fillStyle = 'rgba(18,14,12,0.95)';
      fc.beginPath(); fc.ellipse(cx - headR*0.30, headCY - headR*0.015, headR*0.028, headR*0.030, 0, 0, Math.PI*2); fc.fill();
      fc.beginPath(); fc.ellipse(cx + headR*0.30, headCY - headR*0.015, headR*0.028, headR*0.030, 0, 0, Math.PI*2); fc.fill();
      // upper lid line
      fc.strokeStyle = 'rgba(26,18,14,0.92)'; fc.lineWidth = headR*0.055;
      fc.beginPath(); fc.moveTo(cx - headR*0.42, headCY - headR*0.055); fc.quadraticCurveTo(cx - headR*0.30, headCY - headR*0.095, cx - headR*0.18, headCY - headR*0.055); fc.stroke();
      fc.beginPath(); fc.moveTo(cx + headR*0.18, headCY - headR*0.055); fc.quadraticCurveTo(cx + headR*0.30, headCY - headR*0.095, cx + headR*0.42, headCY - headR*0.055); fc.stroke();
      // brows
      fc.strokeStyle = o.hairDark; fc.lineWidth = headR*0.070;
      fc.beginPath(); fc.moveTo(cx - headR*0.44, headCY - headR*0.20); fc.quadraticCurveTo(cx - headR*0.30, headCY - headR*0.27, cx - headR*0.16, headCY - headR*0.21); fc.stroke();
      fc.beginPath(); fc.moveTo(cx + headR*0.16, headCY - headR*0.21); fc.quadraticCurveTo(cx + headR*0.30, headCY - headR*0.27, cx + headR*0.44, headCY - headR*0.20); fc.stroke();

      // long straight nose
      fc.fillStyle = 'rgba(104,82,70,0.42)';
      fc.beginPath();
      fc.moveTo(cx - headR*0.05, headCY - headR*0.06);
      fc.lineTo(cx + headR*0.06, headCY - headR*0.06);
      fc.lineTo(cx + headR*0.05, headCY + headR*0.30);
      fc.lineTo(cx - headR*0.05, headCY + headR*0.30);
      fc.closePath(); fc.fill();
      fc.fillStyle = 'rgba(255,250,240,0.20)';
      fc.beginPath(); fc.ellipse(cx - headR*0.03, headCY + headR*0.22, headR*0.03, headR*0.08, 0, 0, Math.PI*2); fc.fill();
      fc.fillStyle = 'rgba(90,70,60,0.34)';
      fc.beginPath(); fc.ellipse(cx - headR*0.10, headCY + headR*0.31, headR*0.035, headR*0.024, 0, 0, Math.PI*2); fc.fill();
      fc.beginPath(); fc.ellipse(cx + headR*0.10, headCY + headR*0.31, headR*0.035, headR*0.024, 0, 0, Math.PI*2); fc.fill();

      // thin, closed, slightly down-turned mouth
      fc.strokeStyle = 'rgba(66,32,30,0.95)'; fc.lineWidth = headR*0.070; fc.lineCap='round';
      fc.beginPath();
      fc.moveTo(cx - headR*0.20, headCY + headR*0.55);
      fc.quadraticCurveTo(cx, headCY + headR*0.585, cx + headR*0.20, headCY + headR*0.55);
      fc.stroke();
      fc.fillStyle = 'rgba(150,108,100,0.30)';
      fc.beginPath(); fc.ellipse(cx, headCY + headR*0.63, headR*0.15, headR*0.055, 0, 0, Math.PI*2); fc.fill();
      // jaw and chin shadow
      fc.fillStyle = 'rgba(84,66,56,0.26)';
      fc.beginPath(); fc.ellipse(cx, headCY + headR*0.86, headR*0.30, headR*0.13, 0, 0, Math.PI*2); fc.fill();
    } else {
      // turned away: the back of the head, a seam of hair, no face
      fc.fillStyle = o.hairDark;
      fc.beginPath(); fc.ellipse(cx, headCY, headR*0.80, headR*1.06, 0, 0, Math.PI*2); fc.fill();
      fc.strokeStyle = o.hairLight; fc.lineWidth = headR*0.06;
      fc.beginPath(); fc.moveTo(cx, headCY - headR*0.96); fc.lineTo(cx, headCY + headR*0.92); fc.stroke();
      fc.beginPath(); fc.moveTo(cx - headR*0.40, headCY - headR*0.60); fc.quadraticCurveTo(cx - headR*0.52, headCY, cx - headR*0.34, headCY + headR*0.70); fc.stroke();
      fc.beginPath(); fc.moveTo(cx + headR*0.40, headCY - headR*0.60); fc.quadraticCurveTo(cx + headR*0.52, headCY, cx + headR*0.34, headCY + headR*0.70); fc.stroke();
      // the pale nape of the neck, just visible
      fc.fillStyle = 'rgba(196,180,166,0.50)';
      fc.beginPath(); fc.ellipse(cx, headCY + headR*0.98, headR*0.26, headR*0.12, 0, 0, Math.PI*2); fc.fill();
    }
  }

  // left: a tall man, hair swept back
  paintedFigure({cx:74,  baseY:352, h:252, facing:true,  clothA:'#141210', clothB:'#221d18',
                 skin:'#d6cabf', skinSh:'#b0a094', hairDark:'#241c16', hairLight:'#4a3a2c', style:'swept'});
  // centre: Helga, iron-grey hair loose past the shoulders
  paintedFigure({cx:160, baseY:352, h:266, facing:true,  clothA:'#191716', clothB:'#262322',
                 skin:'#ddd2c8', skinSh:'#b5a69b', hairDark:'#6b665f', hairLight:'#8f8a82', style:'long'});
  // right: an older woman, grey hair drawn back
  paintedFigure({cx:250, baseY:352, h:244, facing:true,  clothA:'#181418', clothB:'#241d24',
                 skin:'#d3c7bb', skinSh:'#ad9e93', hairDark:'#6e6963', hairLight:'#918c85', style:'bun'});
  // front: the smallest one, turned to the wall
  paintedFigure({cx:158, baseY:388, h:150, facing:false, clothA:'#151210', clothB:'#211a13',
                 skin:'#d3c7bb', skinSh:'#ad9e93', hairDark:'#2a221c', hairLight:'#4a3a2c', style:'long'});

  // oil: soft glaze, craquelure, and sixty years of varnish
  for (let g = 0; g < 26; g++) {
    fc.fillStyle = 'rgba(120,96,60,' + (0.012 + rnd() * 0.030) + ')';
    fc.beginPath(); fc.ellipse(rnd() * W2, rnd() * H2, 24 + rnd() * 70, 16 + rnd() * 50, rnd() * 3, 0, Math.PI * 2); fc.fill();
  }
  fc.strokeStyle = 'rgba(18,12,7,0.30)'; fc.lineWidth = 0.7;
  for (let c2 = 0; c2 < 70; c2++) {
    let cxp = rnd() * W2, cyp = rnd() * H2;
    fc.beginPath(); fc.moveTo(cxp, cyp);
    for (let sg = 0; sg < 3; sg++) { cxp += (rnd() - 0.5) * 34; cyp += (rnd() - 0.5) * 34; fc.lineTo(cxp, cyp); }
    fc.stroke();
  }
  const vg = fc.createRadialGradient(W2 * 0.5, H2 * 0.46, Math.min(W2, H2) * 0.26, W2 * 0.5, H2 * 0.46, Math.max(W2, H2) * 0.72);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(10,6,2,0.62)');
  fc.fillStyle = vg; fc.fillRect(0, 0, W2, H2);
  fc.fillStyle = 'rgba(120,92,40,0.10)'; fc.fillRect(0, 0, W2, H2);
  famTex.update();
  const portM = mat('portCanvasM'); portM.diffuseTexture = famTex; portM.emissiveTexture = famTex;
  portM.emissiveColor = new BABYLON.Color3(0.55, 0.48, 0.38); portM.backFaceCulling = false;
  portCanvas.material = portM;
  // Gilt inner frame + corner rosettes
  const entrGiltM = mat('entrGiltM'); entrGiltM.diffuseColor=new BABYLON.Color3(0.32,0.25,0.12); entrGiltM.specularColor=new BABYLON.Color3(0.5,0.4,0.2); entrGiltM.specularPower=40;
  [[0.0,0.575,0.9,0.045],[0.0,-0.575,0.9,0.045],[-0.435,0.0,0.045,1.2],[0.435,0.0,0.045,1.2]].forEach(([oz,oy,bw,bh],bi)=>{
    const bar=BABYLON.MeshBuilder.CreateBox('portGilt'+bi,{width:0.018,height:bh,depth:bw},scene);
    bar.position.set(-W/2+0.088, 2.8+oy, -2+oz); bar.material=entrGiltM; bar.isPickable=false;
  });
  [[-0.62,-0.47],[0.62,-0.47],[-0.62,0.47],[0.62,0.47]].forEach(([oy,oz],ri)=>{
    const ros=BABYLON.MeshBuilder.CreateSphere('portRos'+ri,{diameter:0.09,segments:8},scene);
    ros.position.set(-W/2+0.05, 2.8+oy, -2+oz); ros.material=entrGiltM; ros.isPickable=false;
  });

  // ── STANDING MIRROR (left-front corner) ─────────────────────────────────────
  const mirFrame = BABYLON.MeshBuilder.CreateBox('mirFrame', {width:0.8, height:2.0, depth:0.08}, scene);
  mirFrame.position.set(-W/2 + 0.3, 1.0, D/2 - 1);
  mirFrame.rotation.y = Math.PI * 0.15;
  mirFrame.material = woodM;
  const mirGlass = BABYLON.MeshBuilder.CreatePlane('mirGlass', {width:0.6, height:1.7}, scene);
  mirGlass.position.set(-W/2 + 0.32, 1.0, D/2 - 1);
  mirGlass.rotation.y = Math.PI * 0.15;
  const mirM = mat('mirM');
  mirM.diffuseColor = new BABYLON.Color3(0.05, 0.05, 0.08);
  mirM.emissiveColor = new BABYLON.Color3(0.008, 0.008, 0.015);
  mirM.specularColor = new BABYLON.Color3(0.15, 0.15, 0.2);
  mirM.specularPower = 64;
  mirM.alpha = 0.55;
  mirGlass.material = mirM;

  // ── COAT RACK WITH BLACK CLOAK (right-front corner) ─────────────────────────
  const rackPole = BABYLON.MeshBuilder.CreateCylinder('rackPole', {diameterTop:0.05, diameterBottom:0.07, height:2.0, tessellation:8}, scene);
  rackPole.position.set(W/2 - 0.8, 1.0, D/2 - 1);
  rackPole.material = woodM;
  // Hook arms
  for (let h = 0; h < 3; h++) {
    const hook = BABYLON.MeshBuilder.CreateCylinder('hook'+h, {diameter:0.03, height:0.15, tessellation:4}, scene);
    hook.position.set(W/2 - 0.8, 1.6 - h*0.25, D/2 - 1 + 0.08);
    hook.rotation.x = Math.PI/2;
    hook.material = woodM;
  }
  // The Black Cloak hanging
  const cloakM = mat('cloakM');
  cloakM.diffuseColor = new BABYLON.Color3(0.04, 0.03, 0.05);
  cloakM.specularColor = new BABYLON.Color3(0.08, 0.06, 0.1);
  cloakM.specularPower = 4;
  const cloakBody = BABYLON.MeshBuilder.CreateBox('cloakMesh', {width:0.5, height:1.2, depth:0.15}, scene);
  cloakBody.position.set(W/2 - 0.8, 1.0, D/2 - 1 + 0.1);
  cloakBody.material = cloakM;
  // Silver moth clasp
  const clasp = BABYLON.MeshBuilder.CreateSphere('clasp', {diameter:0.05, segments:8}, scene);
  clasp.position.set(W/2 - 0.8, 1.5, D/2 - 1 + 0.15);
  clasp.material = mat('claspM'); clasp.material.diffuseColor = new BABYLON.Color3(0.4, 0.4, 0.42);
  clasp.material.specularColor = new BABYLON.Color3(0.5, 0.5, 0.55); clasp.material.specularPower = 48;

  // ── CONSOLE TABLE WITH SEALED LETTER (front wall) ───────────────────────────
  const console = BABYLON.MeshBuilder.CreateBox('console', {width:1.2, height:0.07, depth:0.42}, scene);
  console.position.set(-2.5, 0.83, D/2 - 0.25);
  console.material = woodM;
  [[-0.52,-0.14],[0.52,-0.14],[-0.52,0.14],[0.52,0.14]].forEach(([lx,lz],li)=>{
    const leg=BABYLON.MeshBuilder.CreateCylinder('consoleLeg'+li,{diameterTop:0.05,diameterBottom:0.07,height:0.8,tessellation:8},scene);
    leg.position.set(-2.5+lx,0.4,D/2-0.25+lz); leg.material=woodM;
  });
  const consoleApron=BABYLON.MeshBuilder.CreateBox('consoleApron',{width:1.05,height:0.09,depth:0.04},scene);
  consoleApron.position.set(-2.5,0.76,D/2-0.39); consoleApron.material=woodM;
  // Drawer detail
  const drawer = BABYLON.MeshBuilder.CreateBox('drawer', {width:1.0, height:0.25, depth:0.02}, scene);
  drawer.position.set(-2.5, 0.55, D/2 - 0.06); drawer.material = woodM;
  const knob = BABYLON.MeshBuilder.CreateSphere('knob', {diameter:0.04, segments:6}, scene);
  knob.position.set(-2.5, 0.55, D/2 - 0.03); knob.material = mat('knobM'); knob.material.diffuseColor = new BABYLON.Color3(0.2, 0.15, 0.08);

  // Sealed Letter on console
  const letterM = mat('letterM');
  letterM.diffuseColor = new BABYLON.Color3(0.55, 0.45, 0.30);
  const letter = BABYLON.MeshBuilder.CreateBox('letterMesh', {width:0.22, height:0.01, depth:0.15}, scene);
  letter.position.set(-2.5, 0.87, D/2 - 0.25);
  letter.material = letterM;
  // Black wax seal
  const seal = BABYLON.MeshBuilder.CreateSphere('seal', {diameter:0.04, segments:8}, scene);
  seal.position.set(-2.5, 0.88, D/2 - 0.25);
  seal.scaling.y = 0.4;
  seal.material = mat('sealM'); seal.material.diffuseColor = new BABYLON.Color3(0.05, 0.03, 0.08);
  seal.material.emissiveColor = new BABYLON.Color3(0.01, 0.005, 0.02);

  // ── IRON KEY ON HOOK (near the door) ────────────────────────────────────────
  const keyHook = BABYLON.MeshBuilder.CreateCylinder('keyHook', {diameter:0.02, height:0.08, tessellation:4}, scene);
  keyHook.position.set(2.5, 1.8, D/2 - 0.06);
  keyHook.rotation.x = Math.PI/2;
  keyHook.material = woodM;
  const keyM = mat('keyM');
  keyM.diffuseColor = new BABYLON.Color3(0.2, 0.18, 0.16);
  keyM.specularColor = new BABYLON.Color3(0.3, 0.28, 0.25);
  const keyBow = BABYLON.MeshBuilder.CreateTorus('keyBow', {diameter:0.08, thickness:0.015, tessellation:12}, scene);
  keyBow.position.set(2.5, 1.72, D/2 - 0.06);
  keyBow.material = keyM;
  const keyShaft = BABYLON.MeshBuilder.CreateBox('keyShaft', {width:0.02, height:0.15, depth:0.02}, scene);
  keyShaft.position.set(2.5, 1.63, D/2 - 0.06);
  keyShaft.material = keyM;

  // ── STAFF AND SPELL BOOK (complete the six-item room loop) ────────────────
  const staffM = mat('staffM'); staffM.diffuseColor = new BABYLON.Color3(0.17,0.10,0.05);
  // Leaning against the wall beside the hearth, out of the walk line, rather
  // than standing free in the middle of the floor.
  const staffStem = BABYLON.MeshBuilder.CreateCylinder('staffStem', {diameterTop:0.055,diameterBottom:0.09,height:1.85,tessellation:8}, scene);
  staffStem.position.set(-2.45,0.89,-5.59); staffStem.rotation.x=-0.26; staffStem.rotation.y=0.30; staffStem.material=staffM;
  const staffTip = BABYLON.MeshBuilder.CreateSphere('staffTip', {diameter:0.16,segments:8}, scene);
  staffTip.position.set(-2.45,1.86,-5.86); staffTip.rotation.y=0.30; staffTip.material=emitM('staffTipM',0.18,0.22,0.12,0.35);

  const bookM = mat('spellbookM'); bookM.diffuseColor=new BABYLON.Color3(0.16,0.04,0.07);
  const spellbook = BABYLON.MeshBuilder.CreateBox('spellbookMesh', {width:0.22,height:0.065,depth:0.18}, scene);
  spellbook.position.set(-2.08,0.89,D/2-0.25); spellbook.material=bookM;

  // ── DRIED ROSEMARY ABOVE DOORWAY (left wall, hanging) ───────────────────────
  const rosemaryM = mat('rosemaryM');
  rosemaryM.diffuseColor = new BABYLON.Color3(0.22, 0.26, 0.14);
  for (let r = 0; r < 2; r++) {
    const bundle = BABYLON.MeshBuilder.CreateCylinder('rosemary'+r, {diameterTop:0.03, diameterBottom:0.08, height:0.3, tessellation:6}, scene);
    bundle.position.set(-W/2 + 0.12, 2.8, -3.5 + r*1.5);
    bundle.rotation.z = Math.PI/2 + (r%2 ? 0.1 : -0.1);
    bundle.rotation.y = Math.PI/2;
    bundle.material = rosemaryM;
  }

  // ── HANGING DRIED HERBS FROM BEAMS ──────────────────────────────────────────
  const herbPositions = [[-5, -1], [3, 2], [-2, 3], [5, -3], [0, 0]];
  herbPositions.forEach(([hx, hz], hi) => {
    const herb = BABYLON.MeshBuilder.CreateCylinder('herb'+hi, {diameterTop:0.03, diameterBottom:0.1, height:0.35, tessellation:6}, scene);
    herb.position.set(hx, H - 0.45, hz);
    const hm = mat('herbM'+hi);
    hm.diffuseColor = new BABYLON.Color3(0.20 + Math.random()*0.08, 0.24 + Math.random()*0.06, 0.10 + Math.random()*0.04);
    herb.material = hm;
    // String
    const string = BABYLON.MeshBuilder.CreateCylinder('herbStr'+hi, {diameter:0.005, height:0.25, tessellation:4}, scene);
    string.position.set(hx, H - 0.25, hz);
    string.material = mat('herbStrM'+hi); string.material.diffuseColor = new BABYLON.Color3(0.15, 0.12, 0.08);
  });

  // ── RED PERSIAN RUG ─────────────────────────────────────────────────────────
  let rugTex = null;
  if(typeof BABYLON.DynamicTexture !== 'undefined'){
    const dt=new BABYLON.DynamicTexture('entr_rugTex',{width:256,height:352},scene,false);
    const rc=dt.getContext();
    rc.fillStyle='#4a0a0e'; rc.fillRect(0,0,256,352);
    rc.strokeStyle='#c89632'; rc.lineWidth=8; rc.strokeRect(10,10,236,332);
    rc.strokeStyle='#7a1a20'; rc.lineWidth=4; rc.strokeRect(20,20,216,312);
    rc.strokeStyle='#d4a242'; rc.lineWidth=3;
    rc.beginPath(); rc.moveTo(128,70); rc.lineTo(196,176); rc.lineTo(128,282); rc.lineTo(60,176); rc.closePath(); rc.stroke();
    rc.beginPath(); rc.arc(128,176,34,0,Math.PI*2); rc.stroke();
    rc.fillStyle='#3a080c'; rc.fill();
    rc.fillStyle='rgba(212,162,66,0.35)';
    for(let d=0;d<90;d++){ rc.beginPath(); rc.arc(28+Math.random()*200,28+Math.random()*296,1.6,0,Math.PI*2); rc.fill(); }
    rc.strokeStyle='rgba(0,0,0,0.10)'; rc.lineWidth=1;
    for(let ry=0;ry<352;ry+=3){ rc.beginPath(); rc.moveTo(0,ry); rc.lineTo(256,ry); rc.stroke(); }
    dt.update(); rugTex=dt;
  }
  const rugM = mat('rugM');
  if(rugTex){ rugM.diffuseTexture = rugTex; rugM.emissiveColor=new BABYLON.Color3(0.20,0.16,0.12); }
  else { rugM.diffuseColor = new BABYLON.Color3(0.30, 0.06, 0.04); }
  rugM.specularColor = new BABYLON.Color3(0.05, 0.02, 0.01);
  const rug = BABYLON.MeshBuilder.CreateGround('rug', {width:4.0, height:5.5, subdivisions:2}, scene);
  rug.position.set(0, 0.01, 0.5); rug.material = rugM;
  // Rug border (slightly lighter)
  const rugBorderM = mat('rugBorderM');
  rugBorderM.diffuseColor = new BABYLON.Color3(0.35, 0.12, 0.06);
  const rugBorder = BABYLON.MeshBuilder.CreateGround('rugBorder', {width:4.3, height:5.8, subdivisions:1}, scene);
  rugBorder.position.set(0, 0.008, 0.5); rugBorder.material = rugBorderM;

  // ── COBWEBS IN CORNERS ──────────────────────────────────────────────────────
  const webM = mat('webM');
  webM.diffuseColor = new BABYLON.Color3(0.25, 0.22, 0.18);
  webM.alpha = 0.15;
  const corners = [
    {pos: [-W/2+0.1, H-0.5, -D/2+0.1], rot: 0},
    {pos: [ W/2-0.1, H-0.5, -D/2+0.1], rot: Math.PI/2},
    {pos: [-W/2+0.1, H-0.5,  D/2-0.1], rot: -Math.PI/2},
    {pos: [ W/2-0.1, H-0.5,  D/2-0.1], rot: Math.PI},
  ];
  corners.forEach((c, ci) => {
    const web = BABYLON.MeshBuilder.CreatePlane('web'+ci, {width:1.8, height:1.5}, scene);
    web.position.set(c.pos[0], c.pos[1], c.pos[2]);
    web.rotation.y = c.rot;
    web.material = webM.clone('webM'+ci);
  });

  // ── WALL SCONCES (amber candle light) ──────────────────────────────────────
  function sconce(nm, pos, rotY) {
    const bracket = BABYLON.MeshBuilder.CreateBox(nm+'_bracket', {width:0.08, height:0.25, depth:0.12}, scene);
    bracket.position.copyFrom(pos); bracket.rotation.y = rotY;
    bracket.material = woodM;
    const candle = BABYLON.MeshBuilder.CreateCylinder(nm+'_candle', {diameter:0.05, height:0.18, tessellation:8}, scene);
    candle.position.set(pos.x, pos.y + 0.12, pos.z); candle.rotation.y = rotY;
    candle.material = mat(nm+'_cM'); candle.material.diffuseColor = new BABYLON.Color3(0.5, 0.45, 0.3);
    const flame = BABYLON.MeshBuilder.CreateSphere(nm+'_flame', {diameter:0.03, segments:6}, scene);
    flame.position.set(pos.x, pos.y + 0.25, pos.z);
    flame.scaling.y = 2.0;
    flame.material = emitM(nm+'_fM', 1.0, 0.62, 0.12, 1.0);
  }
  sconce('sconceL1', new BABYLON.Vector3(-W/2 + 0.1, 2.5, 0), Math.PI/2);
  sconce('sconceR1', new BABYLON.Vector3(W/2 - 0.1, 2.5, 0), -Math.PI/2);
  sconce('sconceB1', new BABYLON.Vector3(-4, 2.5, -D/2 + 0.1), 0);
  sconce('sconceB2', new BABYLON.Vector3(4, 2.5, -D/2 + 0.1), 0);

  // Model diagnostics are opt-in: add ?debug=1 to the URL.
  if(new URLSearchParams(location.search).get('debug') === '1'){
    const dbgEl=document.createElement('div'); dbgEl.id='dbgLoad';
    dbgEl.style.cssText='position:fixed;top:40px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,0.8);color:#0f0;font:11px monospace;padding:4px 8px;z-index:9999;max-width:90%;pointer-events:none';
    document.body.appendChild(dbgEl);
  }

  // ── WAINSCOT PANELING (dado rail + raised panels, front + left walls) ─────
  const entrPanelM = pbr('entrPanelM', TEX.darkwood_d, TEX.darkwood_n, 2, 1, new BABYLON.Color3(0.38, 0.28, 0.16));
  const entrRailM = mat('entrRailM'); entrRailM.diffuseColor=new BABYLON.Color3(0.16,0.10,0.05);
  const frtRail=BABYLON.MeshBuilder.CreateBox('entrRailF',{width:W,height:0.1,depth:0.12},scene);
  frtRail.position.set(0,1.22,D/2-0.05); frtRail.material=entrRailM; frtRail.isPickable=false;
  const frtBase=BABYLON.MeshBuilder.CreateBox('entrBaseF',{width:W,height:0.16,depth:0.1},scene);
  frtBase.position.set(0,0.08,D/2-0.05); frtBase.material=entrRailM; frtBase.isPickable=false;
  for(let pi=0;pi<13;pi++){
    const px=-7.5+pi*1.25;
    const pn=BABYLON.MeshBuilder.CreateBox('entrFPanel'+pi,{width:0.95,height:0.72,depth:0.035},scene);
    pn.position.set(px,0.62,D/2-0.06); pn.material=entrPanelM; pn.isPickable=false;
    const bd=BABYLON.MeshBuilder.CreateBox('entrFBead'+pi,{width:0.81,height:0.58,depth:0.02},scene);
    bd.position.set(px,0.62,D/2-0.048); bd.material=entrPanelM; bd.isPickable=false;
  }
  // Left wall run (clear of the living-room door at z 2.25..3.75 and the corner mirror)
  const lwRail=BABYLON.MeshBuilder.CreateBox('entrRailL',{width:0.12,height:0.1,depth:8.1},scene);
  lwRail.position.set(-W/2+0.05,1.22,-1.85); lwRail.material=entrRailM; lwRail.isPickable=false;
  const lwBase=BABYLON.MeshBuilder.CreateBox('entrBaseL',{width:0.1,height:0.16,depth:8.1},scene);
  lwBase.position.set(-W/2+0.05,0.08,-1.85); lwBase.material=entrRailM; lwBase.isPickable=false;
  for(let pi=0;pi<7;pi++){
    const pz=-5.4+pi*1.25;
    const pn=BABYLON.MeshBuilder.CreateBox('entrLPanel'+pi,{width:0.035,height:0.72,depth:0.95},scene);
    pn.position.set(-W/2+0.07,0.62,pz); pn.material=entrPanelM; pn.isPickable=false;
    const bd=BABYLON.MeshBuilder.CreateBox('entrLBead'+pi,{width:0.02,height:0.58,depth:0.81},scene);
    bd.position.set(-W/2+0.052,0.62,pz); bd.material=entrPanelM; bd.isPickable=false;
  }

  // ── LIGHTS ──────────────────────────────────────────────────────────────────
  // Fireplace glow (warm amber)
  const fireLight = new BABYLON.PointLight('fireLight', new BABYLON.Vector3(fpX, 1.05, -5.46), scene);
  fireLight.diffuse = new BABYLON.Color3(1.0, 0.5, 0.15);
  fireLight.intensity = 1.8; fireLight.range = 10;

  // Moonlight from window (cool blue)
  const moonLight = new BABYLON.PointLight('moonLight', new BABYLON.Vector3(4.5, 3, D/2 - 0.5), scene);
  moonLight.diffuse = new BABYLON.Color3(0.25, 0.35, 0.55);
  moonLight.intensity = 0.4; moonLight.range = 9;

  // Sconce lights (warm amber, flickering)
  const sconceLights = [];
  const sconcePositions = [
    {pos: [-W/2 + 0.5, 2.6, 0], color: [0.7, 0.5, 0.2], range: 6},
    {pos: [W/2 - 0.5, 2.6, 0], color: [0.7, 0.5, 0.2], range: 6},
    {pos: [-4, 2.6, -D/2 + 0.5], color: [0.65, 0.45, 0.18], range: 6},
    {pos: [4, 2.6, -D/2 + 0.5], color: [0.65, 0.45, 0.18], range: 6},
  ];
  sconcePositions.forEach((sp, si) => {
    const sl = new BABYLON.PointLight('sconceLight'+si, new BABYLON.Vector3(sp.pos[0], sp.pos[1], sp.pos[2]), scene);
    sl.diffuse = new BABYLON.Color3(sp.color[0], sp.color[1], sp.color[2]);
    sl.intensity = 1.2; sl.range = sp.range * 1.5;
    sconceLights.push(sl);
  });

  // Candle light (mantel)
  const candleLight = new BABYLON.PointLight('candleLight', new BABYLON.Vector3(fpX + 0.62, fpMantelY + 0.46, -5.18), scene);
  candleLight.diffuse = new BABYLON.Color3(0.8, 0.55, 0.2);
  candleLight.intensity = 1.0; candleLight.range = 6;

  // Ambient (very low, warm)
  const ambient = new BABYLON.HemisphericLight('ambient', new BABYLON.Vector3(0, 1, 0), scene);
  ambient.intensity = 0.95; ambient.diffuse = new BABYLON.Color3(0.5, 0.45, 0.4); ambient.groundColor = new BABYLON.Color3(0.25, 0.2, 0.15);
  ambient.diffuse = new BABYLON.Color3(0.75, 0.67, 0.56);
  ambient.groundColor = new BABYLON.Color3(0.42, 0.34, 0.26);

  // Chandelier light + its flames are created further down; declared here so the
  // flicker loop can reach them.
  const chFlames = [];
  let chandLight = null;
  const chFlameM = emitM('chFlameM', 1.0, 0.62, 0.18, 1.0);

  // ── FLICKERING ──────────────────────────────────────────────────────────────
  let ft = 0;
  function flk(base, amp, sp, off) {
    return base + amp * (Math.sin(ft*sp + off)*0.5 + Math.sin(ft*sp*2.3 + off*1.7)*0.3 + Math.sin(ft*sp*0.41 + off*0.9)*0.2);
  }
  scene.registerBeforeRender(() => {
    ft += engine.getDeltaTime() * 0.001;
    fireLight.intensity = flk(1.8, 0.25, 3.7, 1.2);
    candleLight.intensity = flk(1.0, 0.15, 4.1, 0.5);
    sconceLights.forEach((sl, i) => {
      sl.intensity = flk(1.2, 0.12, 2.1 + i*0.7, i*1.3);
    });
    if (embers) embers.material.emissiveColor = new BABYLON.Color3(flk(0.7, 0.15, 3.7, 0.5), flk(0.22, 0.06, 3.7, 1.0), 0.02);
    // Flicker candle flame
    if (candleFlame) candleFlame.material.emissiveColor = new BABYLON.Color3(flk(1.0, 0.15, 4.1, 0.3), flk(0.65, 0.08, 4.1, 0.7), 0.12);
    if (chandLight) chandLight.intensity = flk(1.00, 0.18, 2.6, 0.8);
    if (chFlames.length) chFlameM.emissiveColor = new BABYLON.Color3(flk(1.0,0.16,3.3,0.4), flk(0.6,0.10,3.3,1.1), 0.16);
  });

  // ── INTERACTABLES ───────────────────────────────────────────────────────────
  interactables.set('staffStem', 'staff');
  interactables.set('staffTip', 'staff');
  interactables.set('spellbookMesh', 'spellbook');
  interactables.set('cloakMesh', 'cloak');
  interactables.set('letterMesh', 'letter');
  interactables.set('keyBow', 'key');
  interactables.set('keyShaft', 'key');
  interactables.set('rosemary0', 'rosemary');
  interactables.set('rosemary1', 'rosemary');
  for(const cn of ['clockBody','clockFace','clockHood','clockBase','clockDoorPick']){
    const cm = scene.getMeshByName(cn); if(cm) cm.isPickable = true;
    interactables.set(cn, 'clock');
  }
  interactables.set('portFrame', 'portrait');
  interactables.set('portCanvas', 'portrait');
  interactables.set('mirGlass', 'mirror');
  interactables.set('mirFrame', 'mirror');
  interactables.set('fpChamberBack', 'fireplace');
  interactables.set('embers', 'fireplace');
  interactables.set('fpMantelBeam', 'fireplace');
  interactables.set('fpKeyStone', 'fireplace');
  interactables.set('fpTools', 'fireplace');
  interactables.set('fpBellows', 'fireplace');
  interactables.set('fpFenderRail', 'fireplace');
  interactables.set('fpLogBasket', 'fireplace');
  interactables.set('herb0', 'herbwall');
  interactables.set('herb1', 'herbwall');
  interactables.set('herb2', 'herbwall');
  interactables.set('herb3', 'herbwall');
  interactables.set('herb4', 'herbwall');

  // ── DOORS ───────────────────────────────────────────────────────────────────
  // ── REAL 3D MODELS (Quaternius CC0) ───────────────────────────────────────
  // Fireplace model on back wall
  // Use the open procedural hearth; the imported solid mesh concealed its flames.
  
  // ── GRAND CHANDELIER (black iron, two tiers, sixteen candles) ───────────────
  // Replaces the small stock Light_Chandelier.glb. Hangs from the centre beam at
  // x=0, 2.9m across at the top tier, 3.35m off the floor at the bottom.
  const chandIronM = fpIronM;
  const chandWaxM = mat('chandWaxM'); chandWaxM.diffuseColor=new BABYLON.Color3(0.66,0.61,0.47);
  chandWaxM.specularColor=new BABYLON.Color3(0.12,0.12,0.10);
  const chandBoneM = mat('chandBoneM'); chandBoneM.diffuseColor=new BABYLON.Color3(0.60,0.56,0.46);
  const chandCyl=(n,d,h,x,y,z,m,t=12)=>{const c=BABYLON.MeshBuilder.CreateCylinder(n,{diameter:d,height:h,tessellation:t},scene);
    c.position.set(x,y,z); c.material=m; c.isPickable=false; return c;};
  const chandSphere=(n,d,x,y,z,m,sg=10)=>{const sp=BABYLON.MeshBuilder.CreateSphere(n,{diameter:d,segments:sg},scene);
    sp.position.set(x,y,z); sp.material=m; sp.isPickable=false; return sp;};

  // ceiling plate and chain
  chandCyl('chPlate', 0.30, 0.035, 0, H-0.30, 0, chandIronM, 12);
  for(let i=0;i<8;i++){
    const link = BABYLON.MeshBuilder.CreateTorus('chLink'+i,{diameter:0.115,tube:0.016,tessellation:8},scene);
    link.position.set(0, H-0.36-i*0.05, 0);
    link.rotation.set(Math.PI/2, (i%2)?Math.PI/2:0, 0);
    link.material = chandIronM; link.isPickable=false;
  }
  // crown: discs, collars and a knop
  chandCyl('chCrownTop', 0.30, 0.030, 0, 4.50, 0, chandIronM, 14);
  chandCyl('chCollarA',  0.16, 0.045, 0, 4.455, 0, chandIronM, 12);
  chandCyl('chColumn',   0.090,0.150, 0, 4.375, 0, chandIronM, 10);
  chandSphere('chKnop',  0.175, 0, 4.285, 0, chandIronM);
  chandCyl('chCollarB',  0.20, 0.040, 0, 4.195, 0, chandIronM, 12);
  chandCyl('chCrownBot', 0.34, 0.035, 0, 4.155, 0, chandIronM, 14);

  // one arm: iron tube from the crown, dipping then rising to a drip pan
  function chandArm(idx, ang, R, endY, candleH, lit){
    const cx = Math.cos(ang), sz = Math.sin(ang);
    const p0 = new BABYLON.Vector3(0.11*cx, 4.16, 0.11*sz);
    const p1 = new BABYLON.Vector3(0.60*cx, endY-0.30, 0.60*sz);
    const p2 = new BABYLON.Vector3(R*cx, endY, R*sz);
    const curve = BABYLON.Curve3.CreateQuadraticBezier(p0,p1,p2,12);
    const arm = BABYLON.MeshBuilder.CreateTube('chArm'+idx,{path:curve.getPoints(),radius:0.026,tessellation:8,cap:BABYLON.Mesh.CAP_ALL},scene);
    arm.material = chandIronM; arm.isPickable = false;
    chandCyl('chPan'+idx, 0.19, 0.022, R*cx, endY+0.015, R*sz, chandIronM, 12);
    chandCyl('chSock'+idx, 0.062, 0.050, R*cx, endY+0.050, R*sz, chandIronM, 10);
    if(candleH > 0){
      chandCyl('chCandle'+idx, 0.048, candleH, R*cx, endY+0.075+candleH/2, R*sz, chandWaxM, 10);
      if(lit){
        const fl = BABYLON.MeshBuilder.CreateSphere('chFlame'+idx,{diameter:0.045,segments:6},scene);
        fl.position.set(R*cx, endY+0.115+candleH, R*sz);   // sits on the wick, not in the wax
        fl.scaling.y = 2.3; fl.material = chFlameM; fl.isPickable=false;
        chFlames.push(fl);
      }
    }
  }
  // upper tier: eight long arms, outer ring
  const upH  = [0.26,0.22,0.14,0.30,0.18,0.24,0.00,0.20];
  const upLit= [true,true,false,true,true,true,false,true];
  for(let i=0;i<8;i++) chandArm(i, i/8*Math.PI*2, 1.45, 4.46, upH[i], upLit[i]);
  // lower tier: eight shorter arms, offset half a step
  const loH  = [0.18,0.12,0.20,0.16,0.09,0.22,0.15,0.00];
  const loLit= [true,false,true,true,false,true,true,false];
  for(let i=0;i<8;i++) chandArm(8+i, i/8*Math.PI*2 + Math.PI/8, 1.05, 3.94, loH[i], loLit[i]);

  // finial spike and the cage hung under it
  const chandSpike = BABYLON.MeshBuilder.CreateCylinder('chandSpike',{diameterTop:0.10,diameterBottom:0.012,height:0.34,tessellation:10},scene);
  chandSpike.position.set(0,3.98,0); chandSpike.material=chandIronM; chandSpike.isPickable=false;
  chandCyl('chCageTop', 0.28, 0.025, 0, 3.72, 0, chandIronM, 14);
  chandCyl('chCageBot', 0.28, 0.025, 0, 3.40, 0, chandIronM, 14);
  for(let i=0;i<8;i++){
    const a=i/8*Math.PI*2;
    chandCyl('chCageBar'+i, 0.012, 0.32, Math.cos(a)*0.132, 3.56, Math.sin(a)*0.132, chandIronM, 6);
  }
  chandCyl('chCageBase', 0.24, 0.018, 0, 3.385, 0, chandIronM, 14);
  const chandSkull = chandSphere('chandSkull', 0.115, 0, 3.56, 0, chandBoneM, 10);
  chandSkull.scaling.set(1, 0.92, 0.86);
  const chandBeak = BABYLON.MeshBuilder.CreateCylinder('chandBeak',{diameterTop:0.012,diameterBottom:0.045,height:0.10,tessellation:6},scene);
  chandBeak.position.set(0,3.52,-0.085); chandBeak.rotation.x = -1.25; chandBeak.material=chandBoneM; chandBeak.isPickable=false;
  chandCyl('chandSkullEye', 0.028, 0.012, -0.038, 3.585, -0.040, mat('chandEyeM'), 6);

  // cobwebs slung under the crown
  const webTex = new BABYLON.DynamicTexture('chWebTex',{width:128,height:128},scene,false);
  const wc = webTex.getContext();
  wc.clearRect(0,0,128,128);
  wc.strokeStyle='rgba(206,206,196,0.9)'; wc.lineWidth=1;
  for(let i=0;i<14;i++){ const a=i/14*Math.PI*2;
    wc.beginPath(); wc.moveTo(64,64); wc.lineTo(64+Math.cos(a)*63, 64+Math.sin(a)*63); wc.stroke(); }
  for(let r=11;r<64;r+=10){
    wc.beginPath();
    for(let i=0;i<=14;i++){ const a=i/14*Math.PI*2; const x=64+Math.cos(a)*r, y=64+Math.sin(a)*r;
      if(i) wc.lineTo(x,y); else wc.moveTo(x,y); }
    wc.stroke();
  }
  webTex.update(); webTex.hasAlpha = true;
  const chandWebM = mat('chandWebM'); chandWebM.diffuseTexture = webTex; chandWebM.opacityTexture = webTex;
  chandWebM.diffuseColor = new BABYLON.Color3(0.55,0.55,0.52);
  chandWebM.emissiveColor = new BABYLON.Color3(0.05,0.05,0.045);
  chandWebM.backFaceCulling = false;
  [[2.55,4.055,0.0],[1.70,4.145,1.1]].forEach(([d,y,ry],wi)=>{
    const web = BABYLON.MeshBuilder.CreateDisc('chWeb'+wi,{radius:d/2,tessellation:28},scene);
    web.rotation.x = Math.PI/2; web.rotation.y = ry;
    web.position.set(0,y,0); web.material = chandWebM; web.isPickable = false;
  });

  // wax drips, dead moths and wired bones
  const chandDripM = mat('chandDripM'); chandDripM.diffuseColor=new BABYLON.Color3(0.58,0.54,0.42);
  [[0,4.44,1.44],[2,4.44,1.44],[4,4.44,1.44],[9,3.92,1.04],[12,3.92,1.04]].forEach(([ai,ty,R],k)=>{
    const a = (ai<8 ? ai/8*Math.PI*2 : (ai-8)/8*Math.PI*2 + Math.PI/8);
    const h = 0.06 + (k%3)*0.035;
    const drip = BABYLON.MeshBuilder.CreateCylinder('chDrip'+k,{diameterTop:0.022,diameterBottom:0.006,height:h,tessellation:6},scene);
    drip.position.set(Math.cos(a)*R, ty-h/2, Math.sin(a)*R);
    drip.material = chandDripM; drip.isPickable=false;
  });
  const chandMothM = mat('chandMothM'); chandMothM.diffuseColor=new BABYLON.Color3(0.13,0.11,0.09);
  for(let i=0;i<9;i++){
    const a = (i*2.1)%(Math.PI*2), R = (i%2)? 1.45 : 1.05;
    const y = (i%2)? 4.465 : 3.945;
    const moth = chandSphere('chMoth'+i, 0.045, Math.cos(a)*R+0.03, y+0.02, Math.sin(a)*R, chandMothM, 6);
    moth.scaling.set(1.5,0.35,1.0); moth.rotation.y = a;
  }
  [[1,3.96,1.02],[5,3.96,1.02],[11,4.44,1.42]].forEach(([ai,ty,R],k)=>{
    const a = (ai<8 ? ai/8*Math.PI*2 : (ai-8)/8*Math.PI*2 + Math.PI/8);
    const bx = Math.cos(a)*R, bz = Math.sin(a)*R;
    chandSphere('chBoneK'+k, 0.05, bx, ty-0.03, bz, chandBoneM, 8);
    chandSphere('chBoneE'+k, 0.05, bx+0.07, ty-0.03, bz+0.04, chandBoneM, 8);
    const shaft = chandCyl('chBoneS'+k, 0.026, 0.11, bx+0.035, ty-0.03, bz+0.02, chandBoneM, 6);
    shaft.rotation.z = 1.1; shaft.rotation.y = a;
  });

  // the light itself
  chandLight = new BABYLON.PointLight('chandLight', new BABYLON.Vector3(0, 4.25, 0), scene);
  chandLight.diffuse = new BABYLON.Color3(0.85, 0.58, 0.26);
  chandLight.intensity = 1.00; chandLight.range = 14;
  // The hall now runs nine lights (four sconces, fire, candle, moon, chandelier,
  // hemi). Materials cap at 8 by default, which silently dropped one of them.
  scene.materials.forEach(m => { if (m.maxSimultaneousLights !== undefined) m.maxSimultaneousLights = 10; });
  
  // Large carpet in center of room
  loadModel('Carpet_1.glb', [0, 0.02, 0], 150, 0, null);
  
  // Two chairs flanking the fireplace
  loadModel('Chair_1.glb', [-2.5, 0, -D/2 + 2.5], 65, Math.PI/4, null);
  loadModel('Chair_2.glb', [2.5, 0, -D/2 + 2.5], 65, -Math.PI/4, null);
  
  // ── THE BOOKCASE (left wall) ────────────────────────────────────────────────
  // The stock Bookshelf.glb was one welded box with a painted-on shelf and no
  // books of its own. This is a real case: carcass, five shelves, eighty
  // volumes that lean and settle, and every so often one of them throws itself
  // off the shelf and goes past your head.
  const bshZ      = 1.00;                 // between the portrait and the living-room door
  const bshHalfW  = 0.86;                 // half the case width along the wall
  const bshBackX  = -8.985;               // back panel against the wall at x = -9
  const bshDepth  = 0.38;
  const bshFrontX = bshBackX + 0.015 + bshDepth;   // -8.59, the front of the case
  const bshMidX   = bshBackX + 0.015 + bshDepth/2;

  const bshRoot  = new BABYLON.TransformNode('e_bshRoot', scene);
  const bshWoodM = pbr('e_bshWoodM', TEX.darkwood_d, TEX.darkwood_n, 2, 3, new BABYLON.Color3(0.29,0.195,0.115));
  const bshTrimM = pbr('e_bshTrimM', TEX.darkwood_d, TEX.darkwood_n, 3, 3, new BABYLON.Color3(0.21,0.135,0.075));
  const bshDarkM = mat('e_bshDarkM'); bshDarkM.diffuseColor = new BABYLON.Color3(0.050,0.038,0.027);
  [bshWoodM, bshTrimM, bshDarkM].forEach(m => { m.maxSimultaneousLights = 10; });
  const bshBox = (n,w,h,d,x,y,z,m) => {
    const b = BABYLON.MeshBuilder.CreateBox(n,{width:w,height:h,depth:d},scene);
    b.position.set(x,y,z); b.material = m; b.isPickable = false; b.parent = bshRoot; return b;
  };

  // carcass: back, two sides, plinth, cornice and crown
  bshBox('e_bshBack',  0.03, 2.33, bshHalfW*2, bshBackX, 1.30, bshZ, bshDarkM);
  bshBox('e_bshSideL', bshDepth, 2.33, 0.045, bshMidX, 1.30, bshZ-bshHalfW, bshWoodM);
  bshBox('e_bshSideR', bshDepth, 2.33, 0.045, bshMidX, 1.30, bshZ+bshHalfW, bshWoodM);
  bshBox('e_bshPlinth', 0.42, 0.135, bshHalfW*2+0.10, bshMidX, 0.0675, bshZ, bshTrimM);
  bshBox('e_bshCornice',0.44, 0.055, bshHalfW*2+0.10, bshMidX, 2.4925, bshZ, bshTrimM);
  bshBox('e_bshCrown',  0.46, 0.035, bshHalfW*2+0.14, bshMidX, 2.5375, bshZ, bshTrimM);
  // a moulded strip down each side, so the case has an edge rather than a face
  bshBox('e_bshStileL', 0.02, 2.24, 0.05, bshFrontX-0.01, 1.31, bshZ-bshHalfW+0.03, bshTrimM);
  bshBox('e_bshStileR', 0.02, 2.24, 0.05, bshFrontX-0.01, 1.31, bshZ+bshHalfW-0.03, bshTrimM);

  // five shelves; the top compartment is shallower
  const bshShelfY = [0.185, 0.655, 1.125, 1.595, 2.065];
  bshShelfY.forEach((sy,i) => {
    bshBox('e_bshShelf'+i, 0.355, 0.04, bshHalfW*2-0.05, bshMidX+0.005, sy-0.02, bshZ, bshWoodM);
    // the shadowed lip under each board
    bshBox('e_bshLip'+i, 0.012, 0.028, bshHalfW*2-0.05, bshFrontX-0.005, sy-0.048, bshZ, bshDarkM);
  });
  bshBox('e_bshTopBoard', 0.355, 0.035, bshHalfW*2-0.05, bshMidX+0.005, 2.44, bshZ, bshWoodM);

  // ── the books ──────────────────────────────────────────────────────────────
  // One spine texture per colourway, painted rather than loaded: leather, gilt
  // rules at head and tail, a title panel that reads as lettering at any
  // distance, and enough wear that no two look stamped.
  function bshSpineTex(i, base){
    const t = new BABYLON.DynamicTexture('e_bshSpineTex'+i, {width:64, height:256}, scene, false);
    const c = t.getContext();
    c.fillStyle = base; c.fillRect(0,0,64,256);
    const g = c.createLinearGradient(0,0,64,0);
    g.addColorStop(0.00,'rgba(0,0,0,0.62)'); g.addColorStop(0.16,'rgba(0,0,0,0.05)');
    g.addColorStop(0.42,'rgba(255,246,226,0.11)'); g.addColorStop(0.70,'rgba(0,0,0,0.12)');
    g.addColorStop(1.00,'rgba(0,0,0,0.66)');
    c.fillStyle = g; c.fillRect(0,0,64,256);
    for(let k=0;k<44;k++){
      c.fillStyle = 'rgba(0,0,0,'+(0.03+Math.random()*0.08)+')';
      c.fillRect(Math.random()*64, Math.random()*256, 2+Math.random()*12, 1+Math.random()*3);
    }
    c.fillStyle = '#b08a45';
    [22,30,226,234].forEach(y => c.fillRect(7, y, 50, 2));
    c.fillStyle = 'rgba(176,138,69,0.82)'; c.fillRect(13, 70, 38, 48);
    c.fillStyle = 'rgba(36,23,9,0.92)';
    for(let k=0;k<3;k++) c.fillRect(17, 80+k*13, 22+Math.random()*12, 3);
    c.fillStyle = 'rgba(176,138,69,0.68)';
    c.beginPath(); c.arc(32,152,7,0,Math.PI*2); c.fill();
    c.fillStyle = 'rgba(18,12,5,0.6)';
    c.beginPath(); c.arc(32,152,3.2,0,Math.PI*2); c.fill();
    t.update();
    return t;
  }
  const bshPalette = ['#4a1d18','#1f3326','#1b2233','#3a2617','#5a4520','#17161a','#33202c','#2e3320'];
  const bshSpineM = bshPalette.map((col,i) => {
    const m = mat('e_bshSpineM'+i);
    m.diffuseTexture = bshSpineTex(i, col);
    m.emissiveColor = new BABYLON.Color3(0.055,0.048,0.042);
    m.specularColor = new BABYLON.Color3(0.10,0.09,0.07); m.specularPower = 24;
    m.maxSimultaneousLights = 10;
    return m;
  });

  const bshBooks = [];
  // Each book hangs off a pivot at its own base, so a lean tips it on its foot
  // instead of spinning it about its middle.
  function bshAddBook(shelfTop, z, th, h, dp, lean, proud, variant){
    const n = bshBooks.length;
    const pivot = new BABYLON.TransformNode('e_bshPiv'+n, scene);
    pivot.parent = bshRoot;
    pivot.position.set(bshFrontX - dp/2 - 0.008 + proud, shelfTop, z);
    pivot.rotation.x = lean;
    const b = BABYLON.MeshBuilder.CreateBox('e_bshBook'+n, {width:dp, height:h, depth:th}, scene);
    b.parent = pivot; b.position.y = h/2;
    b.material = bshSpineM[variant];
    b.isPickable = false;
    bshBooks.push({
      pivot, mesh:b, h, th, dp, out:false,
      homeX: pivot.position.x, slideT: 0, leanT: lean
    });
  }

  const bshMaxH = [0.395, 0.395, 0.395, 0.395, 0.285];
  bshShelfY.forEach((sy, si) => {
    let z = -bshHalfW + 0.075;
    let n = 0;
    while(z < bshHalfW - 0.10 && n < 17){
      if(Math.random() < 0.09){ z += 0.05 + Math.random()*0.09; continue; }   // a gap where a book is out
      const th  = 0.05 + Math.random()*0.05;
      const h   = Math.min(bshMaxH[si], 0.245 + Math.random()*0.145);
      const dp  = 0.15 + Math.random()*0.075;
      const lean= (Math.random() < 0.15) ? (Math.random()<0.5?-1:1)*(0.09+Math.random()*0.10) : 0;
      bshAddBook(sy, bshZ + z + th/2, th, h, dp, lean,
                 Math.random() < 0.18 ? 0.018 + Math.random()*0.012 : 0,
                 (Math.random()*bshSpineM.length)|0);
      z += th + (lean ? 0.022 : 0.005) + Math.random()*0.010;
      n++;
    }
  });

  // one open book left face-down on the third shelf, pages splayed
  (function bshOpenBook(){
    const sy = bshShelfY[2], oz = bshZ + 0.30;
    const pageM = mat('e_bshPageM');
    pageM.diffuseColor = new BABYLON.Color3(0.55,0.50,0.40);
    pageM.emissiveColor = new BABYLON.Color3(0.045,0.040,0.030);
    pageM.maxSimultaneousLights = 10;
    const coverM = bshSpineM[0];
    for(const s of [-1,1]){
      const pg = BABYLON.MeshBuilder.CreateBox('e_bshOpenPage'+(s<0?'L':'R'), {width:0.20, height:0.008, depth:0.135}, scene);
      pg.parent = bshRoot;
      pg.position.set(bshFrontX - 0.115, sy + 0.012, oz + s*0.066);
      pg.rotation.x = -s*0.13;
      pg.material = pageM; pg.isPickable = false;
      const cv = BABYLON.MeshBuilder.CreateBox('e_bshOpenCover'+(s<0?'L':'R'), {width:0.205, height:0.006, depth:0.140}, scene);
      cv.parent = bshRoot;
      cv.position.set(bshFrontX - 0.115, sy + 0.002, oz + s*0.068);
      cv.rotation.x = -s*0.13;
      cv.material = coverM; cv.isPickable = false;
    }
  })();

  // a candle stub and a jar of something on the shelves
  (function bshShelfThings(){
    const waxM = mat('e_bshWaxM'); waxM.diffuseColor = new BABYLON.Color3(0.60,0.55,0.42); waxM.maxSimultaneousLights = 10;
    const st = BABYLON.MeshBuilder.CreateCylinder('e_bshCandle', {diameter:0.035, height:0.10, tessellation:10}, scene);
    st.parent = bshRoot; st.position.set(bshFrontX - 0.09, bshShelfY[1] + 0.05, bshZ - 0.80);
    st.material = waxM; st.isPickable = false;
    const wick = BABYLON.MeshBuilder.CreateCylinder('e_bshWick', {diameter:0.006, height:0.016, tessellation:4}, scene);
    wick.parent = bshRoot; wick.position.set(bshFrontX - 0.09, bshShelfY[1] + 0.108, bshZ - 0.80);
    wick.material = bshDarkM; wick.isPickable = false;
    const jarM = mat('e_bshJarM');
    jarM.diffuseColor = new BABYLON.Color3(0.16,0.22,0.17);
    jarM.emissiveColor = new BABYLON.Color3(0.055,0.085,0.055);
    jarM.alpha = 0.72; jarM.maxSimultaneousLights = 10;
    const jar = BABYLON.MeshBuilder.CreateCylinder('e_bshJar', {diameter:0.10, height:0.14, tessellation:12}, scene);
    jar.parent = bshRoot; jar.position.set(bshFrontX - 0.10, bshShelfY[3] + 0.07, bshZ + 0.74);
    jar.material = jarM; jar.isPickable = false;
  })();

  // cobweb in the top corner, and the click target for the whole case
  makeWeb('e_bshWeb', bshFrontX - 0.02, 2.42, bshZ - bshHalfW + 0.05, Math.PI/2, 0.26);
  const bshPick = BABYLON.MeshBuilder.CreatePlane('e_bshPick', {width: bshHalfW*2-0.06, height: 2.30}, scene);
  bshPick.rotation.y = Math.PI/2;
  bshPick.position.set(bshFrontX + 0.01, 1.30, bshZ);
  bshPick.visibility = 0; bshPick.isPickable = true;
  interactables.set('e_bshPick', 'bookshelf');
  ['e_bshSideL','e_bshSideR','e_bshPlinth','e_bshCornice','e_bshCrown','e_bshBack'].forEach(n => interactables.set(n, 'bookshelf'));

  // ── AND THEN ONE OF THEM COMES AT YOU ──────────────────────────────────────
  // Three flyers, so at most three books are ever in the air. Each one is a
  // unit box scaled to the book it stands in for, launched on a ballistic arc
  // aimed just past your head, tumbled, dropped, then later slid back onto the
  // shelf by itself while you watch.
  const bshFlyers = [];
  for(let i=0;i<3;i++){
    const f = BABYLON.MeshBuilder.CreateBox('e_bshFlyer'+i, {size:1}, scene);
    f.isPickable = false; f.setEnabled(false);
    bshFlyers.push({mesh:f, phase:'idle', src:null,
      vel:new BABYLON.Vector3(), ang:new BABYLON.Vector3(),
      restFrom:null, t:0, wait:0});
  }
  const bshG = 9.81 * 1.55;

  function bshLaunch(){
    const free = bshFlyers.find(f => f.phase === 'idle');
    if(!free) return false;
    const cands = bshBooks.filter(b => !b.out);
    if(!cands.length) return false;
    const src = cands[(Math.random()*cands.length)|0];
    src.out = true; src.mesh.setEnabled(false);
    const p0 = new BABYLON.Vector3(src.pivot.position.x, src.pivot.position.y + src.h/2, src.pivot.position.z);

    free.mesh.material = src.mesh.material;
    free.mesh.scaling.set(src.dp, src.h, src.th);
    free.mesh.position.copyFrom(p0);
    free.mesh.rotation.set(0,0,0);
    free.mesh.setEnabled(true);

    // aim: past the player's ear, not at their face
    const cam  = camera.position;
    const to   = cam.subtract(p0);
    const flat = new BABYLON.Vector3(to.x, 0, to.z);
    const dist = Math.max(0.8, flat.length());
    flat.normalize();
    const side = BABYLON.Vector3.Cross(flat, BABYLON.Vector3.Up()).normalize();
    const off  = (Math.random() < 0.5 ? -1 : 1) * (0.32 + Math.random()*0.55);
    const aim  = cam.add(side.scale(off)).add(flat.scale(0.85))
                    .add(new BABYLON.Vector3(0, -0.12 + Math.random()*0.36, 0));
    const T    = Math.min(1.15, Math.max(0.42, dist/6.2));
    free.vel = aim.subtract(p0).scale(1/T).add(new BABYLON.Vector3(0, 0.5*bshG*T, 0));
    free.ang = new BABYLON.Vector3((Math.random()*2-1)*7.5, (Math.random()*2-1)*7.5, (Math.random()*2-1)*7.5);
    free.phase = 'fly'; free.t = 0; free.src = src;

    if(window.SFX && SFX.flutter) SFX.flutter();
    bshKnock(src);
    return true;
  }

  // the books either side of the one that left get knocked over
  function bshKnock(src){
    bshBooks.forEach(b => {
      if(b === src || b.out) return;
      if(Math.abs(b.pivot.position.y - src.pivot.position.y) > 0.02) return;
      if(Math.abs(b.pivot.position.z - src.pivot.position.z) > 0.17) return;
      b.leanT = (Math.random() < 0.5 ? -1 : 1) * (0.16 + Math.random()*0.34);
    });
  }

  let bshNext = 4600;   // ms until the first one goes; soon enough to be noticed
  window.__bshScare = { launch: bshLaunch, books: bshBooks, flyers: bshFlyers };

  elAnim(bshRoot, (dt) => {
    // the case keeps living even when nothing is flying
    bshBooks.forEach(b => {
      if(Math.abs(b.pivot.rotation.x - b.leanT) > 0.002){
        b.pivot.rotation.x += (b.leanT - b.pivot.rotation.x) * Math.min(1, dt*6.5);
      }
      const wantX = b.homeX + b.slideT;
      if(Math.abs(b.pivot.position.x - wantX) > 0.0005){
        b.pivot.position.x += (wantX - b.pivot.position.x) * Math.min(1, dt*5.5);
      }
    });
    if(Math.random() < dt*0.4){
      const b = bshBooks[(Math.random()*bshBooks.length)|0];
      if(b && !b.out){
        b.slideT = 0.012 + Math.random()*0.022;
        setTimeout(() => { if(!b.pivot.isDisposed()) b.slideT = 0; }, 450 + Math.random()*1100);
      }
    }

    // scheduler
    bshNext -= dt*1000;
    if(bshNext <= 0){
      const busy = bshFlyers.filter(f => f.phase !== 'idle').length;
      const near = camera.position &&
        BABYLON.Vector3.Distance(camera.position, new BABYLON.Vector3(bshFrontX, 1.4, bshZ)) < 11;
      if(!state.activeModal && busy < 3 && near && bshLaunch()){
        bshNext = 8500 + Math.random()*9500;
      } else {
        bshNext = 2600;
      }
    }

    // flight
    for(const f of bshFlyers){
      if(f.phase === 'fly'){
        f.vel.y -= bshG * dt;
        f.mesh.position.addInPlace(f.vel.scale(dt));
        f.mesh.rotation.x += f.ang.x * dt;
        f.mesh.rotation.y += f.ang.y * dt;
        f.mesh.rotation.z += f.ang.z * dt;
        // keep it inside the hall rather than through a wall
        const p = f.mesh.position;
        if(p.x >  8.45){ p.x =  8.45; f.vel.x = -Math.abs(f.vel.x)*0.3; }
        if(p.x < -8.45){ p.x = -8.45; f.vel.x =  Math.abs(f.vel.x)*0.3; }
        if(p.z >  5.45){ p.z =  5.45; f.vel.z = -Math.abs(f.vel.z)*0.3; }
        if(p.z < -5.45){ p.z = -5.45; f.vel.z =  Math.abs(f.vel.z)*0.3; }
        if(p.y <= 0.13 && f.vel.y < 0){
          // down, and lying flat on its side
          const th = f.src ? f.src.th : 0.06;
          p.y = th/2 + 0.006;
          f.mesh.rotation.set((Math.random()<0.5?1:-1)*Math.PI/2, (Math.random()*2-1)*1.1, 0);
          f.phase = 'rest'; f.t = 0; f.wait = 11 + Math.random()*11;
          if(window.SFX && SFX.thud) SFX.thud(0.5);
        }
      } else if(f.phase === 'rest'){
        f.t += dt;
        if(f.t > f.wait){
          f.phase = 'return'; f.t = 0;
          f.restFrom = {p: f.mesh.position.clone(), r: f.mesh.rotation.clone()};
          if(window.SFX && SFX.creak) SFX.creak(0.45);
        }
      } else if(f.phase === 'return'){
        f.t += dt;
        const k = Math.min(1, f.t/1.35);
        const e = k < 0.5 ? 2*k*k : 1 - Math.pow(-2*k + 2, 2)/2;
        const src = f.src;
        if(!src || src.pivot.isDisposed()){ f.phase = 'idle'; f.mesh.setEnabled(false); continue; }
        const home = new BABYLON.Vector3(src.pivot.position.x, src.pivot.position.y + src.h/2, src.pivot.position.z);
        f.mesh.position.copyFrom(BABYLON.Vector3.Lerp(f.restFrom.p, home, e));
        f.mesh.position.y += Math.sin(k*Math.PI) * 0.55;
        f.mesh.rotation.set(f.restFrom.r.x*(1-e), f.restFrom.r.y*(1-e), f.restFrom.r.z*(1-e));
        if(k >= 1){
          f.mesh.setEnabled(false);
          f.phase = 'idle';
          src.out = false;
          src.pivot.rotation.x = src.leanT;
          src.mesh.setEnabled(true);
        }
      }
    }
  });
  
  // Cauldron near the fireplace (witch's house!)
  loadModel('Cauldron.glb', [3.5, 0, -D/2 + 1.5], 250, 0, 'cauldron');
  
  // Round table near the front
  loadModel('Table_RoundSmall.glb', [0, 0, 3], 50, 0, 'tea');
  
  // Bone decoration in corner
  loadModel('Bone.glb', [-W/2 + 1.5, 0, D/2 - 1.5], 30, 0, 'bones');
  
  // Scythe on the wall (classic witch prop)
  loadModel('Scythe.glb', [W/2 - 0.5, 1.8, -1], 35, -Math.PI/2, null, 'wall');
  
  // ── THE CHEST IN THE CORNER (built here so the lid can actually lift) ───────
  // The stock Chest_Closed.glb is one welded mesh, so its lid cannot hinge. This
  // is the same chest built in parts: hollow body, iron straps, a lid on a real
  // hinge, and the things she keeps inside it.
  const chX = -W/2 + 1.0, chZ = -D/2 + 0.65;
  const chW = 1.20, chD = 0.66, chWall = 0.05, chFloorY = 0.075, chH = 0.64;
  const chTop = chFloorY + chH;
  const chRoot = new BABYLON.TransformNode('e_chestRoot', scene);
  chRoot.position.set(chX, 0, chZ);

  const chWoodM = pbr('e_chestWoodM', TEX.darkwood_d, TEX.darkwood_n, 2.4, 1.4, new BABYLON.Color3(0.34,0.23,0.13));
  const chWoodInM = pbr('e_chestWoodInM', TEX.darkwood_d, TEX.darkwood_n, 3.0, 2.0, new BABYLON.Color3(0.19,0.13,0.08));
  const chIronM = mat('e_chestIronM');
  chIronM.diffuseColor = new BABYLON.Color3(0.105,0.098,0.092);
  chIronM.specularColor = new BABYLON.Color3(0.22,0.20,0.17); chIronM.specularPower = 40;
  function chPart(n,w,h,d,x,y,z,m,pick){
    const b = BABYLON.MeshBuilder.CreateBox(n,{width:w,height:h,depth:d},scene);
    b.position.set(x,y,z); b.parent = chRoot; b.material = m; b.isPickable = !!pick; return b;
  }
  // plinth, floor, four walls
  chPart('e_chestPlinth', chW+0.10, 0.06, chD+0.10, 0, 0.03, 0, chWoodM);
  chPart('e_chestFloor', chW, chWall, chD, 0, chFloorY, 0, chWoodInM);
  chPart('e_chestFront', chW, chH, chWall, 0, chFloorY+chH/2,  chD/2-chWall/2, chWoodM, true);
  chPart('e_chestBack',  chW, chH, chWall, 0, chFloorY+chH/2, -chD/2+chWall/2, chWoodM, true);
  chPart('e_chestSideL', chWall, chH, chD-2*chWall, -chW/2+chWall/2, chFloorY+chH/2, 0, chWoodM, true);
  chPart('e_chestSideR', chWall, chH, chD-2*chWall,  chW/2-chWall/2, chFloorY+chH/2, 0, chWoodM, true);
  // iron: front straps, side straps, corner plates, hasp and lock ring
  for(const sx of [-0.38,0.38]){
    chPart('e_chestStrapF'+(sx<0?'L':'R'), 0.085, chH+0.005, 0.014, sx, chFloorY+chH/2, chD/2+0.002, chIronM);
    chPart('e_chestStrapB'+(sx<0?'L':'R'), 0.085, chH+0.005, 0.014, sx, chFloorY+chH/2, -chD/2-0.002, chIronM);
    for(const sgn of [-1,1]){
      chPart('e_chestStrapS'+sx+sgn, 0.014, chH+0.005, 0.085, sgn*(chW/2+0.002), chFloorY+chH/2, sx, chIronM);
    }
  }
  for(const cx of [-1,1])for(const cz of [-1,1]){
    chPart('e_chestCorner'+cx+cz, 0.07, 0.16, 0.012, cx*(chW/2-0.035), 0.16, cz*(chD/2+0.002), chIronM);
    chPart('e_chestCornerS'+cx+cz, 0.012, 0.16, 0.07, cx*(chW/2+0.002), 0.16, cz*(chD/2-0.035), chIronM);
  }
  chPart('e_chestHasp', 0.17, 0.21, 0.028, 0, chTop-0.14, chD/2+0.012, chIronM);
  const chRing = BABYLON.MeshBuilder.CreateTorus('e_chestRing',{diameter:0.085,thickness:0.014,tessellation:12},scene);
  chRing.position.set(0, chTop-0.235, chD/2+0.030); chRing.rotation.x = Math.PI/2; chRing.parent = chRoot; chRing.material = chIronM; chRing.isPickable = false;

  // the lid, on a hinge along the back edge
  const chHinge = new BABYLON.TransformNode('e_chestHinge', scene);
  chHinge.position.set(0, chTop, -chD/2); chHinge.parent = chRoot;
  function lidPart(n,w,h,d,x,y,z,m,pick){
    const b = BABYLON.MeshBuilder.CreateBox(n,{width:w,height:h,depth:d},scene);
    b.position.set(x,y,z); b.parent = chHinge; b.material = m; b.isPickable = !!pick; return b;
  }
  lidPart('e_chestLid', chW+0.06, 0.085, chD+0.04, 0, 0.042, chD/2+0.02, chWoodM, true);
  lidPart('e_chestLidPanel', chW-0.20, 0.032, chD-0.14, 0, 0.098, chD/2+0.02, chWoodM);
  for(const sx of [-0.38,0.38]) lidPart('e_chestLidStrap'+(sx<0?'L':'R'), 0.085, 0.104, chD+0.05, sx, 0.042, chD/2+0.02, chIronM);
  lidPart('e_chestLidClasp', 0.17, 0.19, 0.028, 0, -0.055, chD+0.005, chIronM);
  for(const hx of [-0.44,0.44]){
    const hg = BABYLON.MeshBuilder.CreateCylinder('e_chestHingeB'+(hx<0?'L':'R'),{diameter:0.055,height:0.16,tessellation:10},scene);
    hg.position.set(hx, 0, 0.005); hg.rotation.z = Math.PI/2; hg.parent = chHinge; hg.material = chIronM; hg.isPickable = false;
  }

  // ── what is in it ──────────────────────────────────────────────────────────
  // Packed to the top: at standing height a low chest hides its own floor behind
  // the front wall, so the things inside sit at 0.30 rather than down at 0.10.
  const chShelfY = 0.30;
  const chLinenTex = new BABYLON.DynamicTexture('e_chestLinenTex',{width:128,height:128},scene,false);
  const chLc = chLinenTex.getContext();
  chLc.fillStyle = '#8a7f66'; chLc.fillRect(0,0,128,128);
  chLc.fillStyle = 'rgba(74,64,44,0.30)'; for(let k=0;k<70;k++){ chLc.beginPath(); chLc.arc((k*53)%128,(k*97)%128,2+((k*31)%9),0,6.3); chLc.fill(); }
  chLc.fillStyle = 'rgba(58,32,20,0.55)'; for(let k=0;k<14;k++){ chLc.beginPath(); chLc.arc((k*71)%128,(k*43)%128,5+((k*17)%11),0,6.3); chLc.fill(); }
  chLc.strokeStyle = 'rgba(46,38,26,0.45)'; chLc.lineWidth = 1;
  for(let k=0;k<128;k+=7){ chLc.beginPath(); chLc.moveTo(0,k); chLc.lineTo(128,k+2); chLc.stroke(); }
  chLinenTex.update();
  const chLinenM = mat('e_chestLinenM'); chLinenM.diffuseTexture = chLinenTex; chLinenM.specularColor = new BABYLON.Color3(0.02,0.02,0.02); chLinenM.emissiveColor = new BABYLON.Color3(0.016,0.014,0.011);
  chPart('e_chestPacking', chW-0.09, chShelfY-chFloorY, chD-0.09, 0, chFloorY+(chShelfY-chFloorY)/2, 0, chWoodInM);
  chPart('e_chestLining', chW-0.11, 0.016, chD-0.11, 0, chShelfY+0.008, 0, chLinenM);

  const chToothM = mat('e_chestToothM'); chToothM.diffuseColor = new BABYLON.Color3(0.74,0.70,0.58); chToothM.specularColor = new BABYLON.Color3(0.30,0.28,0.22); chToothM.specularPower = 30;
  chToothM.emissiveColor = new BABYLON.Color3(0.052,0.047,0.036);   // so they read in a corner with no lamp
  const chBoneM  = mat('e_chestBoneM');  chBoneM.diffuseColor  = new BABYLON.Color3(0.60,0.55,0.42); chBoneM.emissiveColor = new BABYLON.Color3(0.036,0.031,0.023);
  const chThreadM= mat('e_chestThreadM');chThreadM.diffuseColor= new BABYLON.Color3(0.05,0.045,0.04);
  const chNailM  = mat('e_chestNailM');  chNailM.diffuseColor  = new BABYLON.Color3(0.62,0.55,0.36); chNailM.emissiveColor = new BABYLON.Color3(0.040,0.035,0.022);
  const chWaxM   = mat('e_chestWaxM');   chWaxM.diffuseColor   = new BABYLON.Color3(0.72,0.66,0.50); chWaxM.emissiveColor = new BABYLON.Color3(0.045,0.040,0.029);
  const chHairM  = mat('e_chestHairM');  chHairM.diffuseColor  = new BABYLON.Color3(0.055,0.042,0.035); chHairM.specularColor = new BABYLON.Color3(0.10,0.09,0.08);
  const chSkinM  = mat('e_chestSkinM');  chSkinM.diffuseColor  = new BABYLON.Color3(0.29,0.19,0.13); chSkinM.emissiveColor = new BABYLON.Color3(0.020,0.013,0.009);
  const chGlassM = mat('e_chestGlassM'); chGlassM.diffuseColor = new BABYLON.Color3(0.30,0.38,0.30); chGlassM.alpha = 0.42; chGlassM.specularColor = new BABYLON.Color3(0.5,0.5,0.5); chGlassM.emissiveColor = new BABYLON.Color3(0.016,0.021,0.016);
  const chSocketM= mat('e_chestSocketM');chSocketM.diffuseColor = new BABYLON.Color3(0.04,0.035,0.03);

  // a thread of milk teeth, one from every child she pulled through a fever
  const chToothThread = BABYLON.MeshBuilder.CreateCylinder('e_chestToothThread',{diameter:0.006,height:0.50,tessellation:4},scene);
  chToothThread.position.set(-0.24, chShelfY+0.035, -0.13); chToothThread.rotation.z = Math.PI/2; chToothThread.parent = chRoot; chToothThread.material = chThreadM; chToothThread.isPickable = false;
  for(let i=0;i<13;i++){
    const t = BABYLON.MeshBuilder.CreateBox('e_chestTooth'+i,{width:0.030,height:0.034,depth:0.024},scene);
    t.position.set(-0.47+i*0.0375, chShelfY+0.030+((i%3===1)?0.012:0), -0.13+Math.sin(i*0.8)*0.022);
    t.rotation.z = (i%2?0.18:-0.14); t.rotation.y = i*0.3;
    t.parent = chRoot; t.material = chToothM; t.isPickable = false;
  }
  // a crow's skull, beak still open
  const chSkull = BABYLON.MeshBuilder.CreateSphere('e_chestSkull',{diameter:0.105,segments:10},scene);
  chSkull.position.set(-0.30, chShelfY+0.055, 0.15); chSkull.scaling.set(1,0.9,1.15); chSkull.parent = chRoot; chSkull.material = chBoneM; chSkull.isPickable = false;
  const chBeak = BABYLON.MeshBuilder.CreateCylinder('e_chestBeak',{diameterTop:0,diameterBottom:0.048,height:0.10,tessellation:8},scene);
  chBeak.position.set(-0.30, chShelfY+0.048, 0.225); chBeak.rotation.x = Math.PI/2; chBeak.parent = chRoot; chBeak.material = chBoneM; chBeak.isPickable = false;
  for(const ex of [-0.026,0.026]){
    const e = BABYLON.MeshBuilder.CreateSphere('e_chestEye'+ex,{diameter:0.030,segments:6},scene);
    e.position.set(-0.30+ex, chShelfY+0.070, 0.178); e.parent = chRoot; e.material = chSocketM; e.isPickable = false;
  }
  // a wax woman with three pins still standing in her
  const chPoppet = BABYLON.MeshBuilder.CreateCylinder('e_chestPoppet',{diameterTop:0.048,diameterBottom:0.062,height:0.17,tessellation:10},scene);
  chPoppet.position.set(0.16, chShelfY+0.045, -0.15); chPoppet.rotation.x = Math.PI/2; chPoppet.parent = chRoot; chPoppet.material = chWaxM; chPoppet.isPickable = false;
  const chPopHead = BABYLON.MeshBuilder.CreateSphere('e_chestPoppetHead',{diameter:0.066,segments:10},scene);
  chPopHead.position.set(0.16, chShelfY+0.045, -0.245); chPopHead.parent = chRoot; chPopHead.material = chWaxM; chPopHead.isPickable = false;
  const chMelt = BABYLON.MeshBuilder.CreateSphere('e_chestPoppetMelt',{diameter:0.14,segments:10},scene);
  chMelt.position.set(0.16, chShelfY+0.020, -0.12); chMelt.scaling.set(1,0.28,1.2); chMelt.parent = chRoot; chMelt.material = chWaxM; chMelt.isPickable = false;
  for(const a of [-0.35,0.10,0.62]){
    const chPin = BABYLON.MeshBuilder.CreateCylinder('e_chestPin'+a,{diameter:0.006,height:0.10,tessellation:5},scene);
    chPin.position.set(0.16+Math.sin(a)*0.02, chShelfY+0.045+Math.cos(a)*0.055, -0.15+Math.sin(a)*0.03);
    chPin.rotation.z = a; chPin.parent = chRoot; chPin.material = chIronM; chPin.isPickable = false;
    const chPinHead = BABYLON.MeshBuilder.CreateSphere('e_chestPinHead'+a,{diameter:0.014,segments:6},scene);
    chPinHead.position.set(0.16+Math.sin(a)*0.02+Math.sin(a)*0.05, chShelfY+0.045+Math.cos(a)*0.055+Math.cos(a)*0.05, -0.15+Math.sin(a)*0.03);
    chPinHead.parent = chRoot; chPinHead.material = chIronM; chPinHead.isPickable = false;
  }
  // a jar of clipped fingernails, never opened
  const chJar = BABYLON.MeshBuilder.CreateCylinder('e_chestNailJar',{diameter:0.105,height:0.155,tessellation:12},scene);
  chJar.position.set(0.42, chShelfY+0.078, -0.10); chJar.parent = chRoot; chJar.material = chGlassM; chJar.isPickable = false;
  const chJarFill = BABYLON.MeshBuilder.CreateCylinder('e_chestNailFill',{diameter:0.090,height:0.095,tessellation:12},scene);
  chJarFill.position.set(0.42, chShelfY+0.052, -0.10); chJarFill.parent = chRoot; chJarFill.material = chNailM; chJarFill.isPickable = false;
  const chJarLid = BABYLON.MeshBuilder.CreateCylinder('e_chestNailLid',{diameter:0.112,height:0.020,tessellation:12},scene);
  chJarLid.position.set(0.42, chShelfY+0.163, -0.10); chJarLid.parent = chRoot; chJarLid.material = chIronM; chJarLid.isPickable = false;
  // a plait of hair, coiled like rope
  for(let i=0;i<3;i++){
    const chCoil = BABYLON.MeshBuilder.CreateTorus('e_chestHair'+i,{diameter:0.145-i*0.028,thickness:0.013,tessellation:14},scene);
    chCoil.position.set(0.42, chShelfY+0.026+i*0.020, 0.16); chCoil.rotation.x = Math.PI/2; chCoil.rotation.z = i*0.5;
    chCoil.parent = chRoot; chCoil.material = chHairM; chCoil.isPickable = false;
  }
  // a hand, dried to leather, fingers curled round nothing
  const chPalm = BABYLON.MeshBuilder.CreateBox('e_chestHand',{width:0.095,height:0.036,depth:0.085},scene);
  chPalm.position.set(-0.02, chShelfY+0.024, 0.02); chPalm.parent = chRoot; chPalm.material = chSkinM; chPalm.isPickable = false;
  const chWrist = BABYLON.MeshBuilder.CreateCylinder('e_chestWrist',{diameter:0.048,height:0.055,tessellation:8},scene);
  chWrist.position.set(-0.02, chShelfY+0.024, -0.045); chWrist.rotation.x = Math.PI/2; chWrist.parent = chRoot; chWrist.material = chSkinM; chWrist.isPickable = false;
  for(let f=0;f<4;f++){
    const fx = -0.02-0.033+f*0.022;
    const chSeg1 = BABYLON.MeshBuilder.CreateCylinder('e_chestFinger'+f+'a',{diameter:0.017,height:0.055,tessellation:6},scene);
    chSeg1.position.set(fx, chShelfY+0.028, 0.082); chSeg1.rotation.x = 0.5; chSeg1.parent = chRoot; chSeg1.material = chSkinM; chSeg1.isPickable = false;
    const chSeg2 = BABYLON.MeshBuilder.CreateCylinder('e_chestFinger'+f+'b',{diameter:0.015,height:0.042,tessellation:6},scene);
    chSeg2.position.set(fx, chShelfY+0.046, 0.116); chSeg2.rotation.x = 1.5; chSeg2.parent = chRoot; chSeg2.material = chSkinM; chSeg2.isPickable = false;
  }
  const chThumb = BABYLON.MeshBuilder.CreateCylinder('e_chestThumb',{diameter:0.019,height:0.058,tessellation:6},scene);
  chThumb.position.set(-0.078, chShelfY+0.030, 0.038); chThumb.rotation.set(0.3,0,-1.0); chThumb.parent = chRoot; chThumb.material = chSkinM; chThumb.isPickable = false;

  // an unpainted pick face across the opening, so clicking inside reads the chest
  // Sits at the rim, not down on the floor: from standing height a ray aimed into
  // the chest has to clear the front wall, and a floor-level face never gets hit.
  // It only picks while the lid is up, so a closed chest still reads as the lid.
  const chInside = BABYLON.MeshBuilder.CreateBox('e_chestInside',{width:chW-0.10,height:0.02,depth:chD-0.10},scene);
  chInside.position.set(0, chTop-0.015, 0); chInside.visibility = 0; chInside.isPickable = false;
  chInside.parent = chRoot; chInside.material = chLinenM;

  interactables.set('e_chestFront','e_chestLid');
  interactables.set('e_chestBack','e_chestLid');
  interactables.set('e_chestSideL','e_chestLid');
  interactables.set('e_chestSideR','e_chestLid');
  interactables.set('e_chestLid','e_chestLid');
  interactables.set('e_chestInside','entranceChest');
  LIDS['e_chestLid'] = {hinge:chHinge, open:false, angle:1.75, face:chInside};

  // Lived-in details at the edges of the room; keep the center and door sightlines open.
  loadModel('Houseplant_3.glb', [-7.1, 0, -1.1], 300, 0, null);
  loadModel('Barrel.glb', [7.1, 0, 0.5], 350, 0, null);
  // Two small cups complete the already-interactive tea table.
  loadModel('Chalice.glb', [-0.26, 0.59, 3], 25, 0, 'tea');
  loadModel('Chalice.glb', [0.26, 0.59, 3], 25, 0, 'tea');

  // A well-worn firewood crate and a grimoire beside the two teacups.
  loadModel('Crate.glb', [-4.2, 0, -4.2], 350, -0.25, null);
  loadModel('Book3_Open.glb', [0, 0.585, 2.75], 45, 0, 'grimoire');

  // Real doors, hinged and latched
  buildDoor('door_living',   -W/2, 3,  Math.PI/2, 1.34, 2.38);
  // the library is a floor down — the stairs carry the name

  buildDoor('door_kitchen',  W/2-2.5, -D/2, 0, 1.14, 2.38);

  // ── light budget ───────────────────────────────────────────────────────────
  // The material cap is 8 lights per surface. The four window glows and the two
  // stairwell glows push this room to 14, which blacks it out, and even nine
  // drops the ambient and blacks it out again. So all six go, and the basement
  // stairwell is lit by emissive instead (see below): it sits below floor level
  // with nothing else reaching it, which is why it read as a black hole.
  scene.lights.slice().forEach(l => {
    if (/^(win_.*_L|door_.*_L)$/.test(l.name)) l.dispose();
  });

  // ── the letter they sent back ────────────────────────────────────────────────
  const vlPaperM = mat('e_vlPaperM'); vlPaperM.diffuseColor = new BABYLON.Color3(0.52,0.47,0.38);
  const vlSealM  = mat('e_vlSealM');  vlSealM.diffuseColor  = new BABYLON.Color3(0.30,0.07,0.07);
  const vl = BABYLON.MeshBuilder.CreateBox('e_returnedLetter', {width:0.22, height:0.012, depth:0.11}, scene);
  vl.position.set(-2.50, 0.872, 5.75); vl.rotation.y = 0.22; vl.material = vlPaperM;
  const vlSeal = BABYLON.MeshBuilder.CreateCylinder('e_returnedSeal', {diameter:0.035, height:0.007, tessellation:10}, scene);
  vlSeal.position.set(-2.44, 0.878, 5.76); vlSeal.material = vlSealM;
  interactables.set('e_returnedLetter','village_letter');
  interactables.set('e_returnedSeal','village_letter');

  // the switch by the front door
  makeRoomSwitch('entrance', 1.05, 1.38, D/2 - 0.06, Math.PI);

  // ── a tall gilt mirror, cracked corner to corner ─────────────────────────
  makeBigMirror('e_hallMirror', W/2 - 0.06, 2.02, -2.00, -Math.PI/2,
    {w:1.15, h:1.90, cracked:true, gilt:true, seed:5, key:'hall_mirror'});
}
