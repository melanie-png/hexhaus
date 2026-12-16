function buildLanding(){
  // ── THE LANDING ────────────────────────────────────────────────────────────
  // The upper floor's hub. Stairs down to the entrance hall through a hole in
  // the floor at the back, stairs up to the attic at the front, the library
  // through the left wall and her bedroom through the right, with the bathroom
  // beyond that, reached through the bedroom.
  const W = 13, D = 9, H = 3.2;
  // The stairwell sits at the back-left, directly above the entrance hall's
  // flight, so coming up those stairs lands you here rather than in mid-floor.
  const HOLE_CX = -3.8;        // centre of the opening, matching the entrance hall
  const HOLE_X  = 0.95;        // half width of the stairwell opening
  const HOLE_Z0 = -4.5, HOLE_Z1 = -2.5;   // hard against the back wall

  const wallM  = pbr('l_wallM',  TEX.plaster_d, TEX.plaster_n, 3, 2, new BABYLON.Color3(0.30, 0.31, 0.27));
  const floorM = pbr('l_floorM', TEX.wood_d,    TEX.wood_n,    5, 4, new BABYLON.Color3(0.42, 0.31, 0.21));
  const ceilM  = pbr('l_ceilM',  TEX.beam_d,    TEX.beam_n,    4, 3, new BABYLON.Color3(0.22, 0.17, 0.11));
  const woodM  = pbr('l_woodM',  TEX.darkwood_d, TEX.darkwood_n, 3, 2, new BABYLON.Color3(0.34, 0.24, 0.15));

  scene.fogColor = new BABYLON.Color3(0.07, 0.06, 0.05);
  scene.fogDensity = 0.016;
  scene.clearColor = new BABYLON.Color4(0.03, 0.026, 0.022, 1);

  // floor, cut around the stairwell
  const holeL = HOLE_CX - HOLE_X, holeR = HOLE_CX + HOLE_X;
  floorPiece('l_floorMain', W, D/2 - HOLE_Z1, 0, (HOLE_Z1 + D/2)/2, floorM, 5/16, 4/12);
  floorPiece('l_floorL', holeL - (-W/2), (HOLE_Z1 - HOLE_Z0), (-W/2 + holeL)/2, (HOLE_Z0 + HOLE_Z1)/2, floorM, 5/16, 4/12);
  floorPiece('l_floorR', (W/2) - holeR,   (HOLE_Z1 - HOLE_Z0), (holeR + W/2)/2,  (HOLE_Z0 + HOLE_Z1)/2, floorM, 5/16, 4/12);

  const ceil = BABYLON.MeshBuilder.CreatePlane('l_ceil', {width:W, height:D}, scene);
  ceil.position.y = H; ceil.rotation.x = Math.PI/2;
  ceilM.backFaceCulling = false; ceil.material = ceilM;

  // ceiling beams, so the top of the room is not a flat plane
  for (let i = 0; i < 4; i++) {
    const b = BABYLON.MeshBuilder.CreateBox('l_beam'+i, {width:0.26, height:0.24, depth:D}, scene);
    b.material = woodM; b.position.set(-W/2 + 1.6 + i*3.2, H - 0.12, 0);
  }

  // walls: front and back solid, left and right carry the doors
  function wall(name, w, h, pos, rotY) {
    const m = BABYLON.MeshBuilder.CreatePlane(name, {width:w, height:h}, scene);
    m.position.copyFrom(pos); m.rotation.y = rotY;
    const wm = wallM.clone(name+'_m'); wm.backFaceCulling = false; m.material = wm;
  }
  // The attic flight climbs to the front wall, so that wall carries a real
  // opening rather than a solid plane the stairs run into.
  doorwayWall('l_wFront', W, H, 0, D/2, Math.PI, wallM, [{dx: 0, dz: D/2, dw: 2.1, dh: H}]);
  wall('l_wBack',  W, H, new BABYLON.Vector3(0, H/2, -D/2), 0);
  doorwayWall('l_wL', D, H, -W/2, 0,  Math.PI/2, wallM, [{dx:-W/2, dz:0, dw:1.4, dh:2.4}]);
  doorwayWall('l_wR', D, H,  W/2, 0, -Math.PI/2, wallM, [{dx: W/2, dz:0, dw:1.2, dh:2.3}]);

  // the way down, through the floor opening at the back
  makeStairs('door_entrance', HOLE_CX, HOLE_Z0, 0, {mode:'downIn', steps:6, rise:0.19, run:0.30, width:1.8, rails:false});

  // The stairwell is an open void: the treads drop below floor level, so a tap
  // on the dark gap hit nothing at all. This invisible surface spans the whole
  // opening, so anywhere in the open space takes you down.
  const mouth = BABYLON.MeshBuilder.CreateBox('l_stairMouth', {width: 2.1, height: 0.02, depth: 2.2}, scene);
  mouth.position.set(HOLE_CX, 0.012, (HOLE_Z0 + HOLE_Z1)/2);
  mouth.visibility = 0;          // invisible, but still isVisible for picking
  mouth.isPickable = true;
  interactables.set('l_stairMouth', 'door_entrance');
  // the way up, into the attic at the front
  makeStairs('door_attic', 0, D/2 - 0.35, Math.PI, {mode:'up', steps:8, rise:0.20, run:0.30, width:1.7});

  // Close the wall below the stair head, so the opening reads as a doorway up
  // rather than a missing panel.
  const atticSill = 1.30;
  const frontPlug = BABYLON.MeshBuilder.CreatePlane('l_wFrontPlug', {width: 2.1, height: atticSill}, scene);
  frontPlug.position.set(0, atticSill/2, D/2);
  frontPlug.material = cloneWallMat(wallM, 'l_wFrontPlug_m', 2.1/W, atticSill/H);

  // And span the opening with a tap surface: only the treads answered before.
  const atticPick = BABYLON.MeshBuilder.CreateBox('l_atticPick', {width: 2.1, height: H - atticSill, depth: 0.6}, scene);
  atticPick.position.set(0, (atticSill + H)/2, D/2 - 0.2);
  atticPick.visibility = 0;
  atticPick.isPickable = true;
  interactables.set('l_atticPick', 'door_attic');

  // the library on the left, her bedroom on the right
  buildDoor('door_library',   -W/2, 0,  Math.PI/2, 1.34, 2.36);
  buildDoor('door_bedroom',    W/2, 0, -Math.PI/2, 1.14, 2.26);

  makeWindow('win_lF1', -4.2, 2.0,  D/2, Math.PI, 0.95, 1.35);
  makeWindow('win_lF2',  4.2, 2.0,  D/2, Math.PI, 0.95, 1.35);
  makeWindow('win_lB1',  3.0, 2.0, -D/2, 0,       0.85, 1.2);

  // ── what is left on a landing ──────────────────────────────────────────────
  // a runner along the length of it
  const runTex = new BABYLON.DynamicTexture('l_runnerTex', {width:256, height:256}, scene, true);
  const rc = runTex.getContext();
  rc.fillStyle = '#3a2220'; rc.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    const x = Math.random()*256, y = Math.random()*256;
    rc.fillStyle = Math.random() > 0.5 ? 'rgba(96,44,40,0.30)' : 'rgba(24,14,14,0.30)';
    rc.fillRect(x, y, 2 + Math.random()*7, 1 + Math.random()*3);
  }
  rc.strokeStyle = 'rgba(150,116,66,0.30)'; rc.lineWidth = 3;
  for (const y of [16, 240]) { rc.beginPath(); rc.moveTo(0, y); rc.lineTo(256, y); rc.stroke(); }
  for (let i = 0; i < 5; i++) {
    const cx = 128, cy = 128, r = 40 + i*14;
    rc.strokeStyle = 'rgba(150,116,66,0.16)'; rc.lineWidth = 2;
    rc.beginPath(); rc.ellipse(cx, cy, r, r*1.5, 0, 0, Math.PI*2); rc.stroke();
  }
  runTex.update();
  const runM = mat('l_runnerM');
  runM.diffuseTexture = runTex;
  runM.diffuseTexture.uScale = 2; runM.diffuseTexture.vScale = 6;
  runM.diffuseColor = new BABYLON.Color3(0.42, 0.26, 0.24);
  runM.specularColor = new BABYLON.Color3(0.02, 0.02, 0.02);
  const runner = BABYLON.MeshBuilder.CreateGround('l_runner', {width:1.9, height:4.4, subdivisions:2}, scene);
  runner.material = runM; runner.position.set(0, 0.014, 1.9);

  // a narrow console against the back wall, with a dead candle
  const con = BABYLON.MeshBuilder.CreateBox('l_console', {width:1.6, height:0.08, depth:0.42}, scene);
  con.material = woodM; con.position.set(1.4, 0.86, -D/2 + 0.32);
  for (const s of [-1, 1]) {
    const leg = BABYLON.MeshBuilder.CreateBox('l_consoleLeg'+s, {width:0.08, height:0.82, depth:0.08}, scene);
    leg.material = woodM; leg.position.set(1.4 + s*0.68, 0.41, -D/2 + 0.32);
  }
  makeWax('l_wax1', 1.4, -D/2 + 0.32, 0.12);

  // a chair nobody has moved in a long time
  const seat = BABYLON.MeshBuilder.CreateBox('l_chairSeat', {width:0.46, height:0.07, depth:0.44}, scene);
  seat.material = woodM; seat.position.set(4.6, 0.46, -D/2 + 0.62);
  const back = BABYLON.MeshBuilder.CreateBox('l_chairBack', {width:0.46, height:0.62, depth:0.06}, scene);
  back.material = woodM; back.position.set(4.6, 0.78, -D/2 + 0.41);
  for (const [sx, sz] of [[-1,-1],[1,-1],[-1,1],[1,1]]) {
    const lg = BABYLON.MeshBuilder.CreateBox('l_chairLeg'+sx+sz, {width:0.05, height:0.46, depth:0.05}, scene);
    lg.material = woodM; lg.position.set(4.6 + sx*0.19, 0.23, -D/2 + 0.62 + sz*0.18);
  }

  makeWeb('l_web1', -W/2 + 0.2, H - 0.35, -D/2 + 0.2, Math.PI/4, 0.8);
  makeDust('l_dust1', 0, 2.2, 2.0);
  makeMirror('l_mirror', W/2 - 0.06, 1.75, 2.9, -Math.PI/2);

  // ── the stairwell down to the entrance hall ────────────────────────────────
  // It used to read as a fence in front of a black rectangle. makeStairs built
  // its own solid guard slabs down the two long sides, this file built a
  // balustrade down the other two, the floor edge was a paper-thin ground plane
  // and there was nothing at all under the boards. Now it is one thing: a
  // kerbed opening, a single balustrade round the three open sides, and an
  // enclosed well that the flight turns into and drops away down.
  const railMat = pbr('l_railM', TEX.darkwood_d, TEX.darkwood_n, 2, 2, new BABYLON.Color3(0.30, 0.20, 0.12));
  const kerbM   = pbr('l_kerbM', TEX.darkwood_d, TEX.darkwood_n, 3, 2, new BABYLON.Color3(0.24, 0.16, 0.10));
  const wellM   = pbr('l_wellM', TEX.plaster_d, TEX.plaster_n, 2, 2, new BABYLON.Color3(0.15, 0.145, 0.13));
  wellM.backFaceCulling = false;

  const EX = holeR + 0.13;     // rail lines stand on the boards, just clear of the kerb
  const WX = holeL - 0.13;
  const SZ = HOLE_Z1 + 0.13;
  const NZ = HOLE_Z0 + 0.13;

  // the kerb: the opening gets a real edge instead of a paper-thin one
  // Three boards, butt-jointed so no two share a face and shimmer against each
  // other. They run a centimetre and a half over the opening as a nosing.
  const KERB = 0.105, KLIP = 0.015;
  const kz0 = HOLE_Z0 - KERB, kz1 = HOLE_Z1 - KLIP;          // east and west run full length
  const kerbE = BABYLON.MeshBuilder.CreateBox('l_kerbE', {width:KERB, height:0.05, depth:kz1-kz0}, scene);
  kerbE.position.set(holeR - KLIP + KERB/2, 0.025, (kz0+kz1)/2); kerbE.material = kerbM; kerbE.isPickable = false;
  const kerbW = BABYLON.MeshBuilder.CreateBox('l_kerbW', {width:KERB, height:0.05, depth:kz1-kz0}, scene);
  kerbW.position.set(holeL + KLIP - KERB/2, 0.025, (kz0+kz1)/2); kerbW.material = kerbM; kerbW.isPickable = false;
  const kerbS = BABYLON.MeshBuilder.CreateBox('l_kerbS', {width:(holeR-holeL)+KERB*2, height:0.05, depth:KERB}, scene);
  kerbS.position.set(HOLE_CX, 0.025, kz1 + KERB/2); kerbS.material = kerbM; kerbS.isPickable = false;

  // the well: below the boards there was nothing at all, so the opening read as
  // a hole cut in the world. Two plaster cheeks, a dark back, a dark floor, and
  // three more treads that carry the flight out of sight.
  const WELL_Y = -2.6, WELL_Z = -5.4, WELL_CZ = (HOLE_Z1 + WELL_Z)/2, WELL_LEN = HOLE_Z1 - WELL_Z;
  const cheekE = BABYLON.MeshBuilder.CreatePlane('l_wellE', {width:WELL_LEN, height:Math.abs(WELL_Y)}, scene);
  cheekE.position.set(holeR, WELL_Y/2, WELL_CZ); cheekE.rotation.y = -Math.PI/2;
  cheekE.material = wellM.clone('l_wellE_m'); cheekE.isPickable = false;
  const cheekW = BABYLON.MeshBuilder.CreatePlane('l_wellW', {width:WELL_LEN, height:Math.abs(WELL_Y)}, scene);
  cheekW.position.set(holeL, WELL_Y/2, WELL_CZ); cheekW.rotation.y = Math.PI/2;
  cheekW.material = wellM.clone('l_wellW_m'); cheekW.isPickable = false;

  const wellDarkM = mat('l_wellDarkM');
  wellDarkM.diffuseColor  = new BABYLON.Color3(0.020, 0.018, 0.015);
  wellDarkM.emissiveColor = new BABYLON.Color3(0.014, 0.010, 0.007);
  wellDarkM.specularColor = new BABYLON.Color3(0, 0, 0);
  wellDarkM.backFaceCulling = false;
  const wellBack = BABYLON.MeshBuilder.CreatePlane('l_wellBack', {width:2.3, height:Math.abs(WELL_Y)}, scene);
  wellBack.position.set(HOLE_CX, WELL_Y/2, WELL_Z); wellBack.material = wellDarkM; wellBack.isPickable = false;
  const wellFloor = BABYLON.MeshBuilder.CreateGround('l_wellFloor', {width:2.3, height:WELL_LEN+0.2}, scene);
  wellFloor.position.set(HOLE_CX, WELL_Y, WELL_CZ); wellFloor.material = wellDarkM; wellFloor.isPickable = false;

  // the flight reads below floor level only if the treads carry their own light
  const stM = scene.getMaterialByName('door_entrance_stM');
  if (stM) stM.emissiveColor = new BABYLON.Color3(0.085, 0.060, 0.036);
  const deep = [];
  for (let i = 0; i < 3; i++) {
    const tz = HOLE_Z0 - 0.30*(i+0.5), ty = -1.33 - 0.19*i;
    const t = BABYLON.MeshBuilder.CreateBox('l_deepTread'+i, {width:1.8, height:0.06, depth:0.30}, scene);
    t.position.set(HOLE_CX, ty, tz); deep.push(t);
    const r = BABYLON.MeshBuilder.CreateBox('l_deepRiser'+i, {width:1.8, height:0.19, depth:0.03}, scene);
    r.position.set(HOLE_CX, ty - 0.095, tz + 0.15); deep.push(r);
  }
  const deepMesh = BABYLON.Mesh.MergeMeshes(deep, true, true);
  if (deepMesh) { deepMesh.name = 'l_deepFlight'; deepMesh.material = stM; deepMesh.isPickable = false; }

  // ── one balustrade round the three open sides ──────────────────────────────
  const rails = [];
  function newel(nx, nz) {
    const p1 = BABYLON.MeshBuilder.CreateBox('l_newel', {width:0.11, height:1.04, depth:0.11}, scene);
    p1.position.set(nx, 0.52, nz); rails.push(p1);
    const cap = BABYLON.MeshBuilder.CreateBox('l_newelCap', {width:0.16, height:0.055, depth:0.16}, scene);
    cap.position.set(nx, 1.065, nz); rails.push(cap);
    const knob = BABYLON.MeshBuilder.CreateSphere('l_newelKnob', {diameter:0.085, segments:8}, scene);
    knob.position.set(nx, 1.12, nz); knob.scaling.y = 0.8; rails.push(knob);
  }
  newel(EX, SZ); newel(EX, NZ); newel(WX, SZ); newel(WX, NZ);
  const railE = BABYLON.MeshBuilder.CreateBox('l_railE', {width:0.085, height:0.085, depth:Math.abs(SZ - NZ)}, scene);
  railE.position.set(EX, 0.93, (SZ + NZ)/2); rails.push(railE);
  const railW = BABYLON.MeshBuilder.CreateBox('l_railW', {width:0.085, height:0.085, depth:Math.abs(SZ - NZ)}, scene);
  railW.position.set(WX, 0.93, (SZ + NZ)/2); rails.push(railW);
  // No rail across the south side: that edge is the mouth of the flight down to
  // the entrance hall. A rail there read as a fence closing the stairs off. The
  // newels at the two south corners stay, framing the opening.
  function baluster(bx, bz) {
    const st = BABYLON.MeshBuilder.CreateCylinder('l_bal', {diameterTop:0.024, diameterBottom:0.032, height:0.885, tessellation:8}, scene);
    st.position.set(bx, 0.4425, bz); rails.push(st);
    const bead = BABYLON.MeshBuilder.CreateSphere('l_balBead', {diameter:0.046, segments:6}, scene);
    bead.position.set(bx, 0.63, bz); rails.push(bead);
  }
  for (let i = 1; i <= 10; i++) {
    const f = i/11;
    baluster(EX, NZ + (SZ - NZ)*f);
    baluster(WX, NZ + (SZ - NZ)*f);
  }
  const railMesh = BABYLON.Mesh.MergeMeshes(rails, true, true);
  if (railMesh) { railMesh.name = 'l_balustrade'; railMesh.material = railMat; railMesh.isPickable = false; }

  // ── the key board, by the stairs ───────────────────────────────────────────
  const kbM = mat('l_kbM'); kbM.diffuseColor = new BABYLON.Color3(0.26, 0.17, 0.10); kbM.specularColor = new BABYLON.Color3(0.06, 0.05, 0.04);
  const kb = BABYLON.MeshBuilder.CreateBox('l_keyBoard', {width:0.05, height:0.94, depth:0.72}, scene);
  kb.position.set(-W/2 + 0.04, 1.62, -1.90); kb.material = kbM;
  interactables.set('l_keyBoard', 'keyboard');
  const keyM = mat('l_keyM'); keyM.diffuseColor = new BABYLON.Color3(0.30, 0.29, 0.28); keyM.specularColor = new BABYLON.Color3(0.55, 0.55, 0.55);
  const hookM = mat('l_hookM'); hookM.diffuseColor = new BABYLON.Color3(0.22, 0.20, 0.17); hookM.specularColor = new BABYLON.Color3(0.4, 0.4, 0.4);
  const empty = [1, 6, 10];       // three hooks with nothing on them
  let ki = 0;
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      const hz = -2.14 + col*0.16, hy = 1.86 - row*0.23;
      const hk = BABYLON.MeshBuilder.CreateCylinder('l_kbHook'+ki, {diameter:0.013, height:0.075, tessellation:6}, scene);
      hk.rotation.z = Math.PI/2; hk.position.set(-W/2 + 0.09, hy, hz); hk.material = hookM; hk.isPickable = false;
      if (empty.indexOf(ki) < 0) {
        const ring = BABYLON.MeshBuilder.CreateTorus('l_kbRing'+ki, {diameter:0.055, thickness:0.008, tessellation:10}, scene);
        ring.position.set(-W/2 + 0.10, hy - 0.035, hz); ring.rotation.y = Math.PI/2; ring.material = keyM; ring.isPickable = false;
        const shaft = BABYLON.MeshBuilder.CreateCylinder('l_kbShaft'+ki, {diameter:0.012, height:0.10, tessellation:6}, scene);
        shaft.position.set(-W/2 + 0.10, hy - 0.11, hz); shaft.material = keyM; shaft.isPickable = false;
        const bit = BABYLON.MeshBuilder.CreateBox('l_kbBit'+ki, {width:0.012, height:0.03, depth:0.032}, scene);
        bit.position.set(-W/2 + 0.10, hy - 0.155, hz + 0.014); bit.material = keyM; bit.isPickable = false;
      }
      ki++;
    }
  }

  // ── the linen press, doors ajar ────────────────────────────────────────────
  const pressM = pbr('l_pressM', TEX.darkwood_d, TEX.darkwood_n, 2, 2, new BABYLON.Color3(0.33, 0.23, 0.14));
  const insideM = mat('l_pressInM'); insideM.diffuseColor = new BABYLON.Color3(0.06, 0.045, 0.03);
  const PXC = -1.20, PZC = -4.24, PW = 1.50, PH = 2.00, PD = 0.50;
  function pressPart(nm, w, h, d, x, y, z, m) {
    const b = BABYLON.MeshBuilder.CreateBox(nm, {width:w, height:h, depth:d}, scene);
    b.position.set(x, y, z); b.material = m || pressM;
    b.isPickable = (nm !== 'l_pressDark');   // the dark interior must not eat the click
    return b;
  }
  pressPart('l_pressBack', PW, PH, 0.04, PXC, PH/2, PZC - PD/2 + 0.02);
  pressPart('l_pressL', 0.04, PH, PD, PXC - PW/2 + 0.02, PH/2, PZC);
  pressPart('l_pressR', 0.04, PH, PD, PXC + PW/2 - 0.02, PH/2, PZC);
  pressPart('l_pressTop', PW, 0.05, PD, PXC, PH - 0.025, PZC);
  pressPart('l_pressBase', PW, 0.05, PD, PXC, 0.025, PZC);
  pressPart('l_pressShelf1', PW - 0.06, 0.03, PD - 0.06, PXC, 0.62, PZC);
  pressPart('l_pressShelf2', PW - 0.06, 0.03, PD - 0.06, PXC, 1.26, PZC);
  pressPart('l_pressCornice', PW + 0.12, 0.09, PD + 0.10, PXC, PH + 0.045, PZC);
  pressPart('l_pressPlinth', PW + 0.08, 0.10, PD + 0.06, PXC, 0.05, PZC);
  pressPart('l_pressDark', PW - 0.10, PH - 0.12, 0.02, PXC, PH/2, PZC - PD/2 + 0.06, insideM);
  interactables.set('l_pressCornice', 'linenpress'); interactables.set('l_pressBack', 'linenpress');
  interactables.set('l_pressTop', 'linenpress'); interactables.set('l_pressBase', 'linenpress');
  // folded sheets on the shelves
  const sheetM = mat('l_sheetM'); sheetM.diffuseColor = new BABYLON.Color3(0.78, 0.75, 0.66);
  const oldSheetM = mat('l_oldSheetM'); oldSheetM.diffuseColor = new BABYLON.Color3(0.62, 0.58, 0.47);
  const smallM = mat('l_smallM'); smallM.diffuseColor = new BABYLON.Color3(0.55, 0.52, 0.46);
  for (let st = 0; st < 3; st++) {
    for (let l = 0; l < 3; l++) {
      const sh = BABYLON.MeshBuilder.CreateBox('l_sheets'+st+'_'+l, {width:0.34, height:0.045, depth:0.30}, scene);
      sh.position.set(PXC - 0.42 + st*0.42, 0.07 + l*0.05, PZC + 0.02);
      sh.material = (st === 1 ? oldSheetM : sheetM); sh.isPickable = false;
    }
  }
  // the bottom shelf of small clothes, and the stack has stopped
  for (let l = 0; l < 4; l++) {
    const sc = BABYLON.MeshBuilder.CreateBox('l_smallClothes'+l, {width:0.26, height:0.035, depth:0.22}, scene);
    sc.position.set(PXC - 0.42, 0.67 + l*0.04, PZC + 0.02); sc.material = smallM; sc.isPickable = false;
  }
  // left door shut, right door ajar on its hinge
  const doorL = pressPart('l_pressDoorL', 0.72, 1.86, 0.035, PXC - 0.36, 1.0, PZC + PD/2 - 0.01);
  doorL.material = pressM;
  // The leaf hangs on the outer stile of the right half, so it meets the shut
  // leaf at the centre. It used to sit 0.33 inboard of that, hanging across the
  // middle of the press and over the other door.
  const hinge = new BABYLON.TransformNode('l_pressHinge', scene);
  hinge.position.set(PXC + PW/2 - 0.06, 1.0, PZC + PD/2 - 0.01);
  hinge.rotation.y = 0.62;
  const doorR = BABYLON.MeshBuilder.CreateBox('l_pressDoorR', {width:0.72, height:1.86, depth:0.035}, scene);
  doorR.parent = hinge; doorR.position.set(-0.36, 0, 0); doorR.material = pressM;
  interactables.set('l_pressDoorR', 'linenpress'); interactables.set('l_pressDoorL', 'linenpress');
  const brassM = mat('l_brassM'); brassM.diffuseColor = new BABYLON.Color3(0.42, 0.33, 0.14); brassM.specularColor = new BABYLON.Color3(0.7, 0.6, 0.3);
  [[PXC - 0.06, PZC + PD/2 + 0.005], [PXC + 0.06, PZC + PD/2 + 0.005]].forEach(([kx, kz], i) => {
    const kn = BABYLON.MeshBuilder.CreateSphere('l_pressKnob'+i, {diameter:0.05, segments:8}, scene);
    kn.position.set(kx, 1.02, kz); kn.material = brassM; kn.isPickable = false;
  });

  // ── the books she set down ─────────────────────────────────────────────────
  const bookCols = [[0.28,0.13,0.10],[0.18,0.20,0.13],[0.12,0.14,0.18],[0.26,0.21,0.12]];
  const bookMats = bookCols.map((c, i) => { const m = mat('l_bookM'+i); m.diffuseColor = new BABYLON.Color3(c[0], c[1], c[2]); return m; });
  const pageM = mat('l_pageM'); pageM.diffuseColor = new BABYLON.Color3(0.62, 0.58, 0.46);
  let bookY = 0.035;
  for (let b = 0; b < 4; b++) {
    const bk = BABYLON.MeshBuilder.CreateBox('l_floorBook'+b, {width:0.24 - b*0.01, height:0.05, depth:0.17}, scene);
    bk.position.set(5.34 + (b%2)*0.03, bookY, -3.86 + (b%2)*0.02);
    bk.rotation.y = (b%2 ? 0.16 : -0.11) + b*0.05; bk.material = bookMats[b]; bk.isPickable = false;
    bookY += 0.052;
  }
  // one face down on the runner, pages splayed
  const fbook = new BABYLON.TransformNode('l_fbookRoot', scene);
  fbook.position.set(0.42, 0.02, 1.16); fbook.rotation.y = -0.42;
  [[-1, 1], [1, -1]].forEach(([side, tilt], i) => {
    const half = BABYLON.MeshBuilder.CreateBox('l_fbookHalf'+i, {width:0.23, height:0.014, depth:0.17}, scene);
    half.parent = fbook; half.position.set(side*0.105, 0.055, 0);
    half.rotation.z = side*tilt*0.34; half.material = (i === 0 ? bookMats[0] : pageM); half.isPickable = false;
  });
  const spineB = BABYLON.MeshBuilder.CreateBox('l_fbookSpine', {width:0.03, height:0.022, depth:0.17}, scene);
  spineB.parent = fbook; spineB.position.set(0, 0.028, 0); spineB.material = bookMats[0]; spineB.isPickable = false;

  // ── what she left on the console ───────────────────────────────────────────
  const jugM = mat('l_jugM'); jugM.diffuseColor = new BABYLON.Color3(0.44, 0.38, 0.28); jugM.specularColor = new BABYLON.Color3(0.25, 0.22, 0.18);
  const jugL = BABYLON.MeshBuilder.CreateCylinder('l_jugDead', {diameterTop:0.085, diameterBottom:0.135, height:0.26, tessellation:12}, scene);
  jugL.position.set(1.93, 1.03, -D/2 + 0.32); jugL.material = jugM;
  const stemM = mat('l_stemM'); stemM.diffuseColor = new BABYLON.Color3(0.34, 0.29, 0.16);
  const headM = mat('l_headM'); headM.diffuseColor = new BABYLON.Color3(0.40, 0.28, 0.30);
  for (let f = 0; f < 7; f++) {
    const a = f*0.9, lean = 0.10 + (f%3)*0.06;
    const st = BABYLON.MeshBuilder.CreateCylinder('l_deadStem'+f, {diameter:0.007, height:0.30, tessellation:4}, scene);
    st.position.set(1.93 + Math.cos(a)*lean*0.5, 1.30, -D/2 + 0.32 + Math.sin(a)*lean*0.5);
    st.rotation.z = Math.cos(a)*lean; st.rotation.x = -Math.sin(a)*lean; st.material = stemM; st.isPickable = false;
    const hd = BABYLON.MeshBuilder.CreateSphere('l_deadHead'+f, {diameter:0.035, segments:6}, scene);
    hd.position.set(1.93 + Math.cos(a)*lean, 1.44, -D/2 + 0.32 + Math.sin(a)*lean);
    hd.scaling.y = 1.3; hd.material = headM; hd.isPickable = false;
  }
  const plate = BABYLON.MeshBuilder.CreateCylinder('l_plate', {diameter:0.21, height:0.016, tessellation:16}, scene);
  plate.position.set(0.86, 0.908, -D/2 + 0.34); plate.material = jugM;
  const cup = BABYLON.MeshBuilder.CreateCylinder('l_coldCup', {diameterTop:0.095, diameterBottom:0.075, height:0.085, tessellation:14}, scene);
  cup.position.set(0.86, 0.955, -D/2 + 0.34); cup.material = jugM;
  const cupIn = BABYLON.MeshBuilder.CreateCylinder('l_coldCupIn', {diameter:0.075, height:0.01, tessellation:14}, scene);
  cupIn.position.set(0.86, 0.994, -D/2 + 0.34); cupIn.material = insideM; cupIn.isPickable = false;

  // ── the same four people, older in each frame ──────────────────────────────
  function miniPortrait(nm, idx) {
    const tex = new BABYLON.DynamicTexture(nm + 'Tex', {width:128, height:160}, scene, true);
    const c = tex.getContext();
    c.fillStyle = '#241f16'; c.fillRect(0, 0, 128, 160);
    const gl = c.createRadialGradient(64, 66, 8, 64, 80, 116);
    gl.addColorStop(0, 'rgba(126,108,66,0.30)'); gl.addColorStop(1, 'rgba(0,0,0,0.50)');
    c.fillStyle = gl; c.fillRect(0, 0, 128, 160);
    // The three adults grey a step in every frame. The child greys once and then
    // holds: she is the same child in the third frame and in the fourth.
    const adultGrey = [0.05, 0.16, 0.32, 0.50][idx];
    const childGrey = [0.05, 0.12, 0.12, 0.12][idx];
    const xs = [28, 58, 88, 110];
    xs.forEach((x, i) => {
      const child = (i === 3);
      const grey = child ? childGrey : adultGrey;
      const hy = child ? 66 : 60 + (i%2)*7;
      const hw = child ? 8.5 : 11, hh = child ? 10.5 : 13;
      c.fillStyle = '#332c21';
      c.beginPath(); c.moveTo(x-17, 160); c.lineTo(x-11, hy+24); c.lineTo(x+11, hy+24); c.lineTo(x+17, 160); c.fill();
      c.fillStyle = '#b8a184';
      c.beginPath(); c.ellipse(x, hy, hw, hh, 0, 0, Math.PI*2); c.fill();
      const g = Math.round(34 + grey*168);
      c.fillStyle = 'rgb(' + g + ',' + (g-5) + ',' + (g-12) + ')';
      c.beginPath(); c.ellipse(x, hy-hh*0.54, hw+0.5, hh*0.73, 0, Math.PI, Math.PI*2); c.fill();
      if (child) { c.beginPath(); c.ellipse(x, hy+hh*0.55, hw-1, hh*0.62, 0, 0, Math.PI); c.fill(); }
      c.fillStyle = '#1d1710';
      c.beginPath(); c.arc(x-3.6, hy+1, 1.3, 0, 7); c.arc(x+3.6, hy+1, 1.3, 0, 7); c.fill();
    });
    tex.update();
    const m = mat(nm + 'M'); m.diffuseTexture = tex; m.specularColor = new BABYLON.Color3(0.04, 0.04, 0.03);
    return m;
  }
  const giltM = mat('l_giltM'); giltM.diffuseColor = new BABYLON.Color3(0.34, 0.27, 0.12); giltM.specularColor = new BABYLON.Color3(0.6, 0.52, 0.26);
  // Four of them, not three: the card and the painting describe four, and the
  // point of the sequence is that the child is still a child in the last one.
  [-4.06, -3.64, -3.22, -2.80].forEach((fz, fi) => {
    const fr = BABYLON.MeshBuilder.CreateBox('l_frame'+fi, {width:0.045, height:0.46, depth:0.34}, scene);
    fr.position.set(-W/2 + 0.03, 1.68, fz); fr.material = giltM;
    interactables.set('l_frame'+fi, 'landing_frames');
    const cv = BABYLON.MeshBuilder.CreatePlane('l_canvas'+fi, {width:0.28, height:0.36}, scene);
    cv.position.set(-W/2 + 0.056, 1.68, fz); cv.rotation.y = Math.PI/2;
    cv.material = miniPortrait('l_canvasM'+fi, fi); cv.isPickable = false;
  });

  // ── her hats, on the wall between the library door and the attic stair ─────
  makeHatWall('l_hatRow', -W/2, 1.15, 3.65, {n:7, face:1, y:1.92, seed:17, key:'witchhat'});

  // ── the broom, leaning by the library door ─────────────────────────────────
  const besom = new BABYLON.TransformNode('l_besomRoot', scene);
  besom.position.set(-W/2 + 0.34, 0, -1.00); besom.rotation.z = 0.16; besom.rotation.y = 0.5;
  const ashM = pbr('l_ashM', TEX.wood_d, TEX.wood_n, 1, 6, new BABYLON.Color3(0.40, 0.31, 0.18));
  const handle = BABYLON.MeshBuilder.CreateCylinder('l_besomHandle', {diameterTop:0.028, diameterBottom:0.038, height:1.56, tessellation:10}, scene);
  handle.parent = besom; handle.position.y = 1.02; handle.material = ashM;
  interactables.set('l_besomHandle', 'broom');
  const birchM = mat('l_birchM'); birchM.diffuseColor = new BABYLON.Color3(0.34, 0.26, 0.13);
  const birchTipM = mat('l_birchTipM'); birchTipM.diffuseColor = new BABYLON.Color3(0.46, 0.37, 0.20);
  const twigs = [];
  for (let t = 0; t < 26; t++) {
    const a = t*0.785, r = 0.02 + (t%4)*0.016;
    const tw = BABYLON.MeshBuilder.CreateCylinder('l_twig'+t, {diameterTop:0.010, diameterBottom:0.006, height:0.62, tessellation:4}, scene);
    tw.parent = besom;
    tw.position.set(Math.cos(a)*r, 0.34, Math.sin(a)*r);
    tw.rotation.z = Math.cos(a)*0.20; tw.rotation.x = -Math.sin(a)*0.20;
    tw.material = (t%3 ? birchM : birchTipM);
    twigs.push(tw);
  }
  const bind1 = BABYLON.MeshBuilder.CreateTorus('l_besomBind1', {diameter:0.10, thickness:0.016, tessellation:12}, scene);
  bind1.parent = besom; bind1.position.y = 0.60; bind1.rotation.x = Math.PI/2; bind1.material = birchM;
  const bind2 = BABYLON.MeshBuilder.CreateTorus('l_besomBind2', {diameter:0.13, thickness:0.014, tessellation:12}, scene);
  bind2.parent = besom; bind2.position.y = 0.50; bind2.rotation.x = Math.PI/2; bind2.material = birchM;
  const ferrule = BABYLON.MeshBuilder.CreateCylinder('l_besomFerrule', {diameterTop:0.075, diameterBottom:0.095, height:0.10, tessellation:12}, scene);
  ferrule.parent = besom; ferrule.position.y = 0.66; ferrule.material = ashM;

  // ── the armour in the corner ───────────────────────────────────────────────
  // A full harness on a plinth: sabatons, greaves, cuisses, fauld, cuirass with
  // a keel, pauldrons, arms hanging, gauntlets, gorget, visored helm. Empty, and
  // polished, which is the part that should bother you.
  const armour = new BABYLON.TransformNode('l_armourRoot', scene);
  armour.position.set(5.95, 0, -4.02); armour.rotation.y = -0.35;
  const steelM = mat('l_steelM'); steelM.diffuseColor = new BABYLON.Color3(0.50, 0.52, 0.56);
  steelM.specularColor = new BABYLON.Color3(0.95, 0.95, 1.0); steelM.specularPower = 96;
  const darkSteelM = mat('l_darkSteelM'); darkSteelM.diffuseColor = new BABYLON.Color3(0.26, 0.27, 0.30);
  darkSteelM.specularColor = new BABYLON.Color3(0.6, 0.6, 0.65); darkSteelM.specularPower = 48;
  const strapM = mat('l_strapM'); strapM.diffuseColor = new BABYLON.Color3(0.16, 0.11, 0.07);
  function part(nm, kind, opts, x, y, z, m, rot) {
    let b;
    if (kind === 'box') b = BABYLON.MeshBuilder.CreateBox(nm, opts, scene);
    else if (kind === 'cyl') b = BABYLON.MeshBuilder.CreateCylinder(nm, opts, scene);
    else b = BABYLON.MeshBuilder.CreateSphere(nm, opts, scene);
    b.parent = armour; b.position.set(x, y, z); b.material = m || steelM;
    if (rot) { if (rot[0]) b.rotation.x = rot[0]; if (rot[1]) b.rotation.y = rot[1]; if (rot[2]) b.rotation.z = rot[2]; }
    return b;
  }
  // plinth
  const plinthM = pbr('l_armPlinthM', TEX.darkwood_d, TEX.darkwood_n, 2, 2, new BABYLON.Color3(0.28, 0.19, 0.11));
  part('l_armPlinth', 'box', {width:0.66, height:0.07, depth:0.58}, 0, 0.035, 0, plinthM);
  part('l_armPlinthTop', 'box', {width:0.60, height:0.03, depth:0.52}, 0, 0.085, 0, plinthM);
  // legs
  [-1, 1].forEach(sd => {
    part('l_armSabaton' + sd, 'box', {width:0.12, height:0.085, depth:0.24}, sd*0.105, 0.145, 0.03, steelM);
    part('l_armToe' + sd, 'box', {width:0.11, height:0.05, depth:0.09}, sd*0.105, 0.125, 0.16, darkSteelM);
    part('l_armGreave' + sd, 'cyl', {diameterTop:0.115, diameterBottom:0.10, height:0.40, tessellation:10}, sd*0.105, 0.39, 0, steelM);
    part('l_armKnee' + sd, 'sph', {diameter:0.135, segments:10}, sd*0.105, 0.605, 0.015, darkSteelM);
    part('l_armCuisse' + sd, 'cyl', {diameterTop:0.155, diameterBottom:0.125, height:0.32, tessellation:10}, sd*0.105, 0.79, 0, steelM);
  });
  // waist and torso
  part('l_armFauld', 'cyl', {diameterTop:0.36, diameterBottom:0.31, height:0.16, tessellation:14}, 0, 0.985, 0, darkSteelM);
  const cuirass = part('l_armCuirass', 'cyl', {diameterTop:0.40, diameterBottom:0.34, height:0.44, tessellation:16}, 0, 1.27, 0, steelM);
  cuirass.scaling.z = 0.74;
  const keel = part('l_armKeel', 'box', {width:0.045, height:0.42, depth:0.045}, 0, 1.27, 0.128, steelM);
  keel.rotation.z = Math.PI/4;
  // shoulders and arms, hanging
  [-1, 1].forEach(sd => {
    const pa = part('l_armPauldron' + sd, 'sph', {diameter:0.21, segments:10}, sd*0.255, 1.455, 0, steelM);
    pa.scaling.set(1, 0.85, 0.92);
    part('l_armRerebrace' + sd, 'cyl', {diameterTop:0.10, diameterBottom:0.092, height:0.26, tessellation:10}, sd*0.285, 1.29, 0, steelM, [0, 0, sd*0.05]);
    part('l_armCouter' + sd, 'sph', {diameter:0.115, segments:8}, sd*0.295, 1.135, 0, darkSteelM);
    part('l_armVambrace' + sd, 'cyl', {diameterTop:0.095, diameterBottom:0.082, height:0.26, tessellation:10}, sd*0.30, 0.995, 0.012, steelM);
    part('l_armGauntlet' + sd, 'box', {width:0.10, height:0.125, depth:0.10}, sd*0.30, 0.845, 0.028, darkSteelM);
  });
  // neck and head
  part('l_armGorget', 'cyl', {diameterTop:0.19, diameterBottom:0.225, height:0.085, tessellation:14}, 0, 1.525, 0, darkSteelM);
  const helm = part('l_armHelm', 'sph', {diameter:0.255, segments:14}, 0, 1.655, 0.005, steelM);
  helm.scaling.set(1, 1.18, 1.06);
  part('l_armComb', 'box', {width:0.028, height:0.075, depth:0.20}, 0, 1.775, -0.01, steelM);
  part('l_armVisor', 'box', {width:0.205, height:0.055, depth:0.03}, 0, 1.695, 0.118, darkSteelM);
  part('l_armSlit', 'box', {width:0.185, height:0.014, depth:0.02}, 0, 1.698, 0.132, strapM);
  part('l_armBevor', 'box', {width:0.16, height:0.07, depth:0.05}, 0, 1.60, 0.095, steelM);
  part('l_armPlumeSocket', 'cyl', {diameter:0.035, height:0.06, tessellation:8}, 0, 1.80, -0.075, darkSteelM);
  interactables.set('l_armCuirass', 'armour'); interactables.set('l_armHelm', 'armour');
  interactables.set('l_armPlinth', 'armour'); interactables.set('l_armPauldron-1', 'armour');
  interactables.set('l_armPauldron1', 'armour'); interactables.set('l_armFauld', 'armour');
  // a halberd leaning in the corner behind it
  const halberd = new BABYLON.TransformNode('l_halberdRoot', scene);
  halberd.position.set(0.34, 0, -0.22); halberd.rotation.z = -0.06; halberd.parent = armour;
  const shaft = BABYLON.MeshBuilder.CreateCylinder('l_halberdShaft', {diameterTop:0.032, diameterBottom:0.038, height:1.95, tessellation:8}, scene);
  shaft.parent = halberd; shaft.position.y = 0.975; shaft.material = ashM;
  const bladeM = darkSteelM;
  const axeblade = BABYLON.MeshBuilder.CreateBox('l_halberdBlade', {width:0.02, height:0.26, depth:0.20}, scene);
  axeblade.parent = halberd; axeblade.position.set(0, 1.80, 0.10); axeblade.material = bladeM;
  const spike = BABYLON.MeshBuilder.CreateCylinder('l_halberdSpike', {diameterTop:0.004, diameterBottom:0.03, height:0.22, tessellation:6}, scene);
  spike.parent = halberd; spike.position.y = 2.02; spike.material = bladeM;
  interactables.set('l_halberdShaft', 'armour');

  // a candle stub left on the plinth, so the steel has something to catch
  const armWaxM = mat('l_armWaxM'); armWaxM.diffuseColor = new BABYLON.Color3(0.72, 0.66, 0.52);
  const armDish = BABYLON.MeshBuilder.CreateCylinder('l_armDish', {diameter:0.105, height:0.012, tessellation:14}, scene);
  armDish.parent = armour; armDish.position.set(-0.235, 0.108, 0.16); armDish.material = brassM; armDish.isPickable = false;
  const armCandle = BABYLON.MeshBuilder.CreateCylinder('l_armCandle', {diameter:0.05, height:0.11, tessellation:12}, scene);
  armCandle.parent = armour; armCandle.position.set(-0.235, 0.17, 0.16); armCandle.material = armWaxM; armCandle.isPickable = false;
  const armFlame = BABYLON.MeshBuilder.CreateSphere('l_armFlame', {diameter:0.028, segments:8}, scene);
  armFlame.parent = armour; armFlame.position.set(-0.235, 0.248, 0.16); armFlame.scaling.y = 1.9;
  armFlame.material = emitM('l_armFlameM', 1.0, 0.78, 0.42, 0.95); armFlame.isPickable = false;
  const armL = new BABYLON.PointLight('l_armL', new BABYLON.Vector3(5.67, 0.30, -3.95), scene);
  armL.diffuse = new BABYLON.Color3(1.0, 0.68, 0.34); armL.intensity = 1.9; armL.range = 4.4;

  // ── light ──────────────────────────────────────────────────────────────────
  const lamp = BABYLON.MeshBuilder.CreateSphere('l_lamp', {diameter:0.16, segments:8}, scene);
  lamp.material = emitM('l_lampM', 0.9, 0.68, 0.34, 0.85);
  lamp.position.set(1.4, 1.42, -D/2 + 0.32);
  const lampL = new BABYLON.PointLight('l_lampL', new BABYLON.Vector3(1.4, 1.36, -D/2 + 0.55), scene);
  lampL.diffuse = new BABYLON.Color3(1.0, 0.72, 0.38); lampL.intensity = 2.6; lampL.range = 11;

  // Three lights, kept well under the eight-per-surface cap. The fill and moon
  // were too weak to read the room on a phone, so they now match the entrance
  // hall's levels.
  const fill = new BABYLON.HemisphericLight('l_fill', new BABYLON.Vector3(0, 1, 0), scene);
  fill.diffuse = new BABYLON.Color3(0.62, 0.62, 0.66); fill.intensity = 1.15;
  const moon = new BABYLON.DirectionalLight('l_moon', new BABYLON.Vector3(-0.3, -1, 0.5), scene);
  moon.diffuse = new BABYLON.Color3(0.58, 0.68, 0.88); moon.intensity = 0.95;

  if (window.SFX && SFX.creak) setTimeout(() => { if (state.currentRoom === 'landing') SFX.creak(0.5); }, 400);

  // ── the letters she wrote and never sent, and Hans's bowl ───────────────────
  const ulPaperM = mat('l_ulPaperM'); ulPaperM.diffuseColor = new BABYLON.Color3(0.50,0.45,0.35);
  const ulStrM   = mat('l_ulStrM');   ulStrM.diffuseColor   = new BABYLON.Color3(0.30,0.24,0.16);
  const ul = BABYLON.MeshBuilder.CreateBox('l_unsentBundle', {width:0.30, height:0.11, depth:0.20}, scene);
  ul.position.set(1.40, 0.955, -4.18); ul.rotation.y = 0.12; ul.material = ulPaperM;
  const ulStr = BABYLON.MeshBuilder.CreateTorus('l_unsentString', {diameter:0.16, tube:0.012, tessellation:12}, scene);
  ulStr.position.set(1.40, 0.955, -4.18); ulStr.rotation.y = 0.12; ulStr.material = ulStrM;
  interactables.set('l_unsentBundle','unsent_letters');
  // the card she kept out of the deck, face up on the console
  makeTarotCard('l_tarot', 2.00, 0.902, -4.10, -0.16, 'death');
  interactables.set('l_unsentString','unsent_letters');

  const hbBowlM = mat('l_hbBowlM'); hbBowlM.diffuseColor = new BABYLON.Color3(0.26,0.24,0.21);
  const hbWaterM = mat('l_hbWaterM'); hbWaterM.diffuseColor = new BABYLON.Color3(0.12,0.16,0.17);
  const hbCushM = mat('l_hbCushM'); hbCushM.diffuseColor = new BABYLON.Color3(0.22,0.14,0.12);
  const hbBowl = BABYLON.MeshBuilder.CreateCylinder('l_hansBowl', {diameterTop:0.24, diameterBottom:0.16, height:0.09, tessellation:16}, scene);
  hbBowl.position.set(2.75, 0.045, -4.05); hbBowl.material = hbBowlM;
  const hbWater = BABYLON.MeshBuilder.CreateDisc('l_hansWater', {radius:0.10, tessellation:16}, scene);
  hbWater.rotation.x = Math.PI/2; hbWater.position.set(2.75, 0.082, -4.05); hbWater.material = hbWaterM;
  const hbCush = BABYLON.MeshBuilder.CreateCylinder('l_hansCushion', {diameter:0.46, height:0.07, tessellation:18}, scene);
  hbCush.position.set(3.35, 0.035, -4.05); hbCush.material = hbCushM;
  interactables.set('l_hansBowl','hans_bowl');
  interactables.set('l_hansWater','hans_bowl');
  interactables.set('l_hansCushion','hans_bowl');

  // the switch by the stair head
  makeRoomSwitch('landing', 2.05, 1.38, D/2 - 0.06, Math.PI);

  // ── the landing mirror, on the wall opposite the hats ────────────────────
  makeBigMirror('l_hallMirror', W/2 - 0.05, 1.60, 2.55, -Math.PI/2,
    {w:0.95, h:1.75, cracked:false, gilt:false, seed:13, key:'landing_mirror'});
}
