function buildBedroom(){
  // ── HELGA'S BEDROOM ────────────────────────────────────────────────────────
  // Small, warm, and the only room in the house that is looked after. Between the
  // landing and the bathroom: in from the landing on the left, through to the
  // bathroom on the right. Four poster against the back wall, a table either side
  // of it, a wardrobe on the right wall, and a basket on the floor for Hans.
  const W=6, D=6, H=3.2;
  const V=BABYLON.Vector3;

  // ── surfaces ───────────────────────────────────────────────────────────────
  const wallM = pbr('bd_wallM', TEX.plaster_d, TEX.plaster_n, 2, 2, new BABYLON.Color3(0.30, 0.25, 0.24));
  const floorM = pbr('bd_floorM', TEX.wood_d, TEX.wood_n, 3, 3, new BABYLON.Color3(0.26, 0.17, 0.10));
  const ceilM = mat('bd_ceilM'); ceilM.diffuseColor = new BABYLON.Color3(0.30, 0.28, 0.25);
  const skirM = pbr('bd_skirM', TEX.darkwood_d, TEX.darkwood_n, 3, 1, new BABYLON.Color3(0.22, 0.15, 0.09));

  const floor = BABYLON.MeshBuilder.CreateGround('bd_floor', {width:W, height:D, subdivisions:2}, scene);
  floor.material = floorM; floor.receiveShadows = true;

  const ceil = BABYLON.MeshBuilder.CreatePlane('bd_ceil', {width:W, height:D}, scene);
  ceil.position.y = H; ceil.rotation.x = Math.PI/2; ceilM.backFaceCulling = false; ceil.material = ceilM;

  function bdWall(n, w, h, pos, ry){
    const m = BABYLON.MeshBuilder.CreatePlane(n, {width:w, height:h}, scene);
    m.position.copyFrom(pos); m.rotation.y = ry;
    const wm = wallM.clone(n + '_m'); wm.backFaceCulling = false; m.material = wm;
  }
  bdWall('bd_wB', W, H, new V(0, H/2, -D/2), 0);
  bdWall('bd_wF', W, H, new V(0, H/2, D/2), Math.PI);
  // left wall: in from the landing. right wall: through to the bathroom.
  doorwayWall('bd_wL', D, H, -W/2, 0, Math.PI/2, wallM, [{dx:-W/2, dz:0, dw:1.05, dh:2.15}]);
  doorwayWall('bd_wR', D, H,  W/2, 0, -Math.PI/2, wallM, [{dx: W/2, dz:0, dw:1.05, dh:2.15}]);

  buildDoor('door_landing',  -W/2, 0, Math.PI/2, 0.98, 2.10);
  buildDoor('door_bathroom',  W/2, 0, -Math.PI/2, 0.98, 2.10);

  // skirting, cornice
  [[W,0,-D/2+0.03,0],[W,0,D/2-0.03,0]].forEach(([w,x,z,ry],i) => {
    const s = BABYLON.MeshBuilder.CreateBox('bd_skirH'+i, {width:w, height:0.14, depth:0.05}, scene);
    s.position.set(x, 0.07, z); s.material = skirM; s.isPickable = false;
  });
  [[D,-W/2+0.03,0],[D,W/2-0.03,0]].forEach(([d,x,z],i) => {
    const s = BABYLON.MeshBuilder.CreateBox('bd_skirV'+i, {width:0.05, height:0.14, depth:d}, scene);
    s.position.set(x, 0.07, z); s.material = skirM; s.isPickable = false;
  });
  const cornM = mat('bd_cornM'); cornM.diffuseColor = new BABYLON.Color3(0.24, 0.22, 0.19);
  [[W,0,-D/2+0.07,0],[W,0,D/2-0.07,0]].forEach(([w,x,z],i) => {
    const c = BABYLON.MeshBuilder.CreateBox('bd_cornH'+i, {width:w, height:0.10, depth:0.14}, scene);
    c.position.set(x, H-0.05, z); c.material = cornM; c.isPickable = false;
  });
  [[D,-W/2+0.07,0],[D,W/2-0.07,0]].forEach(([d,x,z],i) => {
    const c = BABYLON.MeshBuilder.CreateBox('bd_cornV'+i, {width:0.14, height:0.10, depth:d}, scene);
    c.position.set(x, H-0.05, z); c.material = cornM; c.isPickable = false;
  });

  // ── the rug ────────────────────────────────────────────────────────────────
  const rugM = mat('bd_rugM');
  rugM.diffuseColor = new BABYLON.Color3(0.20, 0.09, 0.08);
  rugM.emissiveColor = new BABYLON.Color3(0.035, 0.016, 0.014);
  const rug = BABYLON.MeshBuilder.CreateBox('bd_rug', {width:2.1, height:0.012, depth:1.7}, scene);
  rug.position.set(0, 0.007, 0.35); rug.material = rugM; rug.isPickable = false;
  const rugEdgeM = mat('bd_rugEdgeM'); rugEdgeM.diffuseColor = new BABYLON.Color3(0.30, 0.16, 0.10);
  const rugEdge = BABYLON.MeshBuilder.CreateBox('bd_rugEdge', {width:1.9, height:0.013, depth:1.5}, scene);
  rugEdge.position.set(0, 0.008, 0.35); rugEdge.material = rugEdgeM; rugEdge.isPickable = false;

  // ── the four poster ────────────────────────────────────────────────────────
  const woodM = pbr('bd_woodM', TEX.darkwood_d, TEX.darkwood_n, 2, 2, new BABYLON.Color3(0.30, 0.20, 0.13));
  const clothM = mat('bd_clothM');
  clothM.diffuseColor = new BABYLON.Color3(0.22, 0.17, 0.20);
  clothM.emissiveColor = new BABYLON.Color3(0.040, 0.030, 0.036);
  clothM.specularColor = new BABYLON.Color3(0.03, 0.03, 0.03);
  clothM.backFaceCulling = false;
  const linenM = mat('bd_linenM');
  linenM.diffuseColor = new BABYLON.Color3(0.46, 0.43, 0.38);
  linenM.emissiveColor = new BABYLON.Color3(0.075, 0.070, 0.062);
  const quiltM = mat('bd_quiltM');
  quiltM.diffuseColor = new BABYLON.Color3(0.26, 0.11, 0.11);
  quiltM.emissiveColor = new BABYLON.Color3(0.055, 0.024, 0.024);
  quiltM.backFaceCulling = false;

  const BX = 0, BZ = -1.72;              // centre of the bed footprint
  const BW = 1.50, BL = 2.10;            // width across, length along z
  const postH = 2.34;

  // posts, with a turned ring at shoulder height
  const postParts = [];
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx, sz]) => {
    const px = BX + sx*(BW/2), pz = BZ + sz*(BL/2);
    const post = BABYLON.MeshBuilder.CreateCylinder('bd_post' + sx + sz, {diameterTop:0.062, diameterBottom:0.080, height:postH, tessellation:10}, scene);
    post.position.set(px, postH/2, pz); postParts.push(post);
    const ring = BABYLON.MeshBuilder.CreateTorus('bd_postRing' + sx + sz, {diameter:0.10, thickness:0.022, tessellation:10}, scene);
    ring.position.set(px, 1.28, pz); ring.rotation.x = Math.PI/2; postParts.push(ring);
    const finial = BABYLON.MeshBuilder.CreateSphere('bd_postFin' + sx + sz, {diameter:0.10, segments:8}, scene);
    finial.position.set(px, postH + 0.03, pz); postParts.push(finial);
  });
  const posts = BABYLON.Mesh.MergeMeshes(postParts, true, true, undefined, false, false);
  if (posts){ posts.name = 'bd_posts'; posts.material = woodM; posts.isPickable = true; }

  // tester and rails
  const tester = BABYLON.MeshBuilder.CreateBox('bd_tester', {width:BW+0.14, height:0.05, depth:BL+0.14}, scene);
  tester.position.set(BX, postH, BZ); tester.material = woodM; tester.isPickable = true;
  const canopy = BABYLON.MeshBuilder.CreateBox('bd_canopy', {width:BW+0.18, height:0.09, depth:BL+0.18}, scene);
  canopy.position.set(BX, postH - 0.07, BZ); canopy.material = clothM; canopy.isPickable = true;

  // drapes at the four corners, gathered to the posts
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx, sz], i) => {
    const d = BABYLON.MeshBuilder.CreateBox('bd_drape' + i, {width:0.19, height:1.80, depth:0.12}, scene);
    d.position.set(BX + sx*(BW/2 + 0.02), postH - 0.98, BZ + sz*(BL/2 + 0.02));
    d.rotation.y = sx*sz*0.18; d.rotation.z = sx*0.03;
    d.material = clothM; d.isPickable = true;
  });

  // bed frame, mattress, headboard, pillows, quilt
  const frame = BABYLON.MeshBuilder.CreateBox('bd_bedFrame', {width:BW, height:0.34, depth:BL}, scene);
  frame.position.set(BX, 0.28, BZ); frame.material = woodM; frame.isPickable = true;
  const head = BABYLON.MeshBuilder.CreateBox('bd_headboard', {width:BW+0.06, height:0.62, depth:0.08}, scene);
  head.position.set(BX, 0.94, BZ - BL/2 - 0.02); head.material = woodM; head.isPickable = true;
  const mattress = BABYLON.MeshBuilder.CreateBox('bd_mattress', {width:BW-0.06, height:0.20, depth:BL-0.10}, scene);
  mattress.position.set(BX, 0.55, BZ); mattress.material = linenM; mattress.isPickable = true;
  const quilt = BABYLON.MeshBuilder.CreateBox('bd_quilt', {width:BW-0.02, height:0.10, depth:1.34}, scene);
  quilt.position.set(BX, 0.66, BZ + 0.36); quilt.material = quiltM; quilt.isPickable = true;
  [-1, 1].forEach(s => {
    const p = BABYLON.MeshBuilder.CreateBox('bd_pillow' + s, {width:0.52, height:0.13, depth:0.30}, scene);
    p.position.set(BX + s*0.34, 0.70, BZ - BL/2 + 0.24);
    p.rotation.y = s*0.05; p.rotation.z = s*0.02;
    p.material = linenM; p.isPickable = true;
  });
  interactables.set('bd_posts', 'helga_bed');
  interactables.set('bd_bedFrame', 'helga_bed');
  interactables.set('bd_quilt', 'helga_bed');

  // ── a table either side of the bed ─────────────────────────────────────────
  const tblM = pbr('bd_tblM', TEX.darkwood_d, TEX.darkwood_n, 1, 1, new BABYLON.Color3(0.28, 0.19, 0.12));
  const brassM = mat('bd_brassM'); brassM.diffuseColor = new BABYLON.Color3(0.34, 0.27, 0.12);
  brassM.specularColor = new BABYLON.Color3(0.6, 0.52, 0.26); brassM.emissiveColor = new BABYLON.Color3(0.05, 0.04, 0.02);
  const waxM = mat('bd_waxM'); waxM.diffuseColor = new BABYLON.Color3(0.60, 0.56, 0.44);
  waxM.emissiveColor = new BABYLON.Color3(0.10, 0.09, 0.07);
  const flameM = mat('bd_flameM'); flameM.emissiveColor = new BABYLON.Color3(1.0, 0.72, 0.32);
  flameM.diffuseColor = new BABYLON.Color3(0, 0, 0);

  [-1, 1].forEach(s => {
    const tx = BX + s*(BW/2 + 0.36), tz = BZ - BL/2 + 0.22;
    const top = BABYLON.MeshBuilder.CreateBox('bd_tblTop' + s, {width:0.40, height:0.04, depth:0.36}, scene);
    top.position.set(tx, 0.54, tz); top.material = tblM; top.isPickable = true;
    for (const [lx, lz] of [[-1,-1],[1,-1],[-1,1],[1,1]]){
      const leg = BABYLON.MeshBuilder.CreateBox('bd_tblLeg' + s + lx + lz, {width:0.035, height:0.52, depth:0.035}, scene);
      leg.position.set(tx + lx*0.16, 0.26, tz + lz*0.14); leg.material = tblM; leg.isPickable = false;
    }
    const drawer = BABYLON.MeshBuilder.CreateBox('bd_tblDrawer' + s, {width:0.34, height:0.10, depth:0.02}, scene);
    drawer.position.set(tx, 0.45, tz + 0.19); drawer.material = tblM; drawer.isPickable = true;
    const knob = BABYLON.MeshBuilder.CreateSphere('bd_tblKnob' + s, {diameter:0.028, segments:6}, scene);
    knob.position.set(tx, 0.45, tz + 0.205); knob.material = brassM; knob.isPickable = false;
    interactables.set('bd_tblTop' + s, 'helga_bedside');
  });

  // left table: the candle that is always lit, and her comb
  const cHold = BABYLON.MeshBuilder.CreateCylinder('bd_candleHold', {diameterTop:0.075, diameterBottom:0.09, height:0.035, tessellation:10}, scene);
  cHold.position.set(BX - (BW/2 + 0.36), 0.575, BZ - BL/2 + 0.20); cHold.material = brassM; cHold.isPickable = false;
  const candle = BABYLON.MeshBuilder.CreateCylinder('bd_candle', {diameter:0.045, height:0.13, tessellation:8}, scene);
  candle.position.set(BX - (BW/2 + 0.36), 0.655, BZ - BL/2 + 0.20); candle.material = waxM; candle.isPickable = false;
  const flame = BABYLON.MeshBuilder.CreateSphere('bd_flame', {diameter:0.032, segments:6}, scene);
  flame.position.set(BX - (BW/2 + 0.36), 0.735, BZ - BL/2 + 0.20); flame.scaling.y = 1.5; flame.material = flameM; flame.isPickable = false;
  const comb = BABYLON.MeshBuilder.CreateBox('bd_comb', {width:0.12, height:0.012, depth:0.035}, scene);
  comb.position.set(BX - (BW/2 + 0.30), 0.566, BZ - BL/2 + 0.34); comb.rotation.y = 0.4; comb.material = brassM; comb.isPickable = false;

  // right table: a cup and a small book
  const cupM = mat('bd_cupM'); cupM.diffuseColor = new BABYLON.Color3(0.44, 0.42, 0.38);
  const cup = BABYLON.MeshBuilder.CreateCylinder('bd_cup', {diameterTop:0.06, diameterBottom:0.045, height:0.07, tessellation:10}, scene);
  cup.position.set(BX + (BW/2 + 0.30), 0.595, BZ - BL/2 + 0.18); cup.material = cupM; cup.isPickable = false;
  const bookM = mat('bd_bookM'); bookM.diffuseColor = new BABYLON.Color3(0.16, 0.09, 0.07);
  const book = BABYLON.MeshBuilder.CreateBox('bd_book', {width:0.14, height:0.03, depth:0.19}, scene);
  book.position.set(BX + (BW/2 + 0.40), 0.575, BZ - BL/2 + 0.33); book.rotation.y = -0.25; book.material = bookM; book.isPickable = false;

  // ── the wardrobe, on the right wall toward the front ───────────────────────
  const WD = { x: W/2 - 0.30, z: 1.90, w: 0.56, h: 1.86, d: 1.06 };
  const ward = BABYLON.MeshBuilder.CreateBox('bd_wardrobe', {width:WD.w, height:WD.h, depth:WD.d}, scene);
  ward.position.set(WD.x, WD.h/2, WD.z); ward.material = woodM; ward.isPickable = true;
  const wardCorn = BABYLON.MeshBuilder.CreateBox('bd_wardCorn', {width:WD.w+0.06, height:0.07, depth:WD.d+0.06}, scene);
  wardCorn.position.set(WD.x, WD.h+0.02, WD.z); wardCorn.material = woodM; wardCorn.isPickable = true;
  // two doors on the room side, one ajar
  [-1, 1].forEach(s => {
    const dr = BABYLON.MeshBuilder.CreateBox('bd_wardDoor' + s, {width:0.03, height:WD.h-0.14, depth:WD.d/2 - 0.04}, scene);
    dr.position.set(WD.x - WD.w/2 - 0.02, WD.h/2, WD.z + s*(WD.d/4));
    if (s < 0) { dr.rotation.y = -0.34; dr.position.z -= 0.05; dr.position.x -= 0.07; }
    dr.material = woodM; dr.isPickable = true;
    const kn = BABYLON.MeshBuilder.CreateSphere('bd_wardKnob' + s, {diameter:0.035, segments:6}, scene);
    kn.position.set(dr.position.x - 0.03, WD.h/2, dr.position.z + (s < 0 ? 0.16 : -0.16));
    kn.material = brassM; kn.isPickable = false;
  });
  interactables.set('bd_wardrobe', 'helga_wardrobe');
  interactables.set('bd_wardDoor-1', 'helga_wardrobe');

  // ── the covered mirror, on the front wall, facing the bed ──────────────────
  // It was in the bathroom. Here it faces the foot of the bed, so it is the thing
  // you look at when you sit up, and the sheet is the last thing you see before
  // the candle goes out.
  makeHauntedMirror('bd_hauntMirror', 0.35, 1.55, D/2 - 0.09, Math.PI);

  // ── Hans's basket ──────────────────────────────────────────────────────────
  const basketM = mat('bd_basketM');
  basketM.diffuseColor = new BABYLON.Color3(0.30, 0.22, 0.12);
  basketM.emissiveColor = new BABYLON.Color3(0.055, 0.040, 0.022);
  basketM.backFaceCulling = false;
  const HB = { x: -1.62, z: 1.02 };
  const basket = BABYLON.MeshBuilder.CreateTorus('bd_catBasket', {diameter:0.54, thickness:0.13, tessellation:16}, scene);
  basket.position.set(HB.x, 0.115, HB.z); basket.rotation.x = Math.PI/2; basket.scaling.y = 1;
  basket.material = basketM; basket.isPickable = true;
  const basketBase = BABYLON.MeshBuilder.CreateCylinder('bd_catBase', {diameter:0.52, height:0.05, tessellation:16}, scene);
  basketBase.position.set(HB.x, 0.028, HB.z); basketBase.material = basketM; basketBase.isPickable = true;
  const blanketM = mat('bd_blanketM');
  blanketM.diffuseColor = new BABYLON.Color3(0.34, 0.20, 0.18);
  blanketM.emissiveColor = new BABYLON.Color3(0.060, 0.036, 0.032);
  const blanket = BABYLON.MeshBuilder.CreateSphere('bd_catBlanket', {diameter:0.42, segments:10}, scene);
  blanket.position.set(HB.x, 0.075, HB.z); blanket.scaling.y = 0.38; blanket.material = blanketM; blanket.isPickable = true;
  // a second blanket, folded small, at the foot of the bed
  const folded = BABYLON.MeshBuilder.CreateBox('bd_foldedBlanket', {width:0.30, height:0.07, depth:0.22}, scene);
  folded.position.set(BX + 0.52, 0.74, BZ + BL/2 - 0.22); folded.material = blanketM; folded.isPickable = false;
  interactables.set('bd_catBasket', 'hans_bed');
  interactables.set('bd_catBlanket', 'hans_bed');

  // ── light ──────────────────────────────────────────────────────────────────
  const amb = new BABYLON.HemisphericLight('bd_amb', new V(0, 1, 0), scene);
  amb.intensity = 0.86; amb.diffuse = new BABYLON.Color3(0.64, 0.54, 0.46);
  amb.groundColor = new BABYLON.Color3(0.22, 0.17, 0.14);
  const candleL = new BABYLON.PointLight('bd_candleL', new V(BX - (BW/2 + 0.36), 0.80, BZ - BL/2 + 0.20), scene);
  candleL.diffuse = new BABYLON.Color3(0.95, 0.66, 0.36);
  candleL.specular = new BABYLON.Color3(0.20, 0.14, 0.08);
  candleL.intensity = 1.15; candleL.range = 7.5;
  // the candle flickers, on its own sine
  scene.registerBeforeRender(() => {
    if (scene.isDisposed) return;
    const t = performance.now() / 1000;
    candleL.intensity = 1.10 + Math.sin(t*7.3)*0.06 + Math.sin(t*2.1)*0.05;
    if (flame) flame.scaling.y = 1.5 + Math.sin(t*9.1)*0.16;
  });

  makeRoomSwitch('bedroom', -W/2 + 0.16, 1.30, 0.78, Math.PI/2);
}
