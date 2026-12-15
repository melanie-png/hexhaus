function buildExterior(){
  // ── THE APPROACH ───────────────────────────────────────────────────────────
  // Night, outside. You arrive on the path, the house sits at +Z, the door
  // leads into the entrance hall. Rooms look toward +Z at camYaw = PI.
  const W=30, D=26, H=9;

  // The yard is the same night as the woods, not a brighter one. Mel wants the
  // outside between the track and the house to stay as dark as the trees, so the
  // clear colour, the fog and every fill light here are set to the woods' values.
  scene.clearColor = new BABYLON.Color4(0.008, 0.012, 0.020, 1);
  scene.fogMode    = BABYLON.Scene.FOGMODE_EXP2;
  scene.fogColor   = new BABYLON.Color3(0.020, 0.028, 0.040);
  scene.fogDensity = 0.034;

  // ── the night sky: a gradient dome with a starfield and a moon ─────────────
  const SKYW = 2048, SKYH = 1024;
  const skyTex = new BABYLON.DynamicTexture('ext_skyTex', {width:SKYW, height:SKYH}, scene, false);
  const sc2 = skyTex.getContext();
  const grad = sc2.createLinearGradient(0, 0, 0, SKYH);
  grad.addColorStop(0.00, '#04060d');
  grad.addColorStop(0.35, '#070c18');
  grad.addColorStop(0.62, '#0d1728');
  grad.addColorStop(0.82, '#1a2a42');
  grad.addColorStop(0.94, '#2c3f57');
  grad.addColorStop(1.00, '#3d4e63');
  sc2.fillStyle = grad; sc2.fillRect(0, 0, SKYW, SKYH);

  // a faint band of denser sky across the upper half
  const band = sc2.createLinearGradient(0, 120, 0, 520);
  band.addColorStop(0, 'rgba(120,140,190,0)');
  band.addColorStop(0.5, 'rgba(120,140,190,0.055)');
  band.addColorStop(1, 'rgba(120,140,190,0)');
  sc2.fillStyle = band; sc2.fillRect(0, 120, SKYW, 400);

  // stars, concentrated overhead and thinning toward the horizon
  for (let i = 0; i < 2200; i++) {
    const y = Math.pow(Math.random(), 1.25) * (SKYH * 0.58);
    const x = Math.random() * SKYW;
    const bright = Math.random();
    const r = bright > 0.96 ? (1.6 + Math.random() * 1.4) : (0.35 + Math.random() * 1.0);
    const a = (0.30 + Math.random() * 0.70) * (1 - y / (SKYH * 0.72));
    const warm = Math.random() > 0.82;
    sc2.fillStyle = warm
      ? 'rgba(255,' + Math.floor(226 + Math.random() * 24) + ',' + Math.floor(190 + Math.random() * 40) + ',' + a.toFixed(3) + ')'
      : 'rgba(' + Math.floor(198 + Math.random() * 57) + ',' + Math.floor(212 + Math.random() * 43) + ',255,' + a.toFixed(3) + ')';
    sc2.beginPath(); sc2.arc(x, y, r, 0, Math.PI * 2); sc2.fill();
  }

  // the moon: a disc with a soft halo
  const MX = SKYW * 0.70, MY = SKYH * 0.13, MR = 30;
  const halo = sc2.createRadialGradient(MX, MY, MR * 0.6, MX, MY, MR * 7);
  halo.addColorStop(0.00, 'rgba(226,236,255,0.55)');
  halo.addColorStop(0.18, 'rgba(200,218,255,0.20)');
  halo.addColorStop(0.55, 'rgba(170,195,245,0.06)');
  halo.addColorStop(1.00, 'rgba(150,180,240,0)');
  sc2.fillStyle = halo; sc2.beginPath(); sc2.arc(MX, MY, MR * 7, 0, Math.PI * 2); sc2.fill();
  const disc = sc2.createRadialGradient(MX - MR * 0.3, MY - MR * 0.3, MR * 0.1, MX, MY, MR);
  disc.addColorStop(0.00, '#ffffff');
  disc.addColorStop(0.70, '#f2f6ff');
  disc.addColorStop(1.00, '#cfdcf2');
  sc2.fillStyle = disc; sc2.beginPath(); sc2.arc(MX, MY, MR, 0, Math.PI * 2); sc2.fill();
  skyTex.update();

  const skyMat = mat('ext_skyM');
  skyMat.diffuseTexture = skyTex;
  skyMat.emissiveTexture = skyTex;
  skyMat.diffuseColor = new BABYLON.Color3(0, 0, 0);
  skyMat.specularColor = new BABYLON.Color3(0, 0, 0);
  skyMat.disableLighting = true;
  skyMat.backFaceCulling = false;
  skyMat.fogEnabled = false;
  // The dome is drawn with no lighting, so its brightness is the emissive tint
  // alone. At full white it lit the yard like an overcast afternoon and broke the
  // step out of the woods; the gradient, stars and moon are untouched, only dimmed.
  skyMat.emissiveColor = new BABYLON.Color3(0.09, 0.10, 0.14);

  const skyDome = BABYLON.MeshBuilder.CreateSphere('ext_sky', {diameter: 480, segments: 32, sideOrientation: BABYLON.Mesh.BACKSIDE}, scene);
  skyDome.material = skyMat;
  skyDome.infiniteDistance = true;
  skyDome.isPickable = false;
  skyDome.applyFog = false;

  // Ground and path use a seamless procedural texture. The photo rock texture
  // repeated every few metres and its strata showed at every wrap, which read
  // as grey bands across the floor.
  function seamlessTex(name, base, blobs, seed){
    const S = 1024;
    const dt = new BABYLON.DynamicTexture(name, {width:S, height:S}, scene, true);
    const c = dt.getContext();
    let rnd = seed;
    const nx = () => { rnd = (rnd * 16807) % 2147483647; return rnd / 2147483647; };

    // per-pixel grain: tiles perfectly, has no repeat pattern of its own
    const br = parseInt(base.substr(1,2),16), bg = parseInt(base.substr(3,2),16), bb = parseInt(base.substr(5,2),16);
    const img = c.createImageData(S, S);
    const d = img.data;
    for (let i = 0, p4 = 0; i < S*S; i++, p4 += 4) {
      const n = (nx() - 0.5) * 22;
      d[p4]   = Math.max(0, Math.min(255, br + n));
      d[p4+1] = Math.max(0, Math.min(255, bg + n));
      d[p4+2] = Math.max(0, Math.min(255, bb + n));
      d[p4+3] = 255;
    }
    c.putImageData(img, 0, 0);

    // very faint large-scale variation, drawn with wrap offsets so it tiles
    for (let i = 0; i < blobs; i++) {
      const x = nx() * S, y = nx() * S;
      const r = 90 + nx() * 260;
      const a = 0.012 + nx() * 0.026;
      const light = nx() > 0.5;
      for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
        const g = c.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
        g.addColorStop(0, (light ? 'rgba(255,255,255,' : 'rgba(0,0,0,') + a.toFixed(4) + ')');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = g;
        c.beginPath(); c.arc(x + ox, y + oy, r, 0, Math.PI * 2); c.fill();
      }
    }
    dt.update();
    dt.wrapU = dt.wrapV = BABYLON.Texture.WRAP_ADDRESSMODE;
    dt.updateSamplingMode(BABYLON.Texture.TRILINEAR_SAMPLINGMODE);
    dt.anisotropicFilteringLevel = 16;
    return dt;
  }

  // ?no=rain,trees,leaves,clouds,sky,treeline,bats,path,gate  hides that group,
  // so a visual defect can be traced to the thing producing it.
  const SKIP = new Set((new URLSearchParams(location.search).get('no') || '')
    .split(',').map(t => t.trim()).filter(Boolean));

  const groundM = mat('ext_gndM');
  groundM.diffuseTexture = seamlessTex('ext_gndTex', '#6a6456', 60, 12345);
  groundM.diffuseTexture.uScale = 26; groundM.diffuseTexture.vScale = 26;
  groundM.diffuseColor = new BABYLON.Color3(0.06, 0.065, 0.05);
  groundM.specularColor = new BABYLON.Color3(0.02, 0.02, 0.02);

  const pathM = mat('ext_pathM');
  pathM.diffuseTexture = seamlessTex('ext_pathTex', '#8a8072', 45, 777);
  pathM.diffuseTexture.uScale = 4; pathM.diffuseTexture.vScale = 68;
  pathM.diffuseColor = new BABYLON.Color3(0.10, 0.09, 0.07);
  pathM.specularColor = new BABYLON.Color3(0.05, 0.05, 0.04);

  const wallM = pbr('ext_wallM', TEX.plaster_d, TEX.plaster_n, 4, 3, new BABYLON.Color3(0.66,0.66,0.58));
  const roofM = pbr('ext_roofM', TEX.darkwood_d, TEX.darkwood_n, 8, 4, new BABYLON.Color3(0.26,0.21,0.17));
  const stoneM = pbr('ext_stoneM', TEX.mstone_d, TEX.mstone_n, 3, 3, new BABYLON.Color3(0.52,0.50,0.45));
  const barkM = mat('ext_barkM'); barkM.diffuseColor=new BABYLON.Color3(0.07,0.055,0.045); barkM.specularColor=new BABYLON.Color3(0.01,0.01,0.01);

  // ── ground and path ────────────────────────────────────────────────────────
  const gnd = BABYLON.MeshBuilder.CreateGround('ext_ground',{width:190,height:190,subdivisions:12},scene);
  gnd.material = groundM; gnd.receiveShadows = true;

  const path = BABYLON.MeshBuilder.CreateGround('ext_path',{width:2.6,height:44,subdivisions:4},scene);
  path.material = pathM; path.position.set(0,0.012,-10);

  const rustTex = new BABYLON.DynamicTexture('ext_rustTex', {width:512, height:512}, scene, true);
  const rt = rustTex.getContext();
  rt.fillStyle = '#241a14'; rt.fillRect(0,0,512,512);
  for (let i = 0; i < 900; i++) {
    const x = Math.random()*512, y = Math.random()*512, r = 3 + Math.random()*26;
    const g = rt.createRadialGradient(x, y, 0, x, y, r);
    const warm = Math.random();
    const c = warm > 0.62 ? '150,72,26' : (warm > 0.3 ? '104,52,22' : '38,26,20');
    const a = 0.10 + Math.random()*0.42;
    g.addColorStop(0, 'rgba('+c+','+a.toFixed(2)+')');
    g.addColorStop(1, 'rgba('+c+',0)');
    rt.fillStyle = g; rt.beginPath(); rt.arc(x, y, r, 0, Math.PI*2); rt.fill();
  }
  // pitting
  for (let i = 0; i < 2400; i++) {
    rt.fillStyle = Math.random() > 0.5 ? 'rgba(10,7,5,0.5)' : 'rgba(120,60,24,0.35)';
    rt.fillRect(Math.random()*512, Math.random()*512, 1 + Math.random()*2, 1 + Math.random()*2);
  }
  rustTex.update();
  rustTex.wrapU = rustTex.wrapV = BABYLON.Texture.WRAP_ADDRESSMODE;

  const rustM = mat('ext_rustM');
  rustM.diffuseTexture = rustTex;
  rustM.emissiveColor = new BABYLON.Color3(0.055, 0.030, 0.014);
  rustM.specularColor = new BABYLON.Color3(0.10, 0.075, 0.05);
  rustM.specularPower = 24;

  // ── the house: ground floor, upper floor, attic, under a pitched roof ──────
  // Front face lands on z = +9. Three readable storeys, then a real roof rising
  // to a ridge along X, with gable ends closing each flank.
  const Y1 = 3.3;                 // top of the ground floor
  const Y2 = 6.5;                 // top of the upper floor
  const Y3 = 8.6;                 // eaves, top of the attic walls
  const RIDGE = 11.6;             // ridge line
  const run = 4.5, rise = RIDGE - Y3;

  // the two storeys of wall
  const body = BABYLON.MeshBuilder.CreateBox('ext_body', {width:14, height:Y2, depth:9}, scene);
  body.material = wallM; body.position.set(0, Y2/2, 13.5);

  // attic storey sitting on top of them
  const atticBody = BABYLON.MeshBuilder.CreateBox('ext_attic', {width:14, height:Y3-Y2, depth:9}, scene);
  atticBody.material = wallM; atticBody.position.set(0, Y2 + (Y3-Y2)/2, 13.5);

  // stone string course marking the floor line, and the eaves band
  const stringCourse = BABYLON.MeshBuilder.CreateBox('ext_band', {width:14.3, height:0.24, depth:9.3}, scene);
  stringCourse.material = stoneM; stringCourse.position.set(0, Y1, 13.5);
  const fascia = BABYLON.MeshBuilder.CreateBox('ext_fascia', {width:14.6, height:0.26, depth:9.6}, scene);
  fascia.material = stoneM; fascia.position.set(0, Y3, 13.5);

  // stone plinth so the house sits on the ground
  const plinth = BABYLON.MeshBuilder.CreateBox('ext_plinth',{width:14.4,height:0.5,depth:9.4},scene);
  plinth.material = stoneM; plinth.position.set(0,0.25,13.5);

  // pitched roof: two slopes meeting at a ridge that runs along X
  const slopeLen = Math.sqrt(run*run + rise*rise);
  const pitch = Math.atan2(rise, run);
  for (const s of [-1, 1]) {
    const sl = BABYLON.MeshBuilder.CreateBox('ext_roof'+(s<0?'L':'R'),
      {width:15.4, height:0.28, depth:slopeLen + 0.55}, scene);
    sl.material = roofM;
    sl.position.set(0, Y3 + rise/2, 13.5 + s*(run/2));
    sl.rotation.x = s * pitch;
  }

  // gable ends, closing the triangle over each flank
  for (const s of [-1, 1]) {
    const gx = s * 7.0;
    const vd = new BABYLON.VertexData();
    vd.positions = [gx, Y3, 9,  gx, Y3, 18,  gx, RIDGE, 13.5];
    vd.indices = [0, 1, 2];
    vd.normals = [s, 0, 0, s, 0, 0, s, 0, 0];
    const g = new BABYLON.Mesh('ext_gable'+(s<0?'W':'E'), scene);
    vd.applyToMesh(g);
    g.material = wallM;
    g.backFaceCulling = false;
  }

  // door into the entrance hall
  buildDoor('door_entrance', 0, 9, Math.PI, 1.35, 2.5);

  // stone step and porch light
  const step = BABYLON.MeshBuilder.CreateBox('ext_step',{width:2.6,height:0.18,depth:0.9},scene);
  step.material = stoneM; step.position.set(0,0.09,8.45);
  const lamp = BABYLON.MeshBuilder.CreateSphere('ext_lamp',{diameter:0.22,segments:8},scene);
  lamp.material = emitM('ext_lampM',0.95,0.72,0.35,0.9); lamp.position.set(0,3.1,8.75);
  const lampL = new BABYLON.PointLight('ext_lampL',new BABYLON.Vector3(0,3.0,8.6),scene);
  lampL.diffuse=new BABYLON.Color3(1.0,0.72,0.36); lampL.intensity=2.4; lampL.range=13;

  // windows: two lit, the rest dark
  makeWindow('ext_win1', -4.2, 4.9, 9.02, Math.PI);
  makeWindow('ext_win2',  4.2, 4.9, 9.02, Math.PI);
  makeWindow('ext_win3', -4.2, 1.9, 9.02, Math.PI);
  makeWindow('ext_win4',  4.2, 1.9, 9.02, Math.PI);
  makeWindow('ext_win5',  0,   7.5, 9.02, Math.PI);

  // one window glows, the others are dead
  const lit = BABYLON.MeshBuilder.CreatePlane('ext_lit',{width:0.95,height:1.55},scene);
  lit.material = emitM('ext_litM',0.92,0.66,0.30,0.75);
  lit.position.set(4.2,4.9,9.04); lit.rotation.y = Math.PI;

  // ── the sides and the back ─────────────────────────────────────────────────
  // The body was a plain box behind the facade. These elevations give the flanks
  // and the rear real detail, so walking round the house is worth doing.
  // Ivy and moss are clusters of leaf shapes on transparent, not green slabs.
  const ivyTex = new BABYLON.DynamicTexture('ext_ivyTex', {width:256, height:256}, scene, true);
  const ic = ivyTex.getContext();
  ic.clearRect(0, 0, 256, 256);
  for (let i = 0; i < 130; i++) {
    const x = 16 + Math.random()*224, y = 16 + Math.random()*224, r = 5 + Math.random()*12;
    const a = Math.random()*Math.PI*2;
    ic.save(); ic.translate(x, y); ic.rotate(a);
    ic.beginPath();
    ic.moveTo(0, -r);
    ic.bezierCurveTo(r*0.92, -r*0.3, r*0.72, r*0.86, 0, r);
    ic.bezierCurveTo(-r*0.72, r*0.86, -r*0.92, -r*0.3, 0, -r);
    ic.closePath();
    const v = Math.random();
    ic.fillStyle = v > 0.62 ? '#1e3d1c' : (v > 0.3 ? '#16301a' : '#2b4c22');
    ic.fill();
    ic.restore();
  }
  ivyTex.update();
  ivyTex.hasAlpha = true;

  const ivyM = mat('ext_ivyM');
  ivyM.diffuseTexture = ivyTex;
  ivyM.opacityTexture  = ivyTex;
  ivyM.emissiveColor = new BABYLON.Color3(0.055, 0.075, 0.040);
  ivyM.specularColor = new BABYLON.Color3(0.01, 0.01, 0.01);
  ivyM.backFaceCulling = false;
  const boardM = mat('ext_boardM');
  boardM.diffuseColor = new BABYLON.Color3(0.13, 0.095, 0.06);

  // west flank (x = -7)
  makeWindow('ext_wW1', -7.02, 4.9, 11.6, Math.PI/2);
  makeWindow('ext_wW2', -7.02, 1.9, 11.6, Math.PI/2);
  makeWindow('ext_wW3', -7.02, 4.9, 15.4, Math.PI/2);
  makeWindow('ext_wW4', -7.02, 1.9, 15.4, Math.PI/2);

  // east flank (x = +7) — one of these is boarded over
  makeWindow('ext_wE1', 7.02, 4.9, 11.6, -Math.PI/2);
  makeWindow('ext_wE2', 7.02, 1.9, 11.6, -Math.PI/2);
  makeWindow('ext_wE3', 7.02, 4.9, 15.4, -Math.PI/2);
  for (let i = 0; i < 3; i++) {
    const bd = BABYLON.MeshBuilder.CreateBox('ext_board'+i, {width:1.3, height:0.19, depth:0.06}, scene);
    bd.material = boardM;
    bd.position.set(7.06, 1.75 + i*0.5, 15.4);
    bd.rotation.z = (i % 2 ? 0.06 : -0.05);
  }

  // rear elevation (z = +18)
  makeWindow('ext_wB1', -4.0, 4.9, 18.02, 0);
  makeWindow('ext_wB2',  1.6, 4.9, 18.02, 0);
  makeWindow('ext_wB3', -4.0, 1.9, 18.02, 0);
  // the back door
  const bDoor = BABYLON.MeshBuilder.CreateBox('ext_backdoor', {width:1.05, height:2.15, depth:0.1}, scene);
  const bDoorM = mat('ext_bDoorM'); bDoorM.diffuseColor = new BABYLON.Color3(0.10, 0.07, 0.045);
  bDoor.material = bDoorM; bDoor.position.set(3.4, 1.08, 18.04);
  const bStep = BABYLON.MeshBuilder.CreateBox('ext_backstep', {width:1.5, height:0.16, depth:0.7}, scene);
  bStep.material = stoneM; bStep.position.set(3.4, 0.08, 18.45);
  const bLamp = BABYLON.MeshBuilder.CreateSphere('ext_backlamp', {diameter:0.16, segments:8}, scene);
  bLamp.material = emitM('ext_backlampM', 0.85, 0.62, 0.30, 0.8);
  bLamp.position.set(3.4, 2.72, 18.1);
  const bLampL = new BABYLON.PointLight('ext_backlampL', new BABYLON.Vector3(3.4, 2.6, 18.6), scene);
  bLampL.diffuse = new BABYLON.Color3(0.95, 0.66, 0.32); bLampL.intensity = 1.2; bLampL.range = 14;

  // wall lanterns on both flanks and the rear corner, so the elevations read
  for (const [lx, lz, rx, rz] of [[-7.6, 12.6, 0, 0], [7.6, 12.6, 0, 0], [-4.2, 18.6, 0, 0]]) {
    const lantern = BABYLON.MeshBuilder.CreateBox('ext_lant'+lx+'_'+lz, {width:0.22, height:0.32, depth:0.22}, scene);
    lantern.material = emitM('ext_lantM'+lx+'_'+lz, 0.92, 0.68, 0.34, 0.85);
    lantern.position.set(lx, 2.9, lz);
    const ll = new BABYLON.PointLight('ext_lantL'+lx+'_'+lz, new BABYLON.Vector3(lx*1.12, 2.85, lz), scene);
    ll.diffuse = new BABYLON.Color3(0.95, 0.70, 0.36); ll.intensity = 1.0; ll.range = 12;
  }

  // a paved walkway round the house, so the way round is visible rather than guessed
  const walkM = mat('ext_walkM');
  walkM.diffuseTexture = seamlessTex('ext_walkTex', '#7a7266', 40, 4242);
  walkM.diffuseTexture.uScale = 2; walkM.diffuseTexture.vScale = 14;
  walkM.diffuseColor = new BABYLON.Color3(0.09, 0.085, 0.07);
  walkM.specularColor = new BABYLON.Color3(0.04, 0.04, 0.03);
  const WALKW = 2.3;
  const strips = [
    [-7.2 - WALKW/2, 13.5, WALKW, 11.4],   // west flank
    [ 7.2 + WALKW/2, 13.5, WALKW, 11.4],   // east flank
    [0, 18.1 + WALKW/2, 16.7, WALKW],      // rear
  ];
  for (let i = 0; i < strips.length; i++) {
    const [cx, cz, w, d] = strips[i];
    const st = BABYLON.MeshBuilder.CreateGround('ext_walk'+i, {width:w, height:d, subdivisions:2}, scene);
    st.material = walkM; st.position.set(cx, 0.016, cz);
  }

  // chimney and pots, breaking the roofline
  const chim = BABYLON.MeshBuilder.CreateBox('ext_chimney', {width:1.25, height:5.6, depth:1.05}, scene);
  chim.material = stoneM; chim.position.set(4.4, 9.2, 14.2);
  const chimCap = BABYLON.MeshBuilder.CreateBox('ext_chimcap', {width:1.5, height:0.16, depth:1.3}, scene);
  chimCap.material = stoneM; chimCap.position.set(4.4, 12.05, 14.2);
  for (let i = 0; i < 3; i++) {
    const pot = BABYLON.MeshBuilder.CreateCylinder('ext_pot'+i,
      {height:0.62, diameterTop:0.22, diameterBottom:0.26, tessellation:8, cap: BABYLON.Mesh.NO_CAP}, scene);
    pot.material = stoneM; pot.position.set(4.1 + i*0.32, 12.4, 14.2);
  }

  // dormer on the front slope, so the attic reads as a room up there
  const dormer = BABYLON.MeshBuilder.CreateBox('ext_dormer', {width:1.75, height:1.75, depth:1.55}, scene);
  dormer.material = wallM; dormer.position.set(0, 9.75, 10.65);
  makeWindow('ext_wD1', 0, 9.85, 9.86, Math.PI);
  const dormerRoof = [];
  for (const s of [-1, 1]) {
    const dr = BABYLON.MeshBuilder.CreateBox('ext_droof'+s, {width:2.05, height:0.14, depth:1.05}, scene);
    dr.material = roofM;
    dr.position.set(0, 10.83, 10.65 + s*0.38);
    dr.rotation.x = s * 0.62;
    dormerRoof.push(dr);
  }
  const dGable = BABYLON.MeshBuilder.CreateBox('ext_dgable', {width:2.0, height:0.1, depth:0.12}, scene);
  dGable.material = stoneM; dGable.position.set(0, 10.63, 9.93);

  // ── the back way into the basement: a bulkhead hatch ───────────────────────
  // A sloped cellar hatch leaning against the rear wall, the way old houses have
  // them: two leaves of vertical planks, black strap hinges, curved pull
  // handles, on a low brick curb. Rusted and sagging here, chained and padlocked.
  // High edge on the wall, low edge out on the walkway.
  const cX = -1.2, cWall = 18.0;
  const HW = 2.5;                 // overall width
  const HR = 1.45;                // rise up the wall
  const HD = 2.0;                 // run out from the wall
  const slope = Math.atan2(HR, HD);
  const hLen = Math.hypot(HR, HD);

  // brick texture, drawn, for the curb and the side cheeks
  const brickTex = new BABYLON.DynamicTexture('ext_brickTex', {width:256, height:256}, scene, true);
  const bk = brickTex.getContext();
  bk.fillStyle = '#2a211c'; bk.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 12; r++) {
    for (let c = -1; c < 6; c++) {
      const x = c*48 + (r % 2 ? 24 : 0), y = r*21;
      const v = 70 + Math.floor(Math.random()*34);
      bk.fillStyle = 'rgb(' + (v+22) + ',' + (Math.floor(v*0.52)) + ',' + (Math.floor(v*0.40)) + ')';
      bk.fillRect(x+2, y+2, 44, 17);
      if (Math.random() < 0.25) { bk.fillStyle = 'rgba(14,26,12,0.40)'; bk.fillRect(x+2, y+2, 44, 17); }
    }
  }
  brickTex.update();
  const brickM = mat('ext_brickM');
  brickM.diffuseTexture = brickTex;
  brickM.diffuseTexture.uScale = 3; brickM.diffuseTexture.vScale = 1;
  brickM.specularColor = new BABYLON.Color3(0.02, 0.02, 0.02);
  brickM.diffuseColor = new BABYLON.Color3(0.8, 0.7, 0.66);

  // plank texture: weathered vertical boards with dark seams
  const plankTex = new BABYLON.DynamicTexture('ext_plankTex', {width:256, height:256}, scene, true);
  const pk = plankTex.getContext();
  pk.fillStyle = '#2b2a24'; pk.fillRect(0, 0, 256, 256);
  const nP = 6, pw = 256/nP;
  for (let i = 0; i < nP; i++) {
    const v = 62 + Math.floor(Math.random()*28);
    pk.fillStyle = 'rgb(' + (v+8) + ',' + (v+7) + ',' + (Math.floor(v*0.82)) + ')';
    pk.fillRect(i*pw + 3, 0, pw - 6, 256);
    for (let g = 0; g < 26; g++) {
      pk.fillStyle = Math.random() > 0.5 ? 'rgba(20,18,14,0.25)' : 'rgba(110,104,84,0.16)';
      pk.fillRect(i*pw + 4 + Math.random()*(pw-12), Math.random()*256, 1 + Math.random()*2, 20 + Math.random()*90);
    }
    pk.fillStyle = 'rgba(8,8,6,0.85)'; pk.fillRect(i*pw, 0, 3, 256);
  }
  for (let m = 0; m < 14; m++) {          // lichen and damp
    pk.fillStyle = 'rgba(44,66,34,0.22)';
    pk.beginPath(); pk.arc(Math.random()*256, Math.random()*256, 6 + Math.random()*16, 0, Math.PI*2); pk.fill();
  }
  plankTex.update();
  const plankM = mat('ext_plankM');
  plankM.diffuseTexture = plankTex;
  plankM.diffuseTexture.uScale = 1; plankM.diffuseTexture.vScale = 1;
  plankM.specularColor = new BABYLON.Color3(0.03, 0.03, 0.025);

  // brick curb round the three open sides, and the angled cheeks
  const curbH = 0.34;
  const curbF = BABYLON.MeshBuilder.CreateBox('ext_hcurbF', {width:HW + 0.5, height:curbH, depth:0.32}, scene);
  curbF.material = brickM; curbF.position.set(cX, curbH/2, cWall + HD + 0.1);
  for (const sd of [-1, 1]) {
    // the side cheek: a wedge of brick, built as a prism so it follows the slope
    const cheek = new BABYLON.Mesh('ext_hcheek'+sd, scene);
    const vd = new BABYLON.VertexData();
    const x0 = cX + sd*(HW/2 + 0.12), x1 = cX + sd*(HW/2 + 0.40);
    const zW = cWall + 0.02, zF = cWall + HD + 0.16;
    const yT = HR + 0.06, yF = curbH;
    const P = [
      [x0,0,zW],[x1,0,zW],[x0,yT,zW],[x1,yT,zW],
      [x0,0,zF],[x1,0,zF],[x0,yF,zF],[x1,yF,zF]
    ];
    vd.positions = P.flat();
    vd.indices = [
      0,2,1, 1,2,3,        // wall end
      4,5,6, 5,7,6,        // front end
      0,1,5, 0,5,4,        // bottom
      2,6,7, 2,7,3,        // sloped top
      0,4,6, 0,6,2,        // inner face
      1,3,7, 1,7,5         // outer face
    ];
    const nrm = []; BABYLON.VertexData.ComputeNormals(vd.positions, vd.indices, nrm); vd.normals = nrm;
    vd.uvs = P.map((q, i) => [q[2]*0.5, q[1]*0.5]).flat();
    vd.applyToMesh(cheek);
    cheek.material = brickM; cheek.sideOrientation = BABYLON.Mesh.DOUBLESIDE;
  }

  // the dark mouth under the leaves, so the gap at the edges reads as depth
  const hatchMouth = BABYLON.MeshBuilder.CreateBox('ext_hmouth', {width:HW - 0.1, height:0.1, depth:HD - 0.2}, scene);
  const mouthM = mat('ext_hmouthM');
  mouthM.diffuseColor = new BABYLON.Color3(0.005, 0.005, 0.005);
  mouthM.emissiveColor = new BABYLON.Color3(0.004, 0.004, 0.004);
  mouthM.specularColor = new BABYLON.Color3(0, 0, 0);
  hatchMouth.material = mouthM; hatchMouth.position.set(cX, 0.05, cWall + HD/2 + 0.05);

  // two leaves, each slightly out of true, as if they have settled
  const leafW = (HW - 0.06)/2;
  const leaves = [];
  for (const sd of [-1, 1]) {
    const lf = BABYLON.MeshBuilder.CreateBox('ext_cellardoor' + (sd < 0 ? 'L' : 'R'), {width:leafW, height:0.09, depth:hLen}, scene);
    lf.material = plankM;
    lf.position.set(cX + sd*(leafW/2 + 0.02), HR/2 + 0.07, cWall + HD/2 + 0.02);
    lf.rotation.x = slope;
    lf.rotation.z = sd * 0.012;                       // one edge has dropped
    lf.isPickable = true;
    interactables.set(lf.name, 'cellar_door');
    leaves.push(lf);
  }

  // ledge across the top, where the hatch meets the wall: a strip of flashing
  const hatchFlash = BABYLON.MeshBuilder.CreateBox('ext_hflash', {width:HW + 0.1, height:0.06, depth:0.16}, scene);
  hatchFlash.material = rustM; hatchFlash.position.set(cX, HR + 0.1, cWall + 0.1); hatchFlash.rotation.x = slope*0.4;

  // black strap hinges, running across the planks, and curved pull handles
  const strapY = [0.28, 0.62, 0.95];
  for (const sd of [-1, 1]) {
    strapY.forEach((fy, i) => {
      const along = hLen*(0.18 + i*0.30);
      const st = BABYLON.MeshBuilder.CreateBox('ext_hstrap'+sd+'_'+i, {width:leafW*0.84, height:0.035, depth:0.12}, scene);
      st.material = rustM;
      // point on the slope surface
      const t = along/hLen;
      st.position.set(cX + sd*(leafW/2 + 0.02) + sd*0.02, HR*(1-t) + 0.13, cWall + HD*t + 0.02 + 0.0);
      st.rotation.x = slope;
      st.rotation.z = sd*0.012;
      // taper: make the outer end a little narrower by scaling
      st.scaling.x = 1 - i*0.10;
    });
  }
  for (const sd of [-1, 1]) {
    const t = 0.80;
    const hx = cX + sd*0.20;
    const hy = HR*(1-t) + 0.19;
    const hz = cWall + HD*t + 0.02;
    const arc = BABYLON.MeshBuilder.CreateTorus('ext_hhandle'+sd, {diameter:0.26, thickness:0.03, tessellation:14}, scene);
    arc.material = rustM; arc.position.set(hx, hy, hz); arc.rotation.x = slope + Math.PI/2; arc.scaling.y = 0.55;
    arc.isPickable = true; interactables.set(arc.name, 'cellar_door');
  }

  // a chain through the two handles and a padlock hanging off it
  const hatchChain = BABYLON.MeshBuilder.CreateTube('ext_hchain', {
    path: [
      new BABYLON.Vector3(cX - 0.20, HR*0.2 + 0.20, cWall + HD*0.80 + 0.04),
      new BABYLON.Vector3(cX - 0.10, HR*0.2 + 0.12, cWall + HD*0.80 + 0.07),
      new BABYLON.Vector3(cX,        HR*0.2 + 0.08, cWall + HD*0.80 + 0.09),
      new BABYLON.Vector3(cX + 0.10, HR*0.2 + 0.12, cWall + HD*0.80 + 0.07),
      new BABYLON.Vector3(cX + 0.20, HR*0.2 + 0.20, cWall + HD*0.80 + 0.04)
    ], radius:0.014, tessellation:6
  }, scene);
  hatchChain.material = rustM; hatchChain.isPickable = true; interactables.set(hatchChain.name, 'cellar_door');
  const cLock = BABYLON.MeshBuilder.CreateBox('ext_clock', {width:0.14, height:0.18, depth:0.08}, scene);
  cLock.material = rustM; cLock.position.set(cX, HR*0.2 + 0.0, cWall + HD*0.80 + 0.11);
  cLock.isPickable = true; interactables.set(cLock.name, 'cellar_door');

  // moss and a few dead leaves where the hatch meets the ground
  const mossM2 = mat('ext_hmossM'); mossM2.diffuseColor = new BABYLON.Color3(0.07, 0.11, 0.05);
  mossM2.specularColor = new BABYLON.Color3(0, 0, 0);
  for (let i = 0; i < 5; i++) {
    const m = BABYLON.MeshBuilder.CreateSphere('ext_hmoss'+i, {diameter:0.34, segments:5}, scene);
    m.scaling.set(1.0 + Math.random()*0.8, 0.22, 0.8 + Math.random()*0.5);
    m.material = mossM2;
    m.position.set(cX - HW/2 + 0.2 + i*(HW/4.5), curbH*0.55, cWall + HD + 0.28);
  }

  // a faint seep of light round the seam, as if something below has a lamp
  const hatchSeam = new BABYLON.PointLight('ext_hseamL', new BABYLON.Vector3(cX, 0.35, cWall + HD*0.5), scene);
  hatchSeam.diffuse = new BABYLON.Color3(0.9, 0.55, 0.22); hatchSeam.intensity = 0.0; hatchSeam.range = 3.2;
  let hatchSeamT = Math.random()*10;
  scene.registerBeforeRender(() => {
    hatchSeamT += engine.getDeltaTime()*0.001;
    hatchSeam.intensity = 0.35 + 0.18*Math.sin(hatchSeamT*1.7) + 0.10*Math.sin(hatchSeamT*5.3);
  });

  // keep the old name alive for anything that looks for it
  const cellarDoor = leaves[0];

  // guttering and downpipes
  const gutterM = mat('ext_gutterM'); gutterM.diffuseColor = new BABYLON.Color3(0.06, 0.055, 0.05);
  for (const s2 of [-1, 1]) {
    const dp = BABYLON.MeshBuilder.CreateCylinder('ext_pipe'+s2,
      {height:8.5, diameter:0.09, tessellation:7, cap: BABYLON.Mesh.NO_CAP}, scene);
    dp.material = gutterM; dp.position.set(s2*6.85, 4.25, 9.1);
  }

  // ivy climbing the flanks
  for (let i = 0; i < 14; i++) {
    const side = i % 2 ? 1 : -1;
    const patch = BABYLON.MeshBuilder.CreatePlane('ext_ivy'+i,
      {width: 0.9 + Math.random()*1.7, height: 1.1 + Math.random()*2.4, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
    patch.material = ivyM;
    patch.position.set(side * 7.05, 0.9 + Math.random()*3.6, 10.2 + Math.random()*7.2);
    patch.rotation.y = side > 0 ? -Math.PI/2 : Math.PI/2;
  }



  // ── boundary wall and gates ────────────────────────────────────────────────
  // A stone plinth with iron railings runs right round the property, not just
  // across the front. The gate itself stands open so the player can walk in.
  const ironM = mat('ext_ironM');
  ironM.diffuseColor = new BABYLON.Color3(0.045, 0.04, 0.038);
  ironM.specularColor = new BABYLON.Color3(0.10, 0.10, 0.11);

  function fenceRun(x1, z1, x2, z2){
    const dx = x2 - x1, dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    if (len < 0.2) return;
    const ang = Math.atan2(dx, dz);
    const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;

    const stone = [], iron = [];
    const plinth = BABYLON.MeshBuilder.CreateBox('fn_pl', {width:0.38, height:0.62, depth:len}, scene);
    plinth.position.y = 0.21; stone.push(plinth);

    const rail = BABYLON.MeshBuilder.CreateBox('fn_rail', {width:0.09, height:0.09, depth:len}, scene);
    rail.position.y = 1.92; iron.push(rail);
    const rail2 = BABYLON.MeshBuilder.CreateBox('fn_rail2', {width:0.07, height:0.07, depth:len}, scene);
    rail2.position.y = 1.62; iron.push(rail2);

    const bars = Math.max(2, Math.floor(len / 0.34));
    for (let i = 1; i < bars; i++) {
      const b = BABYLON.MeshBuilder.CreateBox('fn_bar', {width:0.038, height:1.34, depth:0.038}, scene);
      b.position.set(0, 1.19, -len/2 + (len * i / bars));
      iron.push(b);
    }
    const posts = Math.max(1, Math.round(len / 3.4));
    for (let i = 0; i <= posts; i++) {
      const pst = BABYLON.MeshBuilder.CreateBox('fn_post', {width:0.3, height:2.16, depth:0.3}, scene);
      pst.position.set(0, 1.0, -len/2 + (len * i / posts));
      stone.push(pst);
    }

    const stoneMerged = BABYLON.Mesh.MergeMeshes(stone, true, true, undefined, false, false);
    stoneMerged.material = stoneM; stoneMerged.isPickable = false;
    const ironMerged = BABYLON.Mesh.MergeMeshes(iron, true, true, undefined, false, false);
    ironMerged.material = rustM; ironMerged.isPickable = false;   // as rotten as the gates

    for (const m of [stoneMerged, ironMerged]) {
      m.position.set(cx, 0, cz);
      m.rotation.y = ang;
      m.name = 'ext_fence' + (fenceRun.n = (fenceRun.n || 0) + 1);
    }
  }

  // front, either side of the gate opening, then both flanks and the back
  fenceRun(-17, -4.5, -2.4, -4.5);
  fenceRun( 2.4, -4.5, 17, -4.5);
  fenceRun(-17, -4.5, -17, 9);
  fenceRun(-17, 14, -17, 29);
  fenceRun( 17, -4.5,  17, 9);
  fenceRun( 17, 14,  17, 29);
  fenceRun(-17, 29, -2.6, 29);
  fenceRun( 2.6, 29, 17, 29);

  // the gateposts
  for (const s of [-1, 1]) {
    const post = BABYLON.MeshBuilder.CreateBox('ext_post'+(s<0?'L':'R'), {width:0.62, height:2.55, depth:0.62}, scene);
    post.material = stoneM; post.position.set(s*2.4, 1.17, -4.5);
    const cap = BABYLON.MeshBuilder.CreateBox('ext_cap'+(s<0?'L':'R'), {width:0.8, height:0.18, depth:0.8}, scene);
    cap.material = stoneM; cap.position.set(s*2.4, 2.5, -4.5);
  }

  // ── the iron gate: shut, rusted, and it has to be opened ───────────────────
  // Two leaves meet at the centre and bar the way into the yard. Clicking them
  // swings them inward with a grinding creak and the way is clear.


  const mossM = mat('ext_mossM');
  mossM.diffuseTexture = ivyTex;
  mossM.opacityTexture  = ivyTex;
  mossM.emissiveColor = new BABYLON.Color3(0.035, 0.055, 0.030);
  mossM.specularColor = new BABYLON.Color3(0.01, 0.01, 0.01);
  mossM.backFaceCulling = false;

  function gateLeafParts(){
    const W = 2.4, H = 2.05;
    const parts = [];
    const rail = (nm, w, h, d, x, y, rz) => {
      const m = BABYLON.MeshBuilder.CreateBox(nm, {width:w, height:h, depth:d}, scene);
      m.position.set(x, y, 0); if (rz) m.rotation.z = rz;
      parts.push(m);
    };
    rail('gl_top', W, 0.085, 0.075, W/2, H - 0.04, 0.012);
    rail('gl_mid', W, 0.06,  0.06,  W/2, 1.02, -0.008);
    rail('gl_bot', W, 0.09,  0.075, W/2, 0.11, 0);
    rail('gl_stile', 0.085, H, 0.075, 0.05, H/2, 0);

    for (let i = 0; i < 7; i++) {
      const x = 0.34 + i * 0.33;
      const snapped = i === 3;
      const bent = i === 5;
      const h = snapped ? 0.95 : H - 0.12;
      const bar = BABYLON.MeshBuilder.CreateCylinder('gl_bar'+i,
        {height: h, diameter: 0.042, tessellation: 6, cap: BABYLON.Mesh.NO_CAP}, scene);
      bar.position.set(x, h/2 + 0.1, 0);
      bar.rotation.z = bent ? 0.14 : (Math.random()-0.5)*0.035;
      parts.push(bar);
      if (!snapped) {
        const fin = BABYLON.MeshBuilder.CreateCylinder('gl_fin'+i,
          {height: 0.17, diameterTop: 0, diameterBottom: 0.075, tessellation: 6}, scene);
        fin.position.set(x, H + 0.04, 0);
        fin.rotation.z = bar.rotation.z;
        parts.push(fin);
      }
    }
    return parts;
  }

  function gateLeaf(sign){
    const merged = BABYLON.Mesh.MergeMeshes(gateLeafParts(), true, true, undefined, false, false);
    merged.material = rustM;
    merged.position.set(sign * 2.4, 0, -4.5);
    merged.rotation.y = sign > 0 ? Math.PI : 0;
    merged.name = 'ext_gateleaf' + (sign > 0 ? 'R' : 'L');
    merged.isPickable = true;
    return merged;
  }
  const leafL = gateLeaf(-1);
  const leafR = gateLeaf(1);

  // a sagging chain and a padlock holding them shut
  const chainLinks = [];
  for (let i = 0; i < 7; i++) {
    const k = i / 6;
    const lk = BABYLON.MeshBuilder.CreateCylinder('gl_chain'+i,
      {height:0.13, diameter:0.055, tessellation:6, cap: BABYLON.Mesh.NO_CAP}, scene);
    lk.position.set(-0.42 + k*0.84, 1.16 - Math.sin(k*Math.PI)*0.10, 0.03);
    lk.rotation.z = Math.PI/2;
    chainLinks.push(lk);
  }
  const chain = BABYLON.Mesh.MergeMeshes(chainLinks, true, true, undefined, false, false);
  chain.material = rustM; chain.position.set(0, 0, -4.5); chain.name = 'ext_gatechain';
  chain.isPickable = true;

  const lock = BABYLON.MeshBuilder.CreateBox('ext_padlock', {width:0.17, height:0.2, depth:0.08}, scene);
  lock.material = rustM; lock.position.set(0, 1.02, -4.44);
  const shackle = BABYLON.MeshBuilder.CreateTorus('ext_shackle', {diameter:0.15, thickness:0.028, tessellation:12}, scene);
  shackle.material = rustM; shackle.position.set(0, 1.14, -4.44); shackle.rotation.x = Math.PI/2;

  // moss creeping up the bottom rails
  for (let i = 0; i < 8; i++) {
    const mo = BABYLON.MeshBuilder.CreatePlane('ext_gmoss'+i,
      {width:0.3 + Math.random()*0.5, height:0.16 + Math.random()*0.3, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
    mo.material = mossM;
    mo.position.set(-2.1 + Math.random()*4.2, 0.12 + Math.random()*0.28, -4.46);
  }

  interactables.set(leafL.name, 'gate_iron');
  interactables.set(leafR.name, 'gate_iron');
  interactables.set(chain.name, 'gate_iron');

  let gateOpen = false;
  function openIronGate(){
    if (gateOpen) return;
    gateOpen = true;
    if (window.SFX && SFX.gate) SFX.gate();
    chain.setEnabled(false); lock.setEnabled(false); shackle.setEnabled(false);
    const t0 = performance.now();
    const step = () => {
      const k = Math.min(1, (performance.now() - t0) / 1500);
      const e = 1 - Math.pow(1 - k, 3);
      leafL.rotation.y = -1.95 * e;
      leafR.rotation.y = Math.PI + 1.95 * e;
      if (k < 1) requestAnimationFrame(step);
    };
    step();
    showToast('The gate grinds open.');
  }
  window.openIronGate = openIronGate;
  window.isIronGateOpen = () => gateOpen;

  // ── the other gates ────────────────────────────────────────────────────────
  // Each flank and the back have their own gate, hung shut and left to rot the
  // same way as the front one. They do not open; they are just part of the wall.
  function closedGate(name, cx, cz, ry, W){
    const H = 2.05, parts = [];
    const rail = (nm, w, h, d, x, y, rz) => {
      const m = BABYLON.MeshBuilder.CreateBox(nm, {width:w, height:h, depth:d}, scene);
      m.position.set(x, y, 0); if (rz) m.rotation.z = rz;
      parts.push(m);
    };
    rail(name+'_top', W, 0.085, 0.075, 0, H - 0.04, 0.010);
    rail(name+'_mid', W, 0.06,  0.06,  0, 1.02, -0.006);
    rail(name+'_bot', W, 0.09,  0.075, 0, 0.11, 0);
    rail(name+'_stile', 0.095, H, 0.08, 0, H/2, 0);

    const n = Math.round(W / 0.33);
    for (let i = 0; i <= n; i++) {
      const x = -W/2 + (W * i / n);
      if (Math.abs(x) < 0.14) continue;
      const snapped = i === 2;
      const bent = i === n - 3;
      const h = snapped ? 0.88 : H - 0.12;
      const bar = BABYLON.MeshBuilder.CreateCylinder(name+'_b'+i,
        {height:h, diameter:0.042, tessellation:6, cap: BABYLON.Mesh.NO_CAP}, scene);
      bar.position.set(x, h/2 + 0.1, 0);
      bar.rotation.z = bent ? 0.15 : (Math.random() - 0.5) * 0.03;
      parts.push(bar);
      if (!snapped) {
        const fin = BABYLON.MeshBuilder.CreateCylinder(name+'_f'+i,
          {height:0.17, diameterTop:0, diameterBottom:0.075, tessellation:6}, scene);
        fin.position.set(x, H + 0.04, 0);
        fin.rotation.z = bar.rotation.z;
        parts.push(fin);
      }
    }
    // chain and lock across the meeting stile
    for (let i = 0; i < 7; i++) {
      const k = i / 6;
      const lk = BABYLON.MeshBuilder.CreateCylinder(name+'_c'+i,
        {height:0.13, diameter:0.055, tessellation:6, cap: BABYLON.Mesh.NO_CAP}, scene);
      lk.position.set(-0.42 + k*0.84, 1.16 - Math.sin(k*Math.PI)*0.10, 0.03);
      lk.rotation.z = Math.PI/2;
      parts.push(lk);
    }
    const merged = BABYLON.Mesh.MergeMeshes(parts, true, true, undefined, false, false);
    merged.material = rustM;
    merged.position.set(cx, 0, cz);
    merged.rotation.y = ry;
    merged.name = name;
    merged.isPickable = false;

    const lock = BABYLON.MeshBuilder.CreateBox(name+'_lock', {width:0.16, height:0.19, depth:0.075}, scene);
    lock.material = rustM;
    lock.position.set(cx + Math.sin(ry)*0.0, 1.02, cz);
    lock.rotation.y = ry;
    lock.isPickable = false;

    // moss along the foot of it
    for (let i = 0; i < 5; i++) {
      const mo = BABYLON.MeshBuilder.CreatePlane(name+'_moss'+i,
        {width:0.34 + Math.random()*0.5, height:0.18 + Math.random()*0.3,
         sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
      mo.material = mossM;
      const off = -W/2 + 0.5 + Math.random()*(W - 1.0);
      mo.position.set(cx + Math.cos(ry)*off, 0.14 + Math.random()*0.26, cz - Math.sin(ry)*off + 0.03);
      mo.rotation.y = ry;
    }
    return merged;
  }

  closedGate('ext_gateW', -17, 11.5,  Math.PI/2, 5.0);
  closedGate('ext_gateE',  17, 11.5, -Math.PI/2, 5.0);
  closedGate('ext_gateB',   0, 29.0,  0,         5.2);

  // ── deep woods ─────────────────────────────────────────────────────────────
  // A distant treeline wraps the whole clearing so there is no horizon, then
  // individual trees fill the space between it and the path.
  const tlTex = new BABYLON.DynamicTexture('ext_tlTex', {width:2048, height:512}, scene, false);
  const tc = tlTex.getContext();
  tc.clearRect(0, 0, 2048, 512);
  tc.fillStyle = '#05070c';
  let tx = 0;
  while (tx < 2100) {
    const tw = 16 + Math.random()*48;
    const th = 110 + Math.random()*270;
    tc.beginPath();
    tc.moveTo(tx, 512);
    tc.lineTo(tx + tw*0.5, 512 - th);
    tc.lineTo(tx + tw, 512);
    tc.closePath(); tc.fill();
    tx += tw * 0.5;
  }
  tlTex.update(); tlTex.hasAlpha = true; tlTex.uScale = 3; tlTex.wrapU = BABYLON.Texture.WRAP_ADDRESSMODE;

  const tlMat = mat('ext_tlM');
  tlMat.emissiveTexture = tlTex;
  tlMat.opacityTexture  = tlTex;
  tlMat.diffuseColor = new BABYLON.Color3(0,0,0);
  tlMat.emissiveColor = new BABYLON.Color3(0.11,0.13,0.17);
  tlMat.disableLighting = true;
  tlMat.backFaceCulling = false;

  const treeline = BABYLON.MeshBuilder.CreateCylinder('ext_treeline',
    {height: 30, diameter: 168, tessellation: 64,
     sideOrientation: BABYLON.Mesh.BACKSIDE, cap: BABYLON.Mesh.NO_CAP}, scene);
  treeline.material = tlMat;
  treeline.position.y = 15;
  treeline.isPickable = false;

  // ── trees ──────────────────────────────────────────────────────────────────
  // No caps on any cylinder: the treeline's bottom disc and every trunk foot
  // sat at exactly y=0, coplanar with the ground, and fought it for depth —
  // that was the grey banding. Everything is open-ended and sunk slightly.
  const foliageTex = new BABYLON.DynamicTexture('ext_foliageTex', {width:256, height:256}, scene, true);
  const fc = foliageTex.getContext();
  fc.clearRect(0, 0, 256, 256);
  for (let i = 0; i < 22; i++) {
    const x = 40 + Math.random()*176, y = 40 + Math.random()*176;
    const r = 7 + Math.random()*13;
    const a = Math.random()*Math.PI*2;
    fc.save(); fc.translate(x, y); fc.rotate(a);
    fc.beginPath();
    fc.moveTo(0, -r);
    fc.bezierCurveTo(r*0.85, -r*0.3, r*0.6, r*0.8, 0, r);
    fc.bezierCurveTo(-r*0.6, r*0.8, -r*0.85, -r*0.3, 0, -r);
    fc.closePath();
    const hue = Math.random();
    fc.fillStyle = hue > 0.6 ? '#7a4a1c' : (hue > 0.3 ? '#8f6524' : '#5e3a14');
    fc.fill();
    fc.restore();
  }
  foliageTex.update();
  foliageTex.hasAlpha = true;

  const foliageMat = mat('ext_foliageM');
  foliageMat.diffuseTexture = foliageTex;
  foliageMat.opacityTexture = foliageTex;
  foliageMat.emissiveColor = new BABYLON.Color3(0.16, 0.10, 0.04);
  foliageMat.specularColor = new BABYLON.Color3(0, 0, 0);
  foliageMat.backFaceCulling = false;

  function treeTemplate(){
    const parts = [];
    // trunk: tapered, open-ended, sunk below the ground
    const trunk = BABYLON.MeshBuilder.CreateCylinder('tt_tr',
      {height: 7.2, diameterTop: 0.14, diameterBottom: 0.62, tessellation: 8, cap: BABYLON.Mesh.NO_CAP}, scene);
    trunk.position.y = 3.5; parts.push(trunk);

    // primary limbs, then twigs off their ends, so the silhouette is not a post
    for (let b = 0; b < 9; b++) {
      const ang = (b/9)*Math.PI*2 + Math.random()*0.7;
      const lean = 0.55 + Math.random()*0.55;
      const len = 1.8 + Math.random()*2.6;
      const baseY = 3.0 + Math.random()*3.2;
      const br = BABYLON.MeshBuilder.CreateCylinder('tt_br'+b,
        {height: len, diameterTop: 0.025, diameterBottom: 0.14, tessellation: 6, cap: BABYLON.Mesh.NO_CAP}, scene);
      br.position.set(Math.cos(ang)*0.5, baseY, Math.sin(ang)*0.5);
      br.rotation.z = -Math.cos(ang)*lean;
      br.rotation.x =  Math.sin(ang)*lean;
      parts.push(br);

      // twig continuing from roughly where that limb ends
      const tipX = Math.cos(ang)*(0.5 + Math.sin(lean)*len*0.9);
      const tipY = baseY + Math.cos(lean)*len*0.9;
      const tipZ = Math.sin(ang)*(0.5 + Math.sin(lean)*len*0.9);
      for (let t = 0; t < 2; t++) {
        const tl = 0.8 + Math.random()*1.3;
        const ta = ang + (Math.random()-0.5)*1.5;
        const tw = BABYLON.MeshBuilder.CreateCylinder('tt_tw'+b+'_'+t,
          {height: tl, diameterTop: 0.012, diameterBottom: 0.055, tessellation: 4, cap: BABYLON.Mesh.NO_CAP}, scene);
        tw.position.set(tipX, tipY, tipZ);
        tw.rotation.z = -Math.cos(ta)*(0.5 + Math.random()*0.7);
        tw.rotation.x =  Math.sin(ta)*(0.5 + Math.random()*0.7);
        parts.push(tw);
      }
    }
    const merged = BABYLON.Mesh.MergeMeshes(parts, true, true, undefined, false, false);
    merged.material = barkM;
    merged.isPickable = false;
    return merged;
  }

  // a few surviving leaves on the upper branches, as crossed planes so they
  // read from any angle
  function foliageTemplate(){
    const planes = [];
    for (let i = 0; i < 11; i++) {
      const ang = Math.random()*Math.PI*2;
      const rad = 0.9 + Math.random()*1.9;
      const y = 4.4 + Math.random()*3.2;
      const size = 1.5 + Math.random()*1.5;
      for (let k = 0; k < 2; k++) {
        const pl = BABYLON.MeshBuilder.CreatePlane('tt_fp'+i+'_'+k, {width: size, height: size, sideOrientation: BABYLON.Mesh.DOUBLESIDE}, scene);
        pl.position.set(Math.cos(ang)*rad, y, Math.sin(ang)*rad);
        pl.rotation.y = (k === 0 ? 0 : Math.PI/2) + Math.random()*0.6;
        pl.rotation.z = Math.random()*0.8 - 0.4;
        planes.push(pl);
      }
    }
    const merged = BABYLON.Mesh.MergeMeshes(planes, true, true, undefined, false, false);
    merged.material = foliageMat;
    merged.isPickable = false;
    return merged;
  }

  const tpl = treeTemplate();
  tpl.setEnabled(false);
  const fTpl = foliageTemplate();
  fTpl.setEnabled(false);

  // keep the clearing and the path corridor free of trunks
  function blocked(x, z){
    if (Math.abs(x) < 4.6 && z > -34 && z < 12) return true;              // the path
    if (Math.abs(x) < 18.5 && z > -6.5 && z < 30.5) return true;          // inside the wall
    return false;
  }
  const trees = [];
  let guard = 0;
  while (trees.length < 78 && guard++ < 3000) {
    const a = Math.random() * Math.PI * 2;
    const r = 10 + Math.pow(Math.random(), 0.55) * 52;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (blocked(x, z)) continue;
    const idx = trees.length;
    const c = tpl.clone('ext_tree' + idx);
    c.setEnabled(true);
    c.position.set(x, -0.08, z);
    c.rotation.y = Math.random() * Math.PI * 2;
    const sc = 0.85 + Math.random() * 0.95;
    c.scaling.set(sc * (0.85 + Math.random()*0.3), sc * (0.9 + Math.random()*0.7), sc * (0.85 + Math.random()*0.3));
    trees.push(c);

    // roughly every other tree keeps a scatter of leaves
    if (idx % 2 === 0) {
      const f = fTpl.clone('ext_foliage' + idx);
      f.setEnabled(true);
      f.position.copyFrom(c.position);
      f.rotation.y = c.rotation.y + Math.random() * 0.8;
      f.scaling.copyFrom(c.scaling);
    }
  }

  // ── eyes in the trees ──────────────────────────────────────────────────────
  // Pairs of pale eyes open in the dark among the trunks, hold a few seconds,
  // blink, and are gone. They never come closer.
  const eyeM = mat('ext_eyeM');
  eyeM.diffuseColor = new BABYLON.Color3(0, 0, 0);
  eyeM.emissiveColor = new BABYLON.Color3(1.5, 1.35, 0.60);
  eyeM.disableLighting = true;
  eyeM.specularColor = new BABYLON.Color3(0, 0, 0);

  // a soft additive glow so the eyes carry at distance through rain and fog
  const glowTex = new BABYLON.DynamicTexture('ext_glowTex', {width:128, height:128}, scene, true);
  const gc = glowTex.getContext();
  gc.clearRect(0, 0, 128, 128);
  const gg = gc.createRadialGradient(64, 64, 0, 64, 64, 64);
  gg.addColorStop(0.00, 'rgba(255,244,190,0.95)');
  gg.addColorStop(0.22, 'rgba(236,208,120,0.42)');
  gg.addColorStop(0.55, 'rgba(180,150,70,0.11)');
  gg.addColorStop(1.00, 'rgba(150,120,50,0)');
  gc.fillStyle = gg; gc.beginPath(); gc.arc(64, 64, 64, 0, Math.PI*2); gc.fill();
  glowTex.update();
  glowTex.hasAlpha = true;

  const glowM = mat('ext_glowM');
  glowM.diffuseTexture = glowTex;
  glowM.opacityTexture  = glowTex;
  glowM.emissiveTexture = glowTex;
  glowM.diffuseColor = new BABYLON.Color3(0, 0, 0);
  glowM.emissiveColor = new BABYLON.Color3(1.6, 1.45, 0.95);
  glowM.disableLighting = true;
  glowM.backFaceCulling = false;
  glowM.fogEnabled = false;
  glowM.alphaMode = BABYLON.Engine.ALPHA_ADD;

  const eyePairs = [];
  // nearest trees first, so the eyes are on trunks you can actually see
  const eyePool = trees.slice().sort((a, b) =>
    (a.position.x*a.position.x + a.position.z*a.position.z) -
    (b.position.x*b.position.x + b.position.z*b.position.z));

  for (let i = 0; i < 12 && i < eyePool.length; i++) {
    const t = eyePool[i];
    const parts = [];
    for (const side of [-1, 1]) {
      const e = BABYLON.MeshBuilder.CreateSphere('ext_eyep'+i+'_'+side, {diameter:0.42, segments:8}, scene);
      e.position.set(side*0.30, 0, 0);
      parts.push(e);
    }
    const pair = BABYLON.Mesh.MergeMeshes(parts, true, true, undefined, false, false);
    pair.material = eyeM;
    pair.isPickable = false;

    const glow = BABYLON.MeshBuilder.CreatePlane('ext_eyeglow'+i, {width:2.6, height:2.6}, scene);
    glow.material = glowM;
    glow.billboardMode = BABYLON.Mesh.BILLBOARDMODE_ALL;
    glow.isPickable = false;

    // stand them off the trunk, on the side facing the house
    const ang = Math.atan2(-t.position.x, -t.position.z);
    const px = t.position.x + Math.sin(ang)*0.55;
    const pz = t.position.z + Math.cos(ang)*0.55;
    const py = 2.3 + Math.random()*2.4;
    pair.position.set(px, py, pz);
    pair.rotation.y = ang;
    glow.position.set(px, py, pz);

    pair.setEnabled(false); glow.setEnabled(false);
    eyePairs.push({ m: pair, glow, wait: 1 + Math.random()*9, life: 0, blink: 0 });
  }

  // ── cats and squirrels ─────────────────────────────────────────────────────
  const critterM = mat('ext_critterM');
  critterM.diffuseColor = new BABYLON.Color3(0.040, 0.036, 0.034);
  critterM.specularColor = new BABYLON.Color3(0.05, 0.05, 0.05);

  function catTemplate(){
    const parts = [];
    const body = BABYLON.MeshBuilder.CreateBox('ct_b', {width:0.44, height:0.18, depth:0.16}, scene);
    body.position.y = 0.25; parts.push(body);
    const head = BABYLON.MeshBuilder.CreateSphere('ct_h', {diameter:0.17, segments:6}, scene);
    head.position.set(0.26, 0.30, 0); parts.push(head);
    for (const sd of [-1, 1]) {
      const ear = BABYLON.MeshBuilder.CreateCylinder('ct_e'+sd,
        {height:0.075, diameterTop:0, diameterBottom:0.062, tessellation:4}, scene);
      ear.position.set(0.29, 0.40, sd*0.045); parts.push(ear);
    }
    const tail = BABYLON.MeshBuilder.CreateCylinder('ct_t',
      {height:0.36, diameter:0.032, tessellation:5, cap: BABYLON.Mesh.NO_CAP}, scene);
    tail.position.set(-0.30, 0.34, 0); tail.rotation.z = -0.85; parts.push(tail);
    for (const dx of [-0.14, 0.14]) for (const dz of [-0.055, 0.055]) {
      const leg = BABYLON.MeshBuilder.CreateBox('ct_l', {width:0.038, height:0.17, depth:0.038}, scene);
      leg.position.set(dx, 0.09, dz); parts.push(leg);
    }
    const m = BABYLON.Mesh.MergeMeshes(parts, true, true, undefined, false, false);
    m.material = critterM; m.isPickable = false;
    return m;
  }
  function squirrelTemplate(){
    const parts = [];
    const body = BABYLON.MeshBuilder.CreateBox('sq_b', {width:0.24, height:0.11, depth:0.10}, scene);
    body.position.y = 0.15; parts.push(body);
    const head = BABYLON.MeshBuilder.CreateSphere('sq_h', {diameter:0.11, segments:6}, scene);
    head.position.set(0.15, 0.19, 0); parts.push(head);
    const tail = BABYLON.MeshBuilder.CreateCylinder('sq_t',
      {height:0.22, diameter:0.075, tessellation:6, cap: BABYLON.Mesh.NO_CAP}, scene);
    tail.position.set(-0.14, 0.25, 0); tail.rotation.z = -1.15; parts.push(tail);
    for (const dx of [-0.07, 0.07]) for (const dz of [-0.035, 0.035]) {
      const leg = BABYLON.MeshBuilder.CreateBox('sq_l', {width:0.025, height:0.10, depth:0.025}, scene);
      leg.position.set(dx, 0.05, dz); parts.push(leg);
    }
    const m = BABYLON.Mesh.MergeMeshes(parts, true, true, undefined, false, false);
    m.material = critterM; m.isPickable = false;
    return m;
  }

  const catTpl = catTemplate(); catTpl.setEnabled(false);
  const sqTpl  = squirrelTemplate(); sqTpl.setEnabled(false);

  const critters = [];
  for (let i = 0; i < 6; i++) {
    const isCat = i % 2 === 0;
    const c = (isCat ? catTpl : sqTpl).clone('ext_critter'+i);
    c.setEnabled(false);
    critters.push({ m: c, isCat, active: false, dir: 1, speed: 0, life: 0, hop: 0 });
  }
  let critterTimer = 4 + Math.random()*6;

  // ── dead leaves: real leaf shapes, some on the ground, some blowing about ──
  const leafTex = new BABYLON.DynamicTexture('ext_leafTex', {width:128, height:128}, scene, false);
  const lc = leafTex.getContext();
  lc.clearRect(0, 0, 128, 128);
  // leaf outline: pointed tip, rounded body, small stem
  lc.beginPath();
  lc.moveTo(64, 8);
  lc.bezierCurveTo(104, 28, 108, 82, 64, 114);
  lc.bezierCurveTo(20, 82, 24, 28, 64, 8);
  lc.closePath();
  const lg = lc.createLinearGradient(0, 8, 0, 114);
  lg.addColorStop(0.0, '#8a5a24');
  lg.addColorStop(0.5, '#6b3e16');
  lg.addColorStop(1.0, '#4a2a0e');
  lc.fillStyle = lg; lc.fill();
  // midrib and side veins
  lc.strokeStyle = 'rgba(28,14,4,0.75)'; lc.lineWidth = 2.2;
  lc.beginPath(); lc.moveTo(64, 10); lc.lineTo(64, 122); lc.stroke();
  lc.lineWidth = 1.2;
  for (let v = 0; v < 5; v++) {
    const vy = 34 + v * 15;
    lc.beginPath(); lc.moveTo(64, vy); lc.lineTo(64 - 24 + v * 2, vy - 12); lc.stroke();
    lc.beginPath(); lc.moveTo(64, vy); lc.lineTo(64 + 24 - v * 2, vy - 12); lc.stroke();
  }
  // ragged dry edge
  for (let k = 0; k < 14; k++) {
    lc.fillStyle = 'rgba(0,0,0,1)';
    lc.globalCompositeOperation = 'destination-out';
    const a = Math.random() * Math.PI * 2;
    lc.beginPath(); lc.arc(64 + Math.cos(a) * 42, 62 + Math.sin(a) * 52, 2 + Math.random() * 3, 0, Math.PI * 2); lc.fill();
    lc.globalCompositeOperation = 'source-over';
  }
  leafTex.update();
  leafTex.hasAlpha = true;

  const leafMat = mat('ext_leafM');
  leafMat.diffuseTexture = leafTex;
  leafMat.opacityTexture = leafTex;
  leafMat.emissiveColor = new BABYLON.Color3(0.10, 0.06, 0.03);
  leafMat.specularColor = new BABYLON.Color3(0, 0, 0);
  leafMat.backFaceCulling = false;

  const leafTpl = BABYLON.MeshBuilder.CreatePlane('ext_leafTpl', {width: 0.2, height: 0.26}, scene);
  leafTpl.material = leafMat;
  leafTpl.isPickable = false;
  leafTpl.setEnabled(false);

  // on the ground: lying flat, slightly tilted, thickest near the path and house
  for (let i = 0; i < 160; i++) {
    const lf = leafTpl.clone('ext_leaf' + i);
    lf.setEnabled(true);
    const a = Math.random() * Math.PI * 2;
    const r = Math.pow(Math.random(), 0.7) * 34;
    lf.position.set(Math.cos(a) * r, 0.014 + Math.random() * 0.012, Math.sin(a) * r * 0.8 + 6);
    lf.rotation.x = Math.PI / 2 + (Math.random() - 0.5) * 0.35;
    lf.rotation.y = Math.random() * Math.PI * 2;
    const sc = 0.8 + Math.random() * 1.1;
    lf.scaling.set(sc, sc, sc);
  }

  // in the air: drifting down and sideways, wrapping when they land
  const airLeaves = [];
  for (let i = 0; i < 34; i++) {
    const lf = leafTpl.clone('ext_airleaf' + i);
    lf.setEnabled(true);
    lf.position.set((Math.random() - 0.5) * 30, 0.4 + Math.random() * 7, -8 + Math.random() * 22);
    const sc = 0.8 + Math.random() * 0.9;
    lf.scaling.set(sc, sc, sc);
    airLeaves.push({
      m: lf,
      fall: 0.32 + Math.random() * 0.4,
      drift: 0.5 + Math.random() * 0.9,
      sway: 0.8 + Math.random() * 1.4,
      ph: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 3.2,
      tumble: 1.2 + Math.random() * 2.2
    });
  }

  // ── light ──────────────────────────────────────────────────────────────────
  const moon = new BABYLON.DirectionalLight('ext_moon', new BABYLON.Vector3(-0.35,-1,0.55), scene);
  moon.diffuse = new BABYLON.Color3(0.46,0.56,0.82); moon.intensity = 0.55;
  const amb = new BABYLON.HemisphericLight('ext_amb', new BABYLON.Vector3(0,1,0), scene);
  amb.intensity = 0.24; amb.diffuse = new BABYLON.Color3(0.24,0.30,0.46);
  amb.groundColor = new BABYLON.Color3(0.06,0.07,0.06);

  // The phone torch from the track, carried through the treeline. Without it the
  // yard is now as black as the woods and there is nothing to walk by.
  const torch = new BABYLON.SpotLight('ext_torch',
    new BABYLON.Vector3(0, 0.02, 0.1), new BABYLON.Vector3(0, -0.20, 1),
    1.16, 2.0, scene);
  torch.parent = camera;
  torch.diffuse  = new BABYLON.Color3(0.95, 0.91, 0.79);
  torch.specular = new BABYLON.Color3(0.28, 0.26, 0.22);
  torch.intensity = 3.2;
  torch.range = 30;

  // lamp flicker, same idiom as the interiors
  let ft=0;
  scene.registerBeforeRender(()=>{
    ft += engine.getDeltaTime()*0.001;
    lampL.intensity = 1.2 + 0.18*(Math.sin(ft*2.3)*0.6 + Math.sin(ft*5.1)*0.4);
  });

  const flood = new BABYLON.PointLight('ext_flood', new BABYLON.Vector3(0,4.5,4.5), scene);
  flood.diffuse = new BABYLON.Color3(0.40,0.50,0.75); flood.intensity = 0.12; flood.range = 22;

  // Even at the woods' own ambient, moon and fog, the yard still adds up brighter
  // than the track: open ground instead of a black tunnel, a sky dome, and a house
  // with its lamps on. One exposure trim on the final image closes the last of the
  // gap, so walking out of the trees is not a step up in brightness.
  scene.imageProcessingConfiguration.isEnabled = true;
  scene.imageProcessingConfiguration.exposure = 0.42;
  scene.imageProcessingConfiguration.contrast = 1.0;

  // ── weather: drifting cloud banks ──────────────────────────────────────────
  const cloudTex = new BABYLON.DynamicTexture('ext_cloudTex', {width:512, height:256}, scene, false);
  const cc = cloudTex.getContext();
  cc.clearRect(0,0,512,256);
  for (let i = 0; i < 30; i++) {
    const cx = 50 + Math.random()*412, cy = 80 + Math.random()*110, r = 26 + Math.random()*62;
    const g2 = cc.createRadialGradient(cx, cy, 0, cx, cy, r);
    g2.addColorStop(0, 'rgba(30,36,48,0.30)');
    g2.addColorStop(1, 'rgba(30,36,48,0)');
    cc.fillStyle = g2; cc.beginPath(); cc.arc(cx, cy, r, 0, Math.PI*2); cc.fill();
  }
  cloudTex.update();
  cloudTex.hasAlpha = true;

  const cloudMat = mat('ext_cloudM');
  cloudMat.emissiveTexture = cloudTex;
  cloudMat.opacityTexture  = cloudTex;
  cloudMat.diffuseColor = new BABYLON.Color3(0,0,0);
  cloudMat.emissiveColor = new BABYLON.Color3(0.10,0.11,0.14);
  cloudMat.disableLighting = true;
  cloudMat.backFaceCulling = false;
  cloudMat.fogEnabled = false;

  // A rainstorm needs a sky worth raining from: a deep bank of cloud rather
  // than a few scraps. Lower and darker ones sit under the pale high ones.
  const cloudMatLow = mat('ext_cloudLowM');
  cloudMatLow.emissiveTexture = cloudTex;
  cloudMatLow.opacityTexture  = cloudTex;
  cloudMatLow.diffuseColor = new BABYLON.Color3(0,0,0);
  cloudMatLow.emissiveColor = new BABYLON.Color3(0.06,0.07,0.09);
  cloudMatLow.disableLighting = true;
  cloudMatLow.backFaceCulling = false;
  cloudMatLow.fogEnabled = false;

  const clouds = [];
  for (let i = 0; i < 26; i++) {
    const low = i % 3 === 0;
    const cl = BABYLON.MeshBuilder.CreatePlane('ext_cloud'+i,
      {width: 46 + Math.random()*46, height: 15 + Math.random()*13}, scene);
    cl.material = low ? cloudMatLow : cloudMat;
    cl.billboardMode = BABYLON.Mesh.BILLBOARDMODE_ALL;
    cl.position.set(-90 + Math.random()*180,
                    low ? 15 + Math.random()*9 : 25 + Math.random()*18,
                    10 + Math.random()*70);
    cl.isPickable = false;
    clouds.push({ m: cl, sp: (low ? 0.9 : 0.4) + Math.random()*0.8 });
  }

  // ── rain ───────────────────────────────────────────────────────────────────
  const rainTex = new BABYLON.DynamicTexture('ext_rainTex', {width:16, height:64}, scene, false);
  const rc = rainTex.getContext();
  const rgrad = rc.createLinearGradient(0, 0, 0, 64);
  rgrad.addColorStop(0.00, 'rgba(196,218,255,0)');
  rgrad.addColorStop(0.45, 'rgba(206,228,255,0.9)');
  rgrad.addColorStop(1.00, 'rgba(196,218,255,0)');
  rc.fillStyle = rgrad; rc.fillRect(5, 0, 6, 64);
  rainTex.update();
  rainTex.hasAlpha = true;

  const rain = new BABYLON.ParticleSystem('ext_rain', 5200, scene);
  rain.particleTexture = rainTex;
  rain.emitter = new BABYLON.Vector3(0, 14, 0);
  rain.minEmitBox = new BABYLON.Vector3(-19, 0, -19);
  rain.maxEmitBox = new BABYLON.Vector3(19, 2, 19);
  rain.color1 = new BABYLON.Color4(0.72,0.81,0.97,0.46);
  rain.color2 = new BABYLON.Color4(0.55,0.66,0.88,0.34);
  rain.colorDead = new BABYLON.Color4(0.5,0.6,0.8,0);
  rain.minSize = 0.03; rain.maxSize = 0.07;
  rain.minScaleX = 0.30; rain.maxScaleX = 0.8;
  rain.minLifeTime = 0.7; rain.maxLifeTime = 1.15;
  rain.emitRate = 3000;
  rain.direction1 = new BABYLON.Vector3(-1.5, -1, -0.4);
  rain.direction2 = new BABYLON.Vector3(1.1, -1, 0.4);
  rain.minEmitPower = 16; rain.maxEmitPower = 23;
  rain.gravity = new BABYLON.Vector3(-2.4, -18, 0);
  rain.updateSpeed = 0.012;
  rain.blendMode = BABYLON.ParticleSystem.BLENDMODE_STANDARD;
  rain.start();

  // ── bats ───────────────────────────────────────────────────────────────────
  const batTex = new BABYLON.DynamicTexture('ext_batTex', {width:128, height:64}, scene, false);
  const bc = batTex.getContext();
  bc.clearRect(0, 0, 128, 64);
  bc.fillStyle = '#08080e';
  bc.beginPath();
  bc.moveTo(64, 32);
  bc.quadraticCurveTo(42, 6, 6, 20);
  bc.quadraticCurveTo(30, 30, 24, 42);
  bc.quadraticCurveTo(46, 46, 64, 38);
  bc.quadraticCurveTo(82, 46, 104, 42);
  bc.quadraticCurveTo(98, 30, 122, 20);
  bc.quadraticCurveTo(86, 6, 64, 32);
  bc.fill();
  bc.beginPath(); bc.ellipse(64, 34, 5.5, 9.5, 0, 0, Math.PI*2); bc.fill();
  batTex.update();
  batTex.hasAlpha = true;

  const batMat = mat('ext_batM');
  batMat.emissiveTexture = batTex;
  batMat.opacityTexture  = batTex;
  batMat.diffuseColor = new BABYLON.Color3(0,0,0);
  batMat.emissiveColor = new BABYLON.Color3(0.30,0.30,0.36);
  batMat.disableLighting = true;
  batMat.backFaceCulling = false;
  batMat.fogEnabled = false;

  const bats = [];
  for (let i = 0; i < 6; i++) {
    const b = BABYLON.MeshBuilder.CreatePlane('ext_bat'+i, {width: 1.05, height: 0.52}, scene);
    b.material = batMat;
    b.billboardMode = BABYLON.Mesh.BILLBOARDMODE_ALL;
    b.isPickable = false;
    b.setEnabled(false);
    bats.push({ m: b, t: 0, wait: 1.5 + Math.random()*12, life: 0, dur: 0,
                y0: 4.5 + Math.random()*7, z0: -4 + Math.random()*20,
                vx: (Math.random() > 0.5 ? 1 : -1) * (1.6 + Math.random()*1.6),
                ph: Math.random()*6.283 });
  }

  // ── lightning ──────────────────────────────────────────────────────────────
  let wxTick = 0;
  let strikeIn = 5 + Math.random()*8;
  let flash = 0;
  let flashAgain = 0;

  let wt = 0;
  scene.registerBeforeRender(() => {
    const dt = engine.getDeltaTime() * 0.001;
    wt += dt;

    // blowing leaves
    for (const L of airLeaves) {
      const m = L.m;
      m.position.y -= L.fall * dt;
      m.position.x += (L.drift + Math.sin(wt * L.sway + L.ph) * 0.9) * dt;
      m.position.z += Math.cos(wt * L.sway * 0.7 + L.ph) * 0.45 * dt;
      m.rotation.y += L.spin * dt;
      m.rotation.x = Math.sin(wt * L.tumble + L.ph) * 1.1;
      m.rotation.z = Math.cos(wt * L.tumble * 0.8 + L.ph) * 0.9;
      if (m.position.y < 0.05 || m.position.x > 17) {
        m.position.set(-16 + Math.random() * 6, 5 + Math.random() * 3.5, -8 + Math.random() * 22);
      }
    }

    // the downpour follows you, so there is no dry corner of the yard
    rain.emitter.x = camera.position.x;
    rain.emitter.z = camera.position.z;

    // the storm waxes and eases on a slow cycle, so there are lulls where the
    // rain thins out and the wind and the leaves carry the scene
    const s1 = Math.sin(wt * 0.042);
    const rainAmt = Math.max(0, Math.min(1, (s1 + 0.55) * 1.35));
    rain.emitRate = 180 + rainAmt * 3200 + Math.sin(wt * 2.3) * 160 * rainAmt;

    wxTick += dt;
    if (wxTick > 0.25 && window.SFX && SFX.setWeather) {
      wxTick = 0;
      SFX.setWeather(rainAmt, 0.45 + (1 - rainAmt) * 0.55, 0.20 + (1 - rainAmt) * 0.80);
    }

    // clouds drift and wrap
    for (const c of clouds) {
      c.m.position.x += c.sp * dt;
      if (c.m.position.x > 100) c.m.position.x = -100;
    }

    // eyes open and close in the dark
    for (const E of eyePairs) {
      if (!E.m.isEnabled()) {
        E.wait -= dt;
        if (E.wait <= 0) { E.life = 4.5 + Math.random()*6.0; E.blink = 0.4 + Math.random()*1.2; E.m.setEnabled(true); E.glow.setEnabled(true); }
      } else {
        E.life -= dt;
        E.blink -= dt;
        if (E.blink <= 0) {
          E.m.scaling.y = (E.m.scaling.y > 0.3) ? 0.08 : 1;
          E.blink = 0.10 + Math.random()*0.26;
        }
        if (E.life <= 0) { E.m.setEnabled(false); E.glow.setEnabled(false); E.m.scaling.y = 1; E.wait = 2.5 + Math.random()*10; }
      }
    }

    // cats and squirrels cross the yard now and then
    critterTimer -= dt;
    if (critterTimer <= 0) {
      const idle = critters.filter(c => !c.active);
      if (idle.length) {
        const c = idle[Math.floor(Math.random()*idle.length)];
        c.active = true;
        c.dir = Math.random() < 0.5 ? 1 : -1;
        c.speed = c.isCat ? 2.4 + Math.random()*2.0 : 3.2 + Math.random()*2.4;
        c.life = 0; c.hop = Math.random()*6.28;
        c.m.position.set(c.dir > 0 ? -16.5 : 16.5, 0, -3 + Math.random()*9);
        c.m.rotation.y = c.dir > 0 ? 0 : Math.PI;
        c.m.setEnabled(true);
      }
      critterTimer = 7 + Math.random()*15;
    }
    for (const c of critters) {
      if (!c.active) continue;
      c.life += dt;
      c.m.position.x += c.dir * c.speed * dt;
      const gait = c.life * (c.speed * 2.4) + c.hop;
      c.m.position.y = Math.abs(Math.sin(gait)) * 0.055;
      c.m.rotation.z = Math.sin(gait) * 0.05;
      if (Math.abs(c.m.position.x) > 17) { c.active = false; c.m.setEnabled(false); }
    }

    // bats come out in ones and twos, never all at once
    for (const b of bats) {
      if (!b.m.isEnabled()) {
        b.wait -= dt;
        if (b.wait <= 0 && !SKIP.has('bats')) {
          b.life = 0;
          b.dur = 5 + Math.random()*6;
          b.m.setEnabled(true);
          b.m.position.set(b.vx > 0 ? -26 : 26, b.y0, b.z0);
        }
      } else {
        b.life += dt;
        b.m.position.x += b.vx * dt;
        b.m.position.y = b.y0 + Math.sin(b.life*1.9 + b.ph) * 0.85;
        b.m.position.z = b.z0 + Math.sin(b.life*0.7 + b.ph) * 2.2;
        const flap = 0.55 + Math.abs(Math.sin(b.life * 11 + b.ph)) * 0.75;
        b.m.scaling.y = flap;
        if (b.life > b.dur || Math.abs(b.m.position.x) > 28) {
          b.m.setEnabled(false);
          b.wait = 6 + Math.random()*22;
        }
      }
    }

    // thunder
    strikeIn -= dt;
    if (strikeIn <= 0) {
      strikeIn = 16 + Math.random()*26;
      flash = 1;
      flashAgain = 0.11;                       // a second pulse, like real lightning
      // sound lags the light: close strikes arrive sooner than distant ones
      const near = Math.random() > 0.55;
      const delayMs = near ? 350 + Math.random()*900 : 1800 + Math.random()*2800;
      setTimeout(() => {
        if (scene && !scene.isDisposed && window.SFX && SFX.thunder) SFX.thunder(near);
      }, delayMs);
    }
    if (flash > 0) {
      flash = Math.max(0, flash - dt * 3.4);
      if (flashAgain > 0) { flashAgain -= dt; if (flashAgain <= 0) flash = Math.max(flash, 0.5); }
      const k = flash * flash;
      amb.intensity  = 0.24 + k * 3.4;
      moon.intensity = 0.55 + k * 2.8;
      skyMat.emissiveColor = new BABYLON.Color3(0.09 + k*0.80, 0.10 + k*0.78, 0.14 + k*0.70);
      if (flash === 0) {
        amb.intensity = 0.24;
        moon.intensity = 0.55;
        skyMat.emissiveColor = new BABYLON.Color3(0.09, 0.10, 0.14);
      }
    }
  });

  // ── walking ────────────────────────────────────────────────────────────────
  // The approach is the one scene you walk around in rather than look around
  // from a fixed spot. Keys move the camera on the ground plane; the house and
  // the boundary wall are solid.
  const keys = Object.create(null);
  const MOVE_KEYS = { w:1, a:1, s:1, d:1, arrowup:1, arrowdown:1, arrowleft:1, arrowright:1 };
  const onKeyDown = e => {
    const k = (e.key || '').toLowerCase();
    if (MOVE_KEYS[k]) { keys[k] = true; if (e.preventDefault) e.preventDefault(); }
  };
  const onKeyUp   = e => {
    const k = (e.key || '').toLowerCase();
    if (MOVE_KEYS[k]) keys[k] = false;
  };
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  scene.onDisposeObservable.add(() => {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    if (window.SFX && SFX.stopWeather) SFX.stopWeather();
    if (padEl && padEl.parentNode) padEl.parentNode.removeChild(padEl);
  });

  // ── thumbstick, for phones ─────────────────────────────────────────────────
  // An iPhone has no keyboard, so the same walking is driven by an on-screen
  // stick: drag it up to go forward, sideways to strafe. Turning is already
  // handled by dragging the canvas itself.
  const isTouch = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window;
  const stick = { x: 0, y: 0, active: false, id: null };
  let padEl = null, knobEl = null;

  if (isTouch) {
    padEl = document.createElement('div');
    padEl.id = 'ext-stick';
    padEl.style.cssText = [
      'position:fixed', 'left:18px', 'bottom:calc(18px + env(safe-area-inset-bottom))',
      'width:124px', 'height:124px', 'border-radius:50%',
      'background:rgba(18,16,13,0.40)', 'border:2px solid rgba(214,190,150,0.40)',
      'z-index:9998', 'touch-action:none', 'user-select:none', '-webkit-user-select:none',
      '-webkit-tap-highlight-color:transparent',
      'display:flex', 'align-items:center', 'justify-content:center'
    ].join(';');
    knobEl = document.createElement('div');
    knobEl.style.cssText = [
      'width:56px', 'height:56px', 'border-radius:50%',
      'background:rgba(224,200,160,0.58)', 'border:2px solid rgba(242,222,184,0.72)',
      'pointer-events:none'
    ].join(';');
    padEl.appendChild(knobEl);
    document.body.appendChild(padEl);

    const R = 42;
    const setFrom = (cx, cy) => {
      const r = padEl.getBoundingClientRect();
      let dx = cx - (r.left + r.width/2);
      let dy = cy - (r.top + r.height/2);
      const d = Math.hypot(dx, dy);
      if (d > R) { dx = dx / d * R; dy = dy / d * R; }
      stick.x = dx / R;
      stick.y = -dy / R;                 // up the screen is forward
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

  // leaving must take the stick with it, or it sits on top of every room after
  if (padEl) scene.onDisposeObservable.add(() => { if (padEl.parentNode) padEl.parentNode.removeChild(padEl); });

  const HOUSE = { x0: -7.15, x1: 7.15, z0: 8.95, z1: 18.05 };
  const WALK = 6.0;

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
    if (raw < 0.02) return;
    // keys always walk at full speed; the stick scales with how far it is pushed
    const mag = Math.min(1, raw);
    mx = mx / raw * mag; mz = mz / raw * mag;
    const fx = Math.sin(camYaw), fz = Math.cos(camYaw);
    const rx = fz, rz = -fx;
    let nx = camera.position.x + (fx*mz + rx*mx) * WALK * dt;
    let nz = camera.position.z + (fz*mz + rz*mx) * WALK * dt;

    if (nx > HOUSE.x0 && nx < HOUSE.x1 && nz > HOUSE.z0 && nz < HOUSE.z1) {
      const px = camera.position.x, pz = camera.position.z;
      if (px <= HOUSE.x0 || px >= HOUSE.x1) nx = px;
      else if (pz <= HOUSE.z0 || pz >= HOUSE.z1) nz = pz;
      else { nx = px; nz = pz; }
    }

    // the shut gate bars the way in
    if (typeof window.isIronGateOpen === 'function' && !window.isIronGateOpen() && Math.abs(nx) < 2.45) {
      const pz = camera.position.z;
      if ((pz <= -4.45 && nz > -4.45) || (pz >= -4.55 && nz < -4.55)) nz = pz;
    }

    if (nz > -4.2) {
      nx = Math.max(-16.4, Math.min(16.4, nx));
      nz = Math.min(28.6, nz);
    } else {
      nx = Math.max(-3.2, Math.min(3.2, nx));
      nz = Math.max(-32, nz);
    }

    camera.position.x = nx;
    camera.position.z = nz;
    applyRot();
  });

  // Only outside: without the room guard this fired 1.4s after the yard built,
  // so it could land in whatever room the player had stepped into by then.
  setTimeout(() => { if (window.showToast && state.currentRoom === 'exterior') showToast(isTouch ? 'Drag the stick to walk \u00b7 drag the view to look around' : 'W A S D or arrow keys to walk \u00b7 go round the side to reach the back'); }, 1400);

  // ── light budget ───────────────────────────────────────────────────────────
  // makeWindow gives every window its own point light. Fifteen of those plus the
  // moon, the fill, the flood and four wall lamps came to 23 lights, while the
  // materials cap at 8 — so Babylon silently dropped the moon and every wall
  // lamp and the flanks and rear rendered black. The panes stay emissive; their
  // lights go, and the cap is raised for headroom.
  scene.lights.slice().forEach(l => {
    if (/^ext_(win|wW|wE|wB|wD)\d+_L$/.test(l.name)) l.dispose();
  });
  scene.materials.forEach(m => { if (m.maxSimultaneousLights) m.maxSimultaneousLights = 16; });

  if (SKIP.size) {
    scene.meshes.forEach(m => {
      const n = m.name || '';
      if (SKIP.has('trees')    && n.indexOf('ext_tree') === 0) m.setEnabled(false);
      if (SKIP.has('leaves')   && (n.indexOf('ext_leaf') === 0 || n.indexOf('ext_airleaf') === 0)) m.setEnabled(false);
      if (SKIP.has('clouds')   && n.indexOf('ext_cloud') === 0) m.setEnabled(false);
      if (SKIP.has('sky')      && n === 'ext_sky') m.setEnabled(false);
      if (SKIP.has('treeline') && n === 'ext_treeline') m.setEnabled(false);
      if (SKIP.has('bats')     && n.indexOf('ext_bat') === 0) m.setEnabled(false);
      if (SKIP.has('path')     && n === 'ext_path') m.setEnabled(false);
      if (SKIP.has('gate')     && (n.indexOf('ext_gateleaf') === 0 || n.indexOf('ext_post') === 0 || n.indexOf('ext_cap') === 0)) m.setEnabled(false);
      if (SKIP.has('fence')    && n.indexOf('ext_fence') === 0) m.setEnabled(false);
    });
    if (SKIP.has('rain') && typeof rain !== 'undefined' && rain) rain.stop();
  }

  interactables.set('ext_lamp','windowlamp');
}
