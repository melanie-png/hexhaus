function buildExterior(){
  // ── THE APPROACH ───────────────────────────────────────────────────────────
  // Night, outside. You arrive on the path, the house sits at +Z, the door
  // leads into the entrance hall. Rooms look toward +Z at camYaw = PI.
  const W=30, D=26, H=9;

  // outside sky and thinner fog than the interiors
  scene.clearColor = new BABYLON.Color4(0.015,0.025,0.055,1);
  scene.fogMode    = BABYLON.Scene.FOGMODE_EXP2;
  scene.fogColor   = new BABYLON.Color3(0.04,0.06,0.11);
  scene.fogDensity = 0.011;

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

  const skyDome = BABYLON.MeshBuilder.CreateSphere('ext_sky', {diameter: 480, segments: 32, sideOrientation: BABYLON.Mesh.BACKSIDE}, scene);
  skyDome.material = skyMat;
  skyDome.infiniteDistance = true;
  skyDome.isPickable = false;
  skyDome.applyFog = false;

  const groundM = pbr('ext_gndM', TEX.rock_d, TEX.rock_n, 10, 10, new BABYLON.Color3(0.34,0.37,0.27));
  groundM.specularColor = new BABYLON.Color3(0.02,0.02,0.02);

  const pathM = pbr('ext_pathM', TEX.rock_d, TEX.rock_n, 2, 14, new BABYLON.Color3(0.50,0.44,0.34));
  pathM.specularColor = new BABYLON.Color3(0.05,0.05,0.04);

  const wallM = pbr('ext_wallM', TEX.plaster_d, TEX.plaster_n, 4, 3, new BABYLON.Color3(0.66,0.66,0.58));
  const roofM = pbr('ext_roofM', TEX.darkwood_d, TEX.darkwood_n, 8, 4, new BABYLON.Color3(0.26,0.21,0.17));
  const stoneM = pbr('ext_stoneM', TEX.mstone_d, TEX.mstone_n, 3, 3, new BABYLON.Color3(0.52,0.50,0.45));
  const barkM = mat('ext_barkM'); barkM.diffuseColor=new BABYLON.Color3(0.07,0.055,0.045); barkM.specularColor=new BABYLON.Color3(0.01,0.01,0.01);

  // ── ground and path ────────────────────────────────────────────────────────
  const gnd = BABYLON.MeshBuilder.CreateGround('ext_ground',{width:W,height:D,subdivisions:8},scene);
  gnd.material = groundM; gnd.receiveShadows = true;

  const path = BABYLON.MeshBuilder.CreateGround('ext_path',{width:2.8,height:20,subdivisions:4},scene);
  path.material = pathM; path.position.set(0,0.012,1.5);

  // ── the house ──────────────────────────────────────────────────────────────
  // body: front face lands on z = +9
  const body = BABYLON.MeshBuilder.CreateBox('ext_body',{width:14,height:7,depth:9},scene);
  body.material = wallM; body.position.set(0,3.5,13.5);

  // stone plinth so the house sits on the ground
  const plinth = BABYLON.MeshBuilder.CreateBox('ext_plinth',{width:14.4,height:0.5,depth:9.4},scene);
  plinth.material = stoneM; plinth.position.set(0,0.25,13.5);

  // gable roof, two slopes
  const slopeLen = Math.sqrt(2.6*2.6 + 4.6*4.6);
  for(const s of [-1,1]){
    const sl = BABYLON.MeshBuilder.CreateBox('ext_roof'+(s<0?'L':'R'),{width:15.2,height:0.3,depth:slopeLen},scene);
    sl.material = roofM;
    sl.position.set(0, 8.3, 13.5 + s*2.3);
    sl.rotation.x = s * Math.atan2(2.6,4.6) * -1;
  }

  // door into the entrance hall
  buildDoor('door_entrance', 0, 9, Math.PI, 1.35, 2.5);

  // stone step and porch light
  const step = BABYLON.MeshBuilder.CreateBox('ext_step',{width:2.6,height:0.18,depth:0.9},scene);
  step.material = stoneM; step.position.set(0,0.09,8.45);
  const lamp = BABYLON.MeshBuilder.CreateSphere('ext_lamp',{diameter:0.22,segments:8},scene);
  lamp.material = emitM('ext_lampM',0.95,0.72,0.35,0.9); lamp.position.set(0,3.1,8.75);
  const lampL = new BABYLON.PointLight('ext_lampL',new BABYLON.Vector3(0,3.0,8.6),scene);
  lampL.diffuse=new BABYLON.Color3(1.0,0.72,0.36); lampL.intensity=1.5; lampL.range=9;

  // windows: two lit, the rest dark
  makeWindow('ext_win1', -4.2, 4.6, 9.02, Math.PI);
  makeWindow('ext_win2',  4.2, 4.6, 9.02, Math.PI);
  makeWindow('ext_win3', -4.2, 2.0, 9.02, Math.PI);
  makeWindow('ext_win4',  4.2, 2.0, 9.02, Math.PI);
  makeWindow('ext_win5',  0,   5.6, 9.02, Math.PI);

  // one window glows, the others are dead
  const lit = BABYLON.MeshBuilder.CreatePlane('ext_lit',{width:0.95,height:1.55},scene);
  lit.material = emitM('ext_litM',0.92,0.66,0.30,0.75);
  lit.position.set(4.2,4.6,9.04); lit.rotation.y = Math.PI;

  // ── gate ───────────────────────────────────────────────────────────────────
  for(const s of [-1,1]){
    const post = BABYLON.MeshBuilder.CreateBox('ext_post'+(s<0?'L':'R'),{width:0.55,height:2.3,depth:0.55},scene);
    post.material = stoneM; post.position.set(s*2.4,1.15,-4.5);
    const cap = BABYLON.MeshBuilder.CreateBox('ext_cap'+(s<0?'L':'R'),{width:0.72,height:0.16,depth:0.72},scene);
    cap.material = stoneM; cap.position.set(s*2.4,2.38,-4.5);
  }
  for(let i=0;i<7;i++){
    const bar = BABYLON.MeshBuilder.CreateBox('ext_bar'+i,{width:0.05,height:1.9,depth:0.05},scene);
    bar.material = barkM; bar.position.set(-1.9+i*0.63,1.0,-4.5);
  }

  // ── trees framing the path ─────────────────────────────────────────────────
  function tree(name, x, z, h){
    const tr = BABYLON.MeshBuilder.CreateCylinder(name+'_tr',{height:h,diameterTop:0.16,diameterBottom:0.38,tessellation:7},scene);
    tr.material = barkM; tr.position.set(x,h/2,z);
    for(let b=0;b<5;b++){
      const len = 1.1 + Math.random()*1.4;
      const br = BABYLON.MeshBuilder.CreateCylinder(name+'_br'+b,{height:len,diameterTop:0.03,diameterBottom:0.10,tessellation:5},scene);
      br.material = barkM;
      const ang = Math.random()*Math.PI*2;
      br.position.set(x + Math.cos(ang)*0.45, h*0.62 + Math.random()*h*0.3, z + Math.sin(ang)*0.45);
      br.rotation.z = (Math.random()-0.5)*1.1;
      br.rotation.x = (Math.random()-0.5)*1.1;
    }
  }
  tree('ext_tree1', -8.5, 2, 7.5);
  tree('ext_tree2',  8.8, 0, 8.2);
  tree('ext_tree3', -11,  -6, 6.4);
  tree('ext_tree4',  11.5,-7, 7.0);
  tree('ext_tree5', -6.2, 6.5, 5.6);
  tree('ext_tree6',  6.6, 7.0, 6.0);

  // ── scattered leaves and stones ────────────────────────────────────────────
  for(let i=0;i<40;i++){
    const lf = BABYLON.MeshBuilder.CreateBox('ext_leaf'+i,{width:0.11,height:0.012,depth:0.16},scene);
    lf.material = mat('ext_leafM'+i);
    lf.material.diffuseColor = new BABYLON.Color3(0.24,0.15,0.07);
    lf.material.specularColor = new BABYLON.Color3(0.01,0.01,0.01);
    lf.position.set((Math.random()-0.5)*W*0.85, 0.02, (Math.random()-0.5)*D*0.8);
    lf.rotation.y = Math.random()*Math.PI;
  }

  // ── light ──────────────────────────────────────────────────────────────────
  const moon = new BABYLON.DirectionalLight('ext_moon', new BABYLON.Vector3(-0.35,-1,0.55), scene);
  moon.diffuse = new BABYLON.Color3(0.52,0.62,0.88); moon.intensity = 3.4;
  const amb = new BABYLON.HemisphericLight('ext_amb', new BABYLON.Vector3(0,1,0), scene);
  amb.intensity = 0.95; amb.diffuse = new BABYLON.Color3(0.30,0.38,0.55);
  amb.groundColor = new BABYLON.Color3(0.12,0.13,0.10);

  // lamp flicker, same idiom as the interiors
  let ft=0;
  scene.registerBeforeRender(()=>{
    ft += engine.getDeltaTime()*0.001;
    lampL.intensity = 1.5 + 0.22*(Math.sin(ft*2.3)*0.6 + Math.sin(ft*5.1)*0.4);
  });

  const flood = new BABYLON.PointLight('ext_flood', new BABYLON.Vector3(0,4.5,4.5), scene);
  flood.diffuse = new BABYLON.Color3(0.40,0.50,0.75); flood.intensity = 2.6; flood.range = 22;

  interactables.set('ext_lamp','windowlamp');
}
