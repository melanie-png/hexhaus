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
  const path = BABYLON.MeshBuilder.CreateGround('wd_path', {width:3.4, height:64, subdivisions:8}, scene);
  path.material = pathM;
  path.position.set(0, 0.010, -18);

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
    const z = -44 + rnd() * 56;
    // the trees pull back over the last stretch, so the house shows ahead
    if (z > 0) x = side * (7.0 + rnd() * 10.5);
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
  // This used to be a single glowing plane hanging in mid-air at the end of the
  // path, which read as a shape rather than a destination: you walked at a
  // rectangle and were moved into the yard. The track now ends at the house
  // itself, seen through the last of the trees and the fog, so the walk has
  // somewhere to arrive.
  const wallM = mat('wd_houseWallM');
  wallM.diffuseColor  = new BABYLON.Color3(0.052, 0.049, 0.045);
  wallM.specularColor = new BABYLON.Color3(0.03, 0.03, 0.03);
  const roofM = mat('wd_houseRoofM');
  roofM.diffuseColor  = new BABYLON.Color3(0.026, 0.028, 0.032);
  roofM.specularColor = new BABYLON.Color3(0.05, 0.05, 0.055);
  roofM.specularPower = 40;
  const trimM2 = mat('wd_houseTrimM');
  trimM2.diffuseColor  = new BABYLON.Color3(0.018, 0.018, 0.020);
  trimM2.specularColor = new BABYLON.Color3(0.03, 0.03, 0.03);
  const stoneM = mat('wd_houseStoneM');
  stoneM.diffuseColor  = new BABYLON.Color3(0.040, 0.040, 0.038);
  stoneM.specularColor = new BABYLON.Color3(0.02, 0.02, 0.02);

  // two rooms are lit, the rest are dark: a house with someone in it
  const litM = mat('wd_houseLitM');
  litM.diffuseColor  = new BABYLON.Color3(0.09, 0.06, 0.02);
  litM.emissiveColor = new BABYLON.Color3(0.70, 0.46, 0.17);
  const darkWinM = mat('wd_houseDarkWinM');
  darkWinM.diffuseColor  = new BABYLON.Color3(0.012, 0.014, 0.018);
  darkWinM.emissiveColor = new BABYLON.Color3(0.010, 0.012, 0.017);

  const FRONT = 13.6;          // the face the player walks toward
  const DEPTH = 6.0;
  const CZ    = FRONT + DEPTH / 2;
  const HX    = 4.0;           // half width
  const EAVE  = 4.15;          // wall height
  const RIDGE = 6.60;

  const hb = (name, w, h, d, x, y, z, m) => {
    const b = BABYLON.MeshBuilder.CreateBox(name, {width: w, height: h, depth: d}, scene);
    b.position.set(x, y, z); b.material = m; b.isPickable = false;
    return b;
  };

  hb('wd_houseBody', HX * 2, EAVE, DEPTH, 0, EAVE / 2, CZ, wallM);

  // gable roof: two slabs meeting at the ridge, ridge running front to back
  const slopeL = Math.hypot(HX + 0.35, RIDGE - EAVE);
  const slopeA = Math.atan2(RIDGE - EAVE, HX + 0.35);
  const midX   = (HX + 0.35) / 2;
  const midY   = (EAVE + RIDGE) / 2;
  for (const sgn of [-1, 1]) {
    const slab = hb('wd_houseRoof' + sgn, slopeL, 0.16, DEPTH + 0.5,
      sgn * midX, midY, CZ, roofM);
    slab.rotation.z = -sgn * slopeA;
  }
  hb('wd_houseRidge', 0.26, 0.15, DEPTH + 0.5, 0, RIDGE + 0.05, CZ, roofM);
  // gable ends: an exact triangle closing the void under the two roof slabs
  for (const [gz, tag] of [[FRONT - 0.02, 'F'], [FRONT + DEPTH + 0.02, 'B']]) {
    const gable = new BABYLON.Mesh('wd_houseGable' + tag, scene);
    const vd = new BABYLON.VertexData();
    vd.positions = [-HX, EAVE, gz,  HX, EAVE, gz,  0, RIDGE, gz];
    vd.indices   = [0, 1, 2];
    vd.normals   = [];
    BABYLON.VertexData.ComputeNormals(vd.positions, vd.indices, vd.normals);
    vd.applyToMesh(gable);
    gable.material = wallM;
    gable.isPickable = false;
  }

  hb('wd_houseChimney', 0.72, 1.7, 0.72, -2.55, RIDGE - 0.35, CZ + 1.4, stoneM);
  hb('wd_houseChimneyCap', 0.86, 0.12, 0.86, -2.55, RIDGE + 0.52, CZ + 1.4, stoneM);

  // front face: door, steps, and four windows, two of them lit
  const WZ = FRONT - 0.03;
  hb('wd_houseStep', 2.0, 0.10, 1.1, -1.55, 0.05, FRONT - 0.55, stoneM);
  hb('wd_houseDoor', 1.02, 2.10, 0.10, -1.55, 1.05, WZ, trimM2);
  hb('wd_houseDoorHead', 1.30, 0.16, 0.14, -1.55, 2.18, WZ, stoneM);
  hb('wd_houseLampArm', 0.10, 0.10, 0.36, -0.72, 2.62, WZ - 0.12, trimM2);

  function houseWindow(name, cx, cy, w, h, m) {
    hb(name, w, h, 0.06, cx, cy, WZ, m);
    hb(name + 'FrameT', w + 0.16, 0.09, 0.10, cx, cy + h / 2 + 0.04, WZ, trimM2);
    hb(name + 'FrameB', w + 0.16, 0.09, 0.10, cx, cy - h / 2 - 0.04, WZ, trimM2);
    hb(name + 'FrameL', 0.09, h, 0.10, cx - w / 2 - 0.04, cy, WZ, trimM2);
    hb(name + 'FrameR', 0.09, h, 0.10, cx + w / 2 + 0.04, cy, WZ, trimM2);
    hb(name + 'MullV', 0.05, h, 0.08, cx, cy, WZ - 0.02, trimM2);
    hb(name + 'MullH', w, 0.05, 0.08, cx, cy, WZ - 0.02, trimM2);
  }

  houseWindow('wd_houseWinLo', 1.85, 1.45, 1.05, 1.30, litM);      // the room you can see into
  houseWindow('wd_houseWinUpA', -1.55, 3.15, 0.95, 1.15, darkWinM);
  houseWindow('wd_houseWinUpB', 1.85, 3.15, 0.95, 1.15, darkWinM);

  // the porch lamp over the door, and the light it throws down the path
  const porchM = mat('wd_houseLampM');
  porchM.diffuseColor  = new BABYLON.Color3(0.10, 0.07, 0.03);
  porchM.emissiveColor = new BABYLON.Color3(0.95, 0.66, 0.28);
  hb('wd_houseLamp', 0.24, 0.30, 0.24, -0.62, 2.44, WZ - 0.22, porchM);

  const houseGlow = new BABYLON.PointLight('wd_houseGlow',
    new BABYLON.Vector3(0, 2.5, FRONT - 1.1), scene);
  houseGlow.diffuse = new BABYLON.Color3(1.0, 0.78, 0.42);
  houseGlow.intensity = 1.05;
  houseGlow.range = 17;

  // gateposts where the track meets the yard, so the track ends at an entrance
  for (const sgn of [-1, 1]) {
    hb('wd_housePost' + sgn, 0.46, 1.85, 0.46, sgn * 2.85, 0.92, 10.4, stoneM);
    hb('wd_housePostCap' + sgn, 0.60, 0.14, 0.60, sgn * 2.85, 1.92, 10.4, stoneM);
  }

  let flick = 0;
  scene.registerBeforeRender(() => {
    flick += engine.getDeltaTime() * 0.001;
    const f = 1 + Math.sin(flick * 1.7) * 0.10 + Math.sin(flick * 5.1) * 0.035;
    houseGlow.intensity = 1.05 * f;
    litM.emissiveColor.set(0.70 * f, 0.46 * f, 0.17 * f);
    porchM.emissiveColor.set(0.95 * f, 0.66 * f, 0.28 * f);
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
