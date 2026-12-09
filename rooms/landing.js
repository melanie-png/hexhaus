function buildLanding(){
  // ── THE LANDING ────────────────────────────────────────────────────────────
  // The upper floor's hub. Stairs down to the entrance hall through a hole in
  // the floor at the back, stairs up to the attic at the front, the library
  // through the left wall and the bathroom through the right.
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
  makeStairs('door_entrance', HOLE_CX, HOLE_Z0, 0, {mode:'downIn', steps:6, rise:0.19, run:0.30, width:1.8});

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

  // the library on the left, the bathroom on the right
  buildDoor('door_library',   -W/2, 0,  Math.PI/2, 1.34, 2.36);
  buildDoor('door_bathroom',   W/2, 0, -Math.PI/2, 1.14, 2.26);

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
}
