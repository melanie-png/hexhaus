// ─── THE WOODS ───────────────────────────────────────────────────────────────
// The opening beat of the storyline. The car has stopped on a track in the
// middle of nowhere: no houses, no signal, no other people. You walk the track
// toward a sound, and it brings you out at Hexhaus.
//
// This is its own scene rather than the far end of the exterior because the
// exterior's night is lit for the house and the yard (ground sits around
// luminance 90), which left no room for a torch to read. Here the torch is
// almost the only light, which is the point.
function buildWoods(){
  // Very dark, and the fog closes the world down to a few metres either side of
  // the track. Only the far end shows anything, and that is the house.
  scene.clearColor = new BABYLON.Color4(0.008, 0.012, 0.020, 1);
  scene.fogMode    = BABYLON.Scene.FOGMODE_EXP2;
  scene.fogColor   = new BABYLON.Color3(0.020, 0.028, 0.040);
  scene.fogDensity = 0.052;

  const gndM = mat('wd_groundM');
  gndM.diffuseColor  = new BABYLON.Color3(0.055, 0.050, 0.042);
  gndM.specularColor = new BABYLON.Color3(0.02, 0.02, 0.02);
  const gnd = BABYLON.MeshBuilder.CreateGround('wd_ground', {width:150, height:170, subdivisions:16}, scene);
  gnd.material = gndM;

  // the track: bare earth worn through the leaf litter
  const pathM = mat('wd_pathM');
  pathM.diffuseColor  = new BABYLON.Color3(0.085, 0.070, 0.050);
  pathM.specularColor = new BABYLON.Color3(0.03, 0.03, 0.025);
  const path = BABYLON.MeshBuilder.CreateGround('wd_path', {width:3.4, height:78, subdivisions:8}, scene);
  path.material = pathM;
  path.position.set(0, 0.010, -15);

  // ── trees ──────────────────────────────────────────────────────────────────
  const barkM = mat('wd_barkM');
  barkM.diffuseColor  = new BABYLON.Color3(0.035, 0.028, 0.022);
  barkM.specularColor = new BABYLON.Color3(0.02, 0.02, 0.02);
  const canopyM = mat('wd_canopyM');
  canopyM.diffuseColor  = new BABYLON.Color3(0.020, 0.030, 0.022);
  canopyM.specularColor = new BABYLON.Color3(0.01, 0.012, 0.01);

  let seed = 20261209;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };

  for (let t = 0; t < 54; t++) {
    const side = t % 2 === 0 ? -1 : 1;
    let x = side * (5.2 + rnd() * 11.5);
    const z = -44 + rnd() * 62;
    // the trees pull back over the last stretch and clear the house footprint,
    // so it shows ahead rather than hiding behind trunks
    if (z > 5) x = side * (9.5 + rnd() * 9.0);
    else if (z > 0) x = side * (7.0 + rnd() * 10.5);
    const h = 5.5 + rnd() * 5.5;
    const r = 0.14 + rnd() * 0.16;

    const trunk = BABYLON.MeshBuilder.CreateCylinder('wd_trunk' + t,
      {diameterTop: r * 1.5, diameterBottom: r * 2.4, height: h, tessellation: 7}, scene);
    trunk.position.set(x, h / 2, z);
    trunk.material = barkM;

    // a couple of bare limbs, so the silhouettes are not clean poles
    for (let b = 0; b < 2; b++) {
      const bl = BABYLON.MeshBuilder.CreateCylinder('wd_limb' + t + '_' + b,
        {diameterTop: 0.03, diameterBottom: r * 1.2, height: 1.5 + rnd() * 1.6, tessellation: 5}, scene);
      bl.position.set(x + (rnd() - 0.5) * 0.5, h * (0.62 + rnd() * 0.22), z + (rnd() - 0.5) * 0.5);
      bl.rotation.z = (rnd() - 0.5) * 1.5;
      bl.rotation.x = (rnd() - 0.5) * 1.5;
      bl.material = barkM;
    }

    const canopy = BABYLON.MeshBuilder.CreateSphere('wd_canopy' + t,
      {diameter: 2.6 + rnd() * 2.4, segments: 6}, scene);
    canopy.position.set(x, h + 0.6, z);
    canopy.scaling.y = 0.72;
    canopy.material = canopyM;
  }

  // ── the car ────────────────────────────────────────────────────────────────
  // Boxy was reading as a shipping crate, so: separate bonnet and boot, a
  // tapered greenhouse with a sloped screen front and back, bumpers, grille,
  // lamps, mirrors, plate, exhaust and hub caps. And the engine let go, so the
  // bonnet is smoking.
  const carX = 2.90, carZ = -29.6;
  const paintM = mat('wd_carPaintM');
  paintM.diffuseColor  = new BABYLON.Color3(0.085, 0.095, 0.105);
  paintM.specularColor = new BABYLON.Color3(0.30, 0.32, 0.36);
  paintM.specularPower = 68;
  const trimM = mat('wd_carTrimM');
  trimM.diffuseColor  = new BABYLON.Color3(0.022, 0.024, 0.028);
  trimM.specularColor = new BABYLON.Color3(0.05, 0.05, 0.06);
  const glassM = mat('wd_carGlassM');
  glassM.diffuseColor  = new BABYLON.Color3(0.014, 0.018, 0.024);
  glassM.emissiveColor = new BABYLON.Color3(0.008, 0.011, 0.015);
  glassM.alpha = 0.72;
  const chromeM = mat('wd_carChromeM');
  chromeM.diffuseColor  = new BABYLON.Color3(0.13, 0.135, 0.145);
  chromeM.specularColor = new BABYLON.Color3(0.42, 0.44, 0.48);
  chromeM.specularPower = 90;

  const carNode = new BABYLON.TransformNode('wd_car', scene);
  carNode.position.set(carX, 0, carZ);
  carNode.rotation.y = -0.22;

  const part = (name, w, h, d, x, y, z, m) => {
    const b = BABYLON.MeshBuilder.CreateBox(name, {width: w, height: h, depth: d}, scene);
    b.parent = carNode; b.position.set(x, y, z); b.material = m;
    return b;
  };

  part('wd_carBody',   1.78, 0.62, 4.15,  0,    0.62,  0,     paintM);
  part('wd_carBonnet', 1.70, 0.15, 1.32,  0,    1.00, -1.28,  paintM).rotation.x = -0.055;
  part('wd_carBoot',   1.70, 0.13, 0.92,  0,    1.00,  1.58,  paintM);
  part('wd_carCabin',  1.62, 0.46, 1.92,  0,    1.15,  0.10,  paintM);
  part('wd_carRoof',   1.46, 0.09, 1.30,  0,    1.42,  0.12,  paintM);
  part('wd_carScreen', 1.50, 0.52, 0.06,  0,    1.22, -0.88,  glassM).rotation.x =  0.44;
  part('wd_carRear',   1.48, 0.46, 0.06,  0,    1.22,  1.04,  glassM).rotation.x = -0.40;
  for (const sx of [-1, 1]) {
    part('wd_carSideWin' + sx, 0.05, 0.34, 1.56, sx * 0.815, 1.26, 0.10, glassM);
  }
  // bumpers and grille
  part('wd_carBumperF', 1.82, 0.20, 0.20, 0, 0.46, -2.10, chromeM);
  part('wd_carBumperR', 1.82, 0.20, 0.20, 0, 0.46,  2.10, chromeM);
  part('wd_carGrille',  1.34, 0.26, 0.06, 0, 0.80, -2.11, trimM);
  for (let g = 0; g < 4; g++) {
    part('wd_carGrilleBar' + g, 1.28, 0.025, 0.04, 0, 0.70 + g * 0.07, -2.14, chromeM);
  }
  // lamps
  const lampM = mat('wd_carLampM');
  lampM.diffuseColor  = new BABYLON.Color3(0.06, 0.055, 0.04);
  lampM.emissiveColor = new BABYLON.Color3(0.16, 0.125, 0.055);
  for (const sx of [-1, 1]) {
    part('wd_carHeadlamp' + sx, 0.36, 0.17, 0.06, sx * 0.62, 0.92, -2.10, lampM);
  }
  // wing mirrors
  for (const sx of [-1, 1]) {
    part('wd_carMirrorStalk' + sx, 0.10, 0.04, 0.05, sx * 0.90, 1.13, -0.72, trimM);
    part('wd_carMirror' + sx, 0.16, 0.10, 0.07, sx * 0.97, 1.15, -0.74, paintM);
  }
  // plate and exhaust
  const plateM = mat('wd_carPlateM');
  plateM.diffuseColor  = new BABYLON.Color3(0.14, 0.14, 0.13);
  plateM.emissiveColor = new BABYLON.Color3(0.055, 0.055, 0.05);
  part('wd_carPlate', 0.42, 0.12, 0.03, 0, 0.56, -2.13, plateM);
  const exhaust = BABYLON.MeshBuilder.CreateCylinder('wd_carExhaust',
    {diameter: 0.09, height: 0.22, tessellation: 10}, scene);
  exhaust.parent = carNode; exhaust.position.set(-0.55, 0.34, 2.12);
  exhaust.rotation.x = Math.PI / 2; exhaust.material = chromeM;

  // wheels with hub caps
  for (const [wx, wz] of [[-0.88,-1.32],[0.88,-1.32],[-0.88,1.32],[0.88,1.32]]) {
    const tyre = BABYLON.MeshBuilder.CreateCylinder('wd_carWheel' + wx + '_' + wz,
      {diameter:0.70, height:0.24, tessellation:18}, scene);
    tyre.parent = carNode; tyre.position.set(wx, 0.35, wz); tyre.rotation.z = Math.PI / 2;
    tyre.material = trimM;
    const hub = BABYLON.MeshBuilder.CreateCylinder('wd_carHub' + wx + '_' + wz,
      {diameter:0.34, height:0.26, tessellation:14}, scene);
    hub.parent = carNode; hub.position.set(wx, 0.35, wz); hub.rotation.z = Math.PI / 2;
    hub.material = chromeM;
  }

  // hazard relay still ticking over on a dying battery
  const hazM = mat('wd_carHazM');
  hazM.diffuseColor  = new BABYLON.Color3(0.10, 0.02, 0.01);
  hazM.emissiveColor = new BABYLON.Color3(0.85, 0.20, 0.06);
  for (const sx of [-1, 1]) {
    part('wd_carHaz' + sx, 0.13, 0.10, 0.05, sx * 0.80, 0.70, -2.12, hazM);
  }
  const hazLight = new BABYLON.PointLight('wd_hazL', new BABYLON.Vector3(carX, 0.75, carZ - 2.1), scene);
  hazLight.diffuse = new BABYLON.Color3(1.0, 0.34, 0.12);
  hazLight.intensity = 0.0; hazLight.range = 6.0;

  let hazT = Math.random() * 4;
  scene.registerBeforeRender(() => {
    hazT += engine.getDeltaTime() * 0.001;
    const on = (hazT % 1.35) < 0.42;
    hazM.emissiveColor.set(on ? 0.95 : 0.10, on ? 0.26 : 0.02, on ? 0.07 : 0.01);
    hazLight.intensity = on ? 0.85 : 0.0;
  });

  // ── smoke out of the bonnet ────────────────────────────────────────────────
  // Emitter parented to the car so it stays put on the bonnet whatever the car's
  // angle. Grey and drifting, because the engine is done.
  const vent = BABYLON.MeshBuilder.CreateBox('wd_smokeVent', {width:0.34, height:0.02, depth:0.34}, scene);
  vent.parent = carNode; vent.position.set(0, 1.06, -1.30);
  vent.isVisible = false; vent.isPickable = false;

  const smoke = new BABYLON.ParticleSystem('wd_bonnetSmoke', 150, scene);
  smoke.particleTexture = dotTex();
  smoke.emitter = vent;
  smoke.minEmitBox = new BABYLON.Vector3(-0.14, 0, -0.14);
  smoke.maxEmitBox = new BABYLON.Vector3(0.14, 0, 0.14);
  smoke.color1    = new BABYLON.Color4(0.32, 0.32, 0.35, 0.15);
  smoke.color2    = new BABYLON.Color4(0.19, 0.19, 0.22, 0.10);
  smoke.colorDead = new BABYLON.Color4(0.20, 0.20, 0.22, 0.0);
  smoke.minSize = 0.16; smoke.maxSize = 0.62;
  smoke.minLifeTime = 1.5; smoke.maxLifeTime = 3.0;
  smoke.emitRate = 10;
  smoke.direction1 = new BABYLON.Vector3(-0.22, 0.55, -0.22);
  smoke.direction2 = new BABYLON.Vector3(0.22, 1.05, 0.22);
  smoke.minAngularSpeed = -0.6; smoke.maxAngularSpeed = 0.6;
  smoke.gravity = new BABYLON.Vector3(0.06, 0.16, 0.02);
  smoke.blendMode = BABYLON.ParticleSystem.BLENDMODE_ONEONE;   // additive, so it reads against the dark
  smoke.start();

  // the heat under the bonnet, so the smoke reads as coming from something hot
  const bonnetGlow = new BABYLON.PointLight('wd_bonnetL',
    new BABYLON.Vector3(carX + 0.26, 0.98, carZ - 1.22), scene);
  bonnetGlow.diffuse = new BABYLON.Color3(1.0, 0.42, 0.14);
  bonnetGlow.intensity = 0.55; bonnetGlow.range = 3.2;

  // ── the phone torch ────────────────────────────────────────────────────────
  const torch = new BABYLON.SpotLight('wd_torch',
    new BABYLON.Vector3(0, 0.02, 0.1), new BABYLON.Vector3(0, -0.20, 1),
    1.16, 2.0, scene);
  torch.parent = camera;
  torch.diffuse  = new BABYLON.Color3(0.95, 0.91, 0.79);
  torch.specular = new BABYLON.Color3(0.28, 0.26, 0.22);
  torch.intensity = 5.4;
  torch.range = 34;

  // ── the night itself: almost nothing but the torch ─────────────────────────
  const amb = new BABYLON.HemisphericLight('wd_amb', new BABYLON.Vector3(0, 1, 0), scene);
  amb.intensity = 0.24;
  amb.diffuse = new BABYLON.Color3(0.24, 0.30, 0.46);
  amb.groundColor = new BABYLON.Color3(0.06, 0.07, 0.06);

  const moon = new BABYLON.DirectionalLight('wd_moon', new BABYLON.Vector3(-0.35, -1, 0.55), scene);
  moon.diffuse = new BABYLON.Color3(0.46, 0.56, 0.82);
  moon.intensity = 0.55;

  // ── the house at the end of the track ──────────────────────────────────────
  // This is the same building you walk up to in the yard, not a stand-in for it:
  // the exterior's own storey heights, roof pitch, gable ends, window pattern,
  // door, chimney, dormer and porch lamp, moved to the end of the track. The
  // exterior builds it with its front face on z=+9, so everything here is the
  // exterior's coordinate with ZOFF added.
  const FRONT_Z = 20.9;
  const ZOFF    = FRONT_Z - 9;              // exterior front face 9 -> FRONT_Z

  const wallM  = pbr('wd_hWallM',  TEX.plaster_d, TEX.plaster_n, 4, 3, new BABYLON.Color3(0.66, 0.66, 0.58));
  const roofM  = pbr('wd_hRoofM',  TEX.darkwood_d, TEX.darkwood_n, 8, 4, new BABYLON.Color3(0.26, 0.21, 0.17));
  // the roof is nearly black and the night sky behind it is nearly black too, so
  // without a trace of self-colour the pitched roof vanishes and the house reads
  // as a flat-topped block. This only lifts it clear of the sky.
  roofM.emissiveColor = new BABYLON.Color3(0.030, 0.028, 0.034);
  const stoneM = pbr('wd_hStoneM', TEX.mstone_d, TEX.mstone_n, 3, 3, new BABYLON.Color3(0.52, 0.50, 0.45));

  const Y1 = 3.3;                 // top of the ground floor
  const Y2 = 6.5;                 // top of the upper floor
  const Y3 = 8.6;                 // eaves, top of the attic walls
  const RIDGE = 11.6;             // ridge line
  const run = 4.5, rise = RIDGE - Y3;

  const hb = (name, w, h, d, x, y, z, m, rx) => {
    const b = BABYLON.MeshBuilder.CreateBox(name, {width:w, height:h, depth:d}, scene);
    b.position.set(x, y, z + ZOFF);
    if (rx) b.rotation.x = rx;
    b.material = m; b.isPickable = false;
    return b;
  };

  // the two storeys of wall, then the attic storey on top of them
  hb('wd_hBody',  14, Y2, 9, 0, Y2 / 2, 13.5, wallM);
  hb('wd_hAttic', 14, Y3 - Y2, 9, 0, Y2 + (Y3 - Y2) / 2, 13.5, wallM);

  // stone plinth, string course at the floor line, eaves band
  hb('wd_hPlinth', 14.4, 0.5,  9.4, 0, 0.25, 13.5, stoneM);
  hb('wd_hBand',   14.3, 0.24, 9.3, 0, Y1,   13.5, stoneM);
  hb('wd_hFascia', 14.6, 0.26, 9.6, 0, Y3,   13.5, stoneM);

  // pitched roof, ridge along X, so from the track you see the front slope
  const slopeLen = Math.sqrt(run * run + rise * rise);
  const pitch = Math.atan2(rise, run);
  for (const s of [-1, 1]) {
    hb('wd_hRoof' + s, 15.4, 0.28, slopeLen + 0.55, 0, Y3 + rise / 2, 13.5 + s * (run / 2), roofM, s * pitch);
  }

  // gable ends closing the triangle over each flank
  for (const s of [-1, 1]) {
    const gx = s * 7.0;
    const vd = new BABYLON.VertexData();
    vd.positions = [gx, Y3, 9,  gx, Y3, 18,  gx, RIDGE, 13.5];
    vd.indices = [0, 1, 2];
    vd.normals = [s, 0, 0, s, 0, 0, s, 0, 0];
    const g = new BABYLON.Mesh('wd_hGable' + s, scene);
    vd.applyToMesh(g);
    g.position.z = ZOFF;
    g.material = wallM;
    g.isPickable = false;
  }

  // the front door: the same framed, panelled leaf as the one you open in the
  // yard, built here without registering it as a door
  (function houseDoor() {
    const dw = 1.35, dh = 2.5;
    const node = new BABYLON.TransformNode('wd_hDoorNode', scene);
    node.position.set(0, 0, 9 + ZOFF); node.rotation.y = Math.PI;
    const frameM = mat('wd_hDoorFrameM');
    frameM.diffuseColor = new BABYLON.Color3(0.11, 0.075, 0.045);
    frameM.specularColor = new BABYLON.Color3(0.02, 0.02, 0.02);
    for (const side of [-1, 1]) {
      const jm = BABYLON.MeshBuilder.CreateBox('wd_hDoorJamb' + side, {width:0.12, height:dh + 0.24, depth:0.2}, scene);
      jm.parent = node; jm.position.set(side * (dw / 2 + 0.06), (dh + 0.24) / 2, 0); jm.material = frameM;
      jm.isPickable = false;
    }
    const lintel = BABYLON.MeshBuilder.CreateBox('wd_hDoorLintel', {width:dw + 0.36, height:0.14, depth:0.2}, scene);
    lintel.parent = node; lintel.position.set(0, dh + 0.17, 0); lintel.material = frameM; lintel.isPickable = false;
    const pw = dw - 0.09, ph = dh - 0.08;
    const panel = BABYLON.MeshBuilder.CreateBox('wd_hDoorPanel', {width:pw, height:ph, depth:0.055}, scene);
    panel.parent = node; panel.position.set(0, ph / 2 + 0.05, 0);
    const doorM = mat('wd_hDoorM');
    doorM.diffuseColor = new BABYLON.Color3(0.16, 0.105, 0.06);
    doorM.specularColor = new BABYLON.Color3(0.04, 0.04, 0.05);
    doorM.specularPower = 24;
    panel.material = doorM; panel.isPickable = false;
    const insetM = mat('wd_hDoorInsetM');
    insetM.diffuseColor = new BABYLON.Color3(0.125, 0.08, 0.045);
    insetM.specularColor = new BABYLON.Color3(0.02, 0.02, 0.02);
    [[ph * 0.17, ph * 0.34], [-ph * 0.25, ph * 0.40]].forEach(([cy, ch], k) => {
      for (const sg of [1, -1]) {
        const q = BABYLON.MeshBuilder.CreateBox('wd_hDoorInset' + k + (sg > 0 ? 'f' : 'b'),
          {width:pw - 0.18, height:ch, depth:0.014}, scene);
        q.parent = panel; q.position.set(0, cy, sg * 0.033); q.material = insetM; q.isPickable = false;
      }
    });
    const knobM = mat('wd_hDoorKnobM');
    knobM.diffuseColor = new BABYLON.Color3(0.32, 0.24, 0.12);
    knobM.specularColor = new BABYLON.Color3(0.5, 0.42, 0.28);
    knobM.specularPower = 48;
    for (const sg of [1, -1]) {
      const k = BABYLON.MeshBuilder.CreateSphere('wd_hDoorKnob' + sg, {diameter:0.07}, scene);
      k.parent = panel; k.position.set(pw / 2 - 0.11, 1.02 - (0.05 + ph / 2), sg * 0.055);
      k.material = knobM; k.isPickable = false;
    }
  })();

  // stone step under the door
  hb('wd_hStep', 2.6, 0.18, 0.9, 0, 0.09, 8.45, stoneM);

  // Windows: the exterior's whole set, in the exterior's own places and sizes, so
  // the house the player walks up to is the house they walk into. They used to be
  // five 1m panes at glow 0.07, which is dark glass on a dark wall at twenty metres
  // in fog, and the house read as a windowless block.
  // The player never gets closer than nineteen metres to this house: past that the
  // scene hands over to the yard. So these panes are lit harder than the yard's,
  // or the fog eats them and the house reads as a windowless block.
  const FACADE = { glow: 0.72, deep: 0.035 };
  const FLANK = { deep: 0.035 };
  // the glass root sits 6cm in front of the wall face (20.90): at 22mm behind it, as it was,
  // the wall won the depth test from any angle but head-on and the panes vanished
  // the moment you turned
  const WZ = FRONT_Z - 0.06;
  makeWindow('wd_hWin1', -4.2, 4.9, WZ, Math.PI, 1, 1, FACADE);
  makeWindow('wd_hWin2',  4.2, 4.9, WZ, Math.PI, 1, 1, FACADE);
  makeWindow('wd_hWin3', -4.2, 1.9, WZ, Math.PI, 1, 1, FACADE);
  makeWindow('wd_hWin4',  4.2, 1.9, WZ, Math.PI, 1, 1, FACADE);
  makeWindow('wd_hWin5',  0,   7.5, WZ, Math.PI, 1, 1, FACADE);
  // and the sides and the back, so it is not windowless from anywhere round it
  makeWindow('wd_hWinW1', -7.04, 4.9, 11.6 + ZOFF, Math.PI/2, 1, 1, FLANK);
  makeWindow('wd_hWinW2', -7.04, 1.9, 11.6 + ZOFF, Math.PI/2, 1, 1, FLANK);
  makeWindow('wd_hWinW3', -7.04, 4.9, 15.4 + ZOFF, Math.PI/2, 1, 1, FLANK);
  makeWindow('wd_hWinW4', -7.04, 1.9, 15.4 + ZOFF, Math.PI/2, 1, 1, FLANK);
  makeWindow('wd_hWinE1',  7.04, 4.9, 11.6 + ZOFF, -Math.PI/2, 1, 1, FLANK);
  makeWindow('wd_hWinE2',  7.04, 1.9, 11.6 + ZOFF, -Math.PI/2, 1, 1, FLANK);
  makeWindow('wd_hWinE3',  7.04, 4.9, 15.4 + ZOFF, -Math.PI/2, 1, 1, FLANK);
  makeWindow('wd_hWinB1', -4.0, 4.9, 18.04 + ZOFF, 0, 1, 1, FLANK);
  makeWindow('wd_hWinB2',  1.6, 4.9, 18.04 + ZOFF, 0, 1, 1, FLANK);
  makeWindow('wd_hWinB3', -4.0, 1.9, 18.04 + ZOFF, 0, 1, 1, FLANK);

  // Fog at nineteen metres is two thirds of the way to the fog colour, and at thirty
  // it is nine tenths, so a pane lit at any sane level disappeared into the wall.
  // The panes ignore the fog, the way a lamp does, and the house gets its windows
  // back without lifting the woods.
  ['wd_hWin1','wd_hWin2','wd_hWin3','wd_hWin4','wd_hWin5'].forEach(n => {
    const g = scene.getMeshByName(n + '_glass');
    if (g && g.material) g.material.fogEnabled = false;
    // the frame reads too, not just the pane: a dark architrave at twenty metres
    // through fog is nothing at all, and the window needs its shape
    scene.meshes.forEach(m => {
      if (m.name.indexOf(n + '_') !== 0) return;
      if (m.material){
        m.material.fogEnabled = false;
        if (m.material.diffuseColor && m.name.indexOf('_glass') < 0){
          // The frames only need to hold their shape at twenty metres. Pale wood
          // under the porch lamp read as a glowing pane, which is what made the
          // whole facade look too bright.
          m.material.diffuseColor = new BABYLON.Color3(0.225, 0.172, 0.112);
          m.material.emissiveColor = new BABYLON.Color3(0.030, 0.023, 0.015);
        }
      }
    });
  });

  // the one lit window: upper right, the same one that is lit in the yard, and the
  // same size as the one there
  const litM = emitM('wd_hLitM', 0.92, 0.66, 0.30, 0.75);
  const lit = BABYLON.MeshBuilder.CreatePlane('wd_hLit', {width:0.95, height:1.55}, scene);
  lit.material = litM; lit.position.set(4.2, 4.9, 8.97 + ZOFF); lit.rotation.y = Math.PI;
  lit.isPickable = false;
  litM.fogEnabled = false;

  // dormer on the front slope, so the attic reads as a room up there
  hb('wd_hDormer', 1.75, 1.75, 1.55, 0, 9.75, 10.65, wallM);
  makeWindow('wd_hWD1', 0, 9.85, 9.80 + ZOFF, Math.PI, 1, 1, FLANK);
  for (const s of [-1, 1]) {
    hb('wd_hDroof' + s, 2.05, 0.14, 1.05, 0, 10.83, 10.65 + s * 0.38, roofM, s * 0.62);
  }
  hb('wd_hDgable', 2.0, 0.1, 0.12, 0, 10.63, 9.93, stoneM);

  // chimney and pots, breaking the roofline on the right
  hb('wd_hChimney', 1.25, 5.6, 1.05, 4.4, 9.2, 14.2, stoneM);
  hb('wd_hChimCap', 1.5, 0.16, 1.3, 4.4, 12.05, 14.2, stoneM);
  for (let i = 0; i < 3; i++) {
    const pot = BABYLON.MeshBuilder.CreateCylinder('wd_hPot' + i,
      {height:0.62, diameterTop:0.22, diameterBottom:0.26, tessellation:8, cap:BABYLON.Mesh.NO_CAP}, scene);
    pot.material = stoneM;
    pot.position.set(4.1 + i * 0.32, 12.4, 14.2 + ZOFF);
    pot.isPickable = false;
  }

  // the porch lamp over the door: the light you are walking toward
  const porchM = emitM('wd_hLampM', 0.95, 0.72, 0.35, 0.9);
  const lamp = BABYLON.MeshBuilder.CreateSphere('wd_hLamp', {diameter:0.22, segments:8}, scene);
  lamp.material = porchM; lamp.position.set(0, 3.1, 8.75 + ZOFF); lamp.isPickable = false;

  const houseGlow = new BABYLON.PointLight('wd_hLampL', new BABYLON.Vector3(0, 3.0, 8.6 + ZOFF), scene);
  houseGlow.diffuse = new BABYLON.Color3(1.0, 0.72, 0.36);
  houseGlow.intensity = 3.2;
  houseGlow.range = 20;

  let flick = 0;
  scene.registerBeforeRender(() => {
    flick += engine.getDeltaTime() * 0.001;
    const f = 1 + Math.sin(flick * 1.7) * 0.07 + Math.sin(flick * 5.1) * 0.025;
    houseGlow.intensity = 3.2 * f;
    porchM.emissiveColor.set(0.95 * f * 0.9, 0.72 * f * 0.9, 0.35 * f * 0.9);
    litM.emissiveColor.set(0.92 * f * 0.75, 0.66 * f * 0.75, 0.30 * f * 0.75);
  });

  // ── rain ───────────────────────────────────────────────────────────────────
  const rain = new BABYLON.ParticleSystem('wd_rain', 260, scene);
  rain.particleTexture = dotTex();
  rain.emitter = new BABYLON.Vector3(0, 16, -16);
  rain.minEmitBox = new BABYLON.Vector3(-14, 0, -28);
  rain.maxEmitBox = new BABYLON.Vector3(14, 0, 28);
  rain.color1 = new BABYLON.Color4(0.55, 0.62, 0.78, 0.42);
  rain.color2 = new BABYLON.Color4(0.38, 0.44, 0.60, 0.32);
  rain.colorDead = new BABYLON.Color4(0, 0, 0, 0);
  rain.minSize = 0.03; rain.maxSize = 0.06;
  rain.minLifeTime = 0.7; rain.maxLifeTime = 1.2;
  rain.emitRate = 320;
  rain.direction1 = new BABYLON.Vector3(-0.4, -14, -0.4);
  rain.direction2 = new BABYLON.Vector3(0.4, -20, 0.4);
  rain.gravity = new BABYLON.Vector3(0, -9, 0);
  rain.start();

  // ── lightning, so the thunder later has something to answer ────────────────
  let flash = 0, nextFlash = 5 + Math.random() * 7;
  scene.registerBeforeRender(() => {
    const dt = Math.min(0.05, engine.getDeltaTime() * 0.001);
    nextFlash -= dt;
    if (nextFlash <= 0) { flash = 1; nextFlash = 9 + Math.random() * 12; }
    if (flash > 0) {
      flash = Math.max(0, flash - dt * 3.0);
      const k = flash * flash;
      amb.intensity  = 0.24 + k * 2.6;
      moon.intensity = 0.55 + k * 2.2;
      if (flash === 0) { amb.intensity = 0.24; moon.intensity = 0.55; }
    }
  });

  // ── walking ────────────────────────────────────────────────────────────────
  const WALK = 5.2;
  const keys = Object.create(null);
  const onKeyDown = e => { keys[e.key.toLowerCase()] = true; };
  const onKeyUp   = e => { keys[e.key.toLowerCase()] = false; };
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  // touch stick, same idiom as the yard, so this plays on a phone
  const isTouch = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window;
  const stick = { x: 0, y: 0, active: false, id: null };
  let padEl = null, knobEl = null;

  if (isTouch) {
    padEl = document.createElement('div');
    padEl.id = 'wd-stick';
    padEl.style.cssText = [
      'position:fixed', 'left:18px', 'bottom:calc(18px + env(safe-area-inset-bottom))',
      'width:124px', 'height:124px', 'border-radius:50%',
      'background:rgba(14,16,20,0.40)', 'border:2px solid rgba(170,186,210,0.40)',
      'z-index:9998', 'touch-action:none', 'user-select:none', '-webkit-user-select:none',
      '-webkit-tap-highlight-color:transparent',
      'display:flex', 'align-items:center', 'justify-content:center'
    ].join(';');
    knobEl = document.createElement('div');
    knobEl.style.cssText = [
      'width:56px', 'height:56px', 'border-radius:50%',
      'background:rgba(198,214,238,0.52)', 'border:2px solid rgba(222,234,250,0.70)',
      'pointer-events:none'
    ].join(';');
    padEl.appendChild(knobEl);
    document.body.appendChild(padEl);

    const R = 42;
    const setFrom = (cx, cy) => {
      const r = padEl.getBoundingClientRect();
      let dx = cx - (r.left + r.width / 2);
      let dy = cy - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy);
      if (d > R) { dx = dx / d * R; dy = dy / d * R; }
      stick.x = dx / R;
      stick.y = -dy / R;
      knobEl.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    };
    padEl.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation();
      stick.active = true; stick.id = e.pointerId;
      try { padEl.setPointerCapture(e.pointerId); } catch (err) {}
      setFrom(e.clientX, e.clientY);
    });
    padEl.addEventListener('pointermove', e => {
      if (!stick.active || e.pointerId !== stick.id) return;
      e.preventDefault(); e.stopPropagation();
      setFrom(e.clientX, e.clientY);
    });
    const release = e => {
      if (e.pointerId !== stick.id) return;
      stick.active = false; stick.id = null; stick.x = 0; stick.y = 0;
      knobEl.style.transform = 'translate(0px,0px)';
    };
    padEl.addEventListener('pointerup', release);
    padEl.addEventListener('pointercancel', release);
  }

  // leaving must take the stick and the key handlers with it, or they leak into
  // every room after this one
  scene.onDisposeObservable.add(() => {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    if (padEl && padEl.parentNode) padEl.parentNode.removeChild(padEl);
  });

  let leaving = false;
  scene.registerBeforeRender(() => {
    if (state && state.activeModal) return;
    const dt = Math.min(0.05, engine.getDeltaTime() * 0.001);
    let mx = 0, mz = 0;
    if (keys['w'] || keys['arrowup'])    mz += 1;
    if (keys['s'] || keys['arrowdown'])  mz -= 1;
    if (keys['a'] || keys['arrowleft'])  mx -= 1;
    if (keys['d'] || keys['arrowright']) mx += 1;
    mx += stick.x; mz += stick.y;

    const raw = Math.hypot(mx, mz);
    if (raw >= 0.02) {
      const mag = Math.min(1, raw);
      mx = mx / raw * mag; mz = mz / raw * mag;
      const fx = Math.sin(camYaw), fz = Math.cos(camYaw);
      const rx = fz, rz = -fx;
      let nx = camera.position.x + (fx * mz + rx * mx) * WALK * dt;
      let nz = camera.position.z + (fz * mz + rz * mx) * WALK * dt;
      nx = Math.max(-5.0, Math.min(5.0, nx));
      nz = Math.max(-38.0, Math.min(1.8, nz));
      camera.position.x = nx;
      camera.position.z = nz;
      applyRot();
    }

    // out of the trees and into the yard: the handover happens at the treeline,
    // with the house ahead, so the cut lands where the woods end rather than at
    // an invisible wall.
    // This must NOT call transitionToRoom from inside the render loop: doing so
    // disposes the scene Babylon is currently rendering and throws internally,
    // which left the yard black. Hand it to the next tick instead.
    if (!leaving && camera.position.z > 1.2) {
      leaving = true;
      setTimeout(() => transitionToRoom('exterior'), 60);
    }
  });
}
