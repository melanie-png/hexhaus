function buildKitchen(){
  const W=14, D=12, H=4.0;
  const wallM = pbr('k_wallM', TEX.mstone_d, TEX.mstone_n, 2, 2, new BABYLON.Color3(0.25,0.28,0.30));
  const floorM = pbr('k_floorM', TEX.stone_d, TEX.stone_n, 4, 3, new BABYLON.Color3(0.22,0.24,0.26));
  const ceilM = pbr('k_ceilM', TEX.beam_d, TEX.beam_n, 3, 3, new BABYLON.Color3(0.14,0.09,0.05));
  const woodM = pbr('k_woodM', TEX.darkwood_d, TEX.darkwood_n, 3, 2, new BABYLON.Color3(0.3,0.22,0.12));

  // Warm aged dark wood wainscot paneling materials (~1.05m tall)
  const panWoodM = pbr('k_panWoodM', TEX.darkwood_d, TEX.darkwood_n, 4, 1.5, new BABYLON.Color3(0.42, 0.28, 0.16));
  const panTrimM = pbr('k_panTrimM', TEX.wood_d, TEX.wood_n, 3, 1, new BABYLON.Color3(0.38, 0.24, 0.13));

  // Warm stone materials for masonry hearth, pillars, lintel and chimney breast blocks
  const hearthM = pbr('k_hearthM', TEX.mstone_d, TEX.mstone_n, 2, 2, new BABYLON.Color3(0.48, 0.42, 0.36));
  const stoneBlockM1 = pbr('k_sBlkM1', TEX.mstone_d, TEX.mstone_n, 1.5, 1.5, new BABYLON.Color3(0.52, 0.46, 0.39));
  const stoneBlockM2 = pbr('k_sBlkM2', TEX.rock_d, TEX.rock_n, 1.5, 1.5, new BABYLON.Color3(0.46, 0.40, 0.34));
  const keystoneM = pbr('k_keysM', TEX.mstone_d, TEX.mstone_n, 1, 1, new BABYLON.Color3(0.55, 0.48, 0.40));

  const floor=BABYLON.MeshBuilder.CreateGround('k_floor',{width:W,height:D,subdivisions:4},scene); floor.material=floorM; floor.receiveShadows=true;
  const ceil=BABYLON.MeshBuilder.CreatePlane('k_ceil',{width:W,height:D},scene); ceil.position.y=H; ceil.rotation.x=Math.PI/2; ceilM.backFaceCulling=false; ceil.material=ceilM;
  function kWall(n,w,h,pos,ry){ const m=BABYLON.MeshBuilder.CreatePlane(n,{width:w,height:h},scene); m.position.copyFrom(pos); m.rotation.y=ry; const wm=wallM.clone(n+'_m'); wm.backFaceCulling=false; m.material=wm; }
  kWall('k_wL',D,H,new BABYLON.Vector3(-W/2,H/2,0),Math.PI/2); kWall('k_wR',D,H,new BABYLON.Vector3(W/2,H/2,0),-Math.PI/2);
  doorwayWall('k_wF',W,H,0,D/2,Math.PI,wallM,[{dx:0,dz:D/2,dw:1.5,dh:2.5}]);
  doorwayWall('k_wB',W,H,0,-D/2,0,wallM,[{dx:-W/2+3,dz:-D/2,dw:1.3,dh:2.5}]);

  // ── Lower Wood Wainscot Paneling (~1.05m tall) ──
  // Left Wall Paneling (x = -W/2 = -7)
  const panL_back = BABYLON.MeshBuilder.CreateBox('k_panL_back', { width: 0.02, height: 1.05, depth: 12.0 }, scene);
  panL_back.position.set(-6.99, 0.525, 0); panL_back.material = panWoodM; panL_back.isPickable = false;
  const panL_base = BABYLON.MeshBuilder.CreateBox('k_panL_base', { width: 0.035, height: 0.12, depth: 12.0 }, scene);
  panL_base.position.set(-6.9825, 0.06, 0); panL_base.material = panTrimM; panL_base.isPickable = false;
  const panL_cap = BABYLON.MeshBuilder.CreateBox('k_panL_cap', { width: 0.045, height: 0.05, depth: 12.0 }, scene);
  panL_cap.position.set(-6.9775, 1.025, 0); panL_cap.material = panTrimM; panL_cap.isPickable = false;
  for (let i = 0; i < 6; i++) {
    const frame = BABYLON.MeshBuilder.CreateBox('k_panL_f' + i, { width: 0.015, height: 0.78, depth: 1.4 }, scene);
    frame.position.set(-6.97, 0.55, -5.0 + i * 2.0); frame.material = panTrimM; frame.isPickable = false;
  }

  // Right Wall Paneling (x = +W/2 = +7)
  const panR_back = BABYLON.MeshBuilder.CreateBox('k_panR_back', { width: 0.02, height: 1.05, depth: 12.0 }, scene);
  panR_back.position.set(6.99, 0.525, 0); panR_back.material = panWoodM; panR_back.isPickable = false;
  const panR_base = BABYLON.MeshBuilder.CreateBox('k_panR_base', { width: 0.035, height: 0.12, depth: 12.0 }, scene);
  panR_base.position.set(6.9825, 0.06, 0); panR_base.material = panTrimM; panR_base.isPickable = false;
  const panR_cap = BABYLON.MeshBuilder.CreateBox('k_panR_cap', { width: 0.045, height: 0.05, depth: 12.0 }, scene);
  panR_cap.position.set(6.9775, 1.025, 0); panR_cap.material = panTrimM; panR_cap.isPickable = false;
  for (let i = 0; i < 6; i++) {
    const frame = BABYLON.MeshBuilder.CreateBox('k_panR_f' + i, { width: 0.015, height: 0.78, depth: 1.4 }, scene);
    frame.position.set(6.97, 0.55, -5.0 + i * 2.0); frame.material = panTrimM; frame.isPickable = false;
  }

  // Front-Left Wall Paneling (z = +D/2 = +6, x = -7.0 to -0.78)
  const panFL_back = BABYLON.MeshBuilder.CreateBox('k_panFL_back', { width: 6.22, height: 1.05, depth: 0.02 }, scene);
  panFL_back.position.set(-3.89, 0.525, 5.99); panFL_back.material = panWoodM; panFL_back.isPickable = false;
  const panFL_base = BABYLON.MeshBuilder.CreateBox('k_panFL_base', { width: 6.22, height: 0.12, depth: 0.035 }, scene);
  panFL_base.position.set(-3.89, 0.06, 5.9825); panFL_base.material = panTrimM; panFL_base.isPickable = false;
  const panFL_cap = BABYLON.MeshBuilder.CreateBox('k_panFL_cap', { width: 6.22, height: 0.05, depth: 0.045 }, scene);
  panFL_cap.position.set(-3.89, 1.025, 5.9775); panFL_cap.material = panTrimM; panFL_cap.isPickable = false;
  [-5.8, -3.89, -1.98].forEach((fx, fi) => {
    const frame = BABYLON.MeshBuilder.CreateBox('k_panFL_f' + fi, { width: 1.3, height: 0.78, depth: 0.015 }, scene);
    frame.position.set(fx, 0.55, 5.97); frame.material = panTrimM; frame.isPickable = false;
  });

  // Front-Right Wall Paneling (z = +D/2 = +6, x = +0.78 to +7.0)
  const panFR_back = BABYLON.MeshBuilder.CreateBox('k_panFR_back', { width: 6.22, height: 1.05, depth: 0.02 }, scene);
  panFR_back.position.set(3.89, 0.525, 5.99); panFR_back.material = panWoodM; panFR_back.isPickable = false;
  const panFR_base = BABYLON.MeshBuilder.CreateBox('k_panFR_base', { width: 6.22, height: 0.12, depth: 0.035 }, scene);
  panFR_base.position.set(3.89, 0.06, 5.9825); panFR_base.material = panTrimM; panFR_base.isPickable = false;
  const panFR_cap = BABYLON.MeshBuilder.CreateBox('k_panFR_cap', { width: 6.22, height: 0.05, depth: 0.045 }, scene);
  panFR_cap.position.set(3.89, 1.025, 5.9775); panFR_cap.material = panTrimM; panFR_cap.isPickable = false;
  [1.98, 3.89, 5.8].forEach((fx, fi) => {
    const frame = BABYLON.MeshBuilder.CreateBox('k_panFR_f' + fi, { width: 1.3, height: 0.78, depth: 0.015 }, scene);
    frame.position.set(fx, 0.55, 5.97); frame.material = panTrimM; frame.isPickable = false;
  });

  // ── house elements ──
  makeWeb('el_kit_web1',-6.75,3.55,-5.6,0,0.95);
  makeDust('el_kit_dust',3.2,2.3,-5.35);
  makeWax('el_kit_wax1',4.5,-5.85,0.10);
  makePotionShelf('el_kit_potions',-6.85,1.5,-1.0,Math.PI/2);
  makeHerbBundles('el_kit_herbs',[[-2.5,3.35,-2.5],[0.5,3.30,-3.0],[2.6,3.28,-1.6]]);
  makeSaltLine('el_kit_salt',4.5,-5.72,0,1.5);
  makeRat('el_kit_rat',[{x:1.0,z:-5.35},{x:4.3,z:-5.45},{x:6.4,z:-5.4},{x:3.0,z:-5.4}],5);
  [-4,-1,2].forEach(bx=>{ const b=BABYLON.MeshBuilder.CreateBox('k_beam'+bx,{width:0.28,height:0.26,depth:D},scene); b.position.set(bx,H-0.14,0); const bm=mat('k_bm'+bx); bm.diffuseColor=new BABYLON.Color3(0.14,0.07,0.03); b.material=bm; });

  // Open stone fireplace with substantial chimney breast and visible stone masonry
  const sootM=mat('k_sootM'); sootM.diffuseColor=new BABYLON.Color3(0.02,0.02,0.02);
  [-1.55,1.55].forEach((px,pi)=>{
    const pillar=BABYLON.MeshBuilder.CreateBox('k_hpil'+pi,{width:0.7,height:2.6,depth:0.75},scene); pillar.position.set(px,1.3,-D/2+0.45); pillar.material=hearthM;
  });
  const lintel=BABYLON.MeshBuilder.CreateBox('k_hlintel',{width:3.8,height:0.5,depth:0.75},scene); lintel.position.set(0,2.85,-D/2+0.45); lintel.material=hearthM;
  const chimney=BABYLON.MeshBuilder.CreateBox('k_hchin',{width:3.2,height:1.15,depth:0.8},scene); chimney.position.set(0,3.62,-D/2+0.45); chimney.material=hearthM;
  const fireback=BABYLON.MeshBuilder.CreatePlane('k_hback',{width:2.4,height:2.6},scene); fireback.position.set(0,1.3,-D/2+0.06); fireback.material=sootM;
  const hearth=BABYLON.MeshBuilder.CreateBox('k_hearth',{width:3.6,height:0.07,depth:1.05},scene); hearth.position.set(0,0.035,-D/2+0.62); hearth.material=hearthM;

  // ── Substantial Masonry Details & Chamfer-like Blocks ──
  // 1. Pillar Masonry Courses (6 vertical courses per pillar)
  for (let c = 0; c < 6; c++) {
    const cy = 0.25 + c * 0.42;
    const sm = (c % 2 === 0) ? stoneBlockM1 : stoneBlockM2;

    // Left pillar front block
    const lpBlk = BABYLON.MeshBuilder.CreateBox('k_lpBlk_' + c, { width: 0.72, height: 0.38, depth: 0.04 }, scene);
    lpBlk.position.set(-1.55, cy, -D/2 + 0.84); lpBlk.material = sm; lpBlk.isPickable = false;
    // Left pillar outer quoin
    const lpQ = BABYLON.MeshBuilder.CreateBox('k_lpQ_' + c, { width: 0.04, height: 0.38, depth: 0.76 }, scene);
    lpQ.position.set(-1.92, cy, -D/2 + 0.45); lpQ.material = sm; lpQ.isPickable = false;

    // Right pillar front block
    const rpBlk = BABYLON.MeshBuilder.CreateBox('k_rpBlk_' + c, { width: 0.72, height: 0.38, depth: 0.04 }, scene);
    rpBlk.position.set(1.55, cy, -D/2 + 0.84); rpBlk.material = sm; rpBlk.isPickable = false;
    // Right pillar outer quoin
    const rpQ = BABYLON.MeshBuilder.CreateBox('k_rpQ_' + c, { width: 0.04, height: 0.38, depth: 0.76 }, scene);
    rpQ.position.set(1.92, cy, -D/2 + 0.45); rpQ.material = sm; rpQ.isPickable = false;
  }

  // 2. Lintel Voussoir Stones & Central Keystone across width = 3.8
  const keystone = BABYLON.MeshBuilder.CreateBox('k_keystone', { width: 0.52, height: 0.56, depth: 0.08 }, scene);
  keystone.position.set(0, 2.85, -D/2 + 0.85); keystone.material = keystoneM; keystone.isPickable = false;

  [-1.6, -1.1, -0.6, 0.6, 1.1, 1.6].forEach((vx, vi) => {
    const voussoir = BABYLON.MeshBuilder.CreateBox('k_voussoir_' + vi, { width: 0.46, height: 0.50, depth: 0.05 }, scene);
    voussoir.position.set(vx, 2.85, -D/2 + 0.84); voussoir.material = (vi % 2 === 0) ? stoneBlockM1 : stoneBlockM2; voussoir.isPickable = false;
  });

  // 3. Stone Corbels under Mantel Shelf
  [-1.6, 1.6].forEach((cx, ci) => {
    const corbel = BABYLON.MeshBuilder.CreateBox('k_corbel_' + ci, { width: 0.3, height: 0.35, depth: 0.25 }, scene);
    corbel.position.set(cx, 2.95, -D/2 + 0.72); corbel.material = keystoneM; corbel.isPickable = false;
  });

  // 4. Substantial Chimney Breast Quoins and Rustic Ashlar Masonry
  [3.3, 3.5, 3.7, 3.9].forEach((qy, qi) => {
    const lQuoin = BABYLON.MeshBuilder.CreateBox('k_cql_' + qi, { width: 0.35, height: 0.18, depth: 0.82 }, scene);
    lQuoin.position.set(-1.52, qy, -D/2 + 0.45); lQuoin.material = stoneBlockM1; lQuoin.isPickable = false;

    const rQuoin = BABYLON.MeshBuilder.CreateBox('k_cqr_' + qi, { width: 0.35, height: 0.18, depth: 0.82 }, scene);
    rQuoin.position.set(1.52, qy, -D/2 + 0.45); rQuoin.material = stoneBlockM1; rQuoin.isPickable = false;
  });

  // Front face ashlar stone blocks on upper chimney breast
  [
    { y: 3.35, xs: [-0.9, 0, 0.9], w: 0.8 },
    { y: 3.55, xs: [-0.45, 0.45], w: 0.85 },
    { y: 3.75, xs: [-0.9, 0, 0.9], w: 0.8 },
    { y: 3.92, xs: [-0.45, 0.45], w: 0.85 }
  ].forEach((row, ri) => {
    row.xs.forEach((bx, bi) => {
      const blk = BABYLON.MeshBuilder.CreateBox(`k_cash_${ri}_${bi}`, { width: row.w, height: 0.16, depth: 0.04 }, scene);
      blk.position.set(bx, row.y, -D/2 + 0.86);
      blk.material = ((ri + bi) % 2 === 0) ? stoneBlockM1 : stoneBlockM2;
      blk.isPickable = false;
    });
  });

  const flogM=pbr('k_flogM',TEX.wood_d,TEX.wood_n,1,1,new BABYLON.Color3(0.22,0.14,0.07));
  [[-0.14,0.09,0.15],[0.13,0.09,-0.1],[0.0,0.22,0.03]].forEach(([lx,ly,lz],li)=>{
    const flog=BABYLON.MeshBuilder.CreateCylinder('k_flog'+li,{diameter:0.12,height:0.8,tessellation:7},scene); flog.rotation.z=Math.PI/2-0.12*li; flog.position.set(lx,ly,-D/2+0.45+lz); flog.material=flogM;
  });
  const flameM=mat('k_flameM'); flameM.emissiveColor=new BABYLON.Color3(0.2,0.9,0.25); flameM.diffuseColor=new BABYLON.Color3(0,0,0);
  const flames=[];
  [[-0.12,0.34,0.12],[0.1,0.44,-0.06],[0.0,0.28,0.0]].forEach(([fx,fh,fz],fi)=>{
    const fl=BABYLON.MeshBuilder.CreateCylinder('k_flame'+fi,{diameterTop:0,diameterBottom:0.16,height:fh,tessellation:7},scene);
    fl.position.set(fx,0.07+fh/2,-D/2+0.45+fz); fl.material=flameM; flames.push(fl);
  });
  const chainM=mat('k_chainM'); chainM.diffuseColor=new BABYLON.Color3(0.15,0.14,0.13); chainM.specularColor=new BABYLON.Color3(0.3,0.3,0.3);
  const cchain=BABYLON.MeshBuilder.CreateCylinder('k_cchain',{diameter:0.02,height:1.72,tessellation:6},scene); cchain.position.set(0,1.74,-D/2+0.5); cchain.material=chainM;
  const chring=BABYLON.MeshBuilder.CreateTorus('k_chring',{diameter:0.09,thickness:0.02,tessellation:8},scene); chring.position.set(0,0.92,-D/2+0.5); chring.material=chainM;
  const cauldM=mat('k_cauldM'); cauldM.diffuseColor=new BABYLON.Color3(0.08,0.06,0.08);
  const cauldron=BABYLON.MeshBuilder.CreateSphere('k_cauldron',{diameter:0.8,segments:12},scene); cauldron.position.set(0,0.6,-D/2+0.5); cauldron.scaling.y=0.7; cauldron.material=cauldM;
  const brewM=mat('k_brewM'); brewM.emissiveColor=new BABYLON.Color3(0.05,0.4,0.15); brewM.alpha=0.75;
  const brew=BABYLON.MeshBuilder.CreateDisc('k_brew',{radius:0.3,tessellation:16},scene); brew.position.set(0,0.84,-D/2+0.5); brew.rotation.x=Math.PI/2; brew.material=brewM;
  const smokeM=mat('k_smokeM'); smokeM.diffuseColor=new BABYLON.Color3(0.08,0.15,0.08); smokeM.emissiveColor=new BABYLON.Color3(0.03,0.08,0.03); smokeM.alpha=0.1;
  const smoke=BABYLON.MeshBuilder.CreateCylinder('k_smoke',{diameterTop:0.5,diameterBottom:0.1,height:1.5,tessellation:8},scene); smoke.position.set(0,1.3,-D/2+0.5); smoke.material=smokeM;
  // Mantel shelf with candles and jars
  const mantel=BABYLON.MeshBuilder.CreateBox('k_hmantel',{width:4.2,height:0.1,depth:0.6},scene); mantel.position.set(0,3.15,-D/2+0.5); mantel.material=woodM;
  const cndM=mat('k_cndM'); cndM.emissiveColor=new BABYLON.Color3(1.0,0.75,0.35); cndM.diffuseColor=new BABYLON.Color3(0,0,0);
  [-1.3,1.3].forEach((cx,ci)=>{
    const st=BABYLON.MeshBuilder.CreateCylinder('k_hcand'+ci,{diameter:0.05,height:0.22,tessellation:8},scene); st.position.set(cx,3.31,-D/2+0.5); st.material=chainM;
    const tip=BABYLON.MeshBuilder.CreateSphere('k_hflame'+ci,{diameter:0.045,segments:6},scene); tip.position.set(cx,3.45,-D/2+0.5); tip.material=cndM;
  });
  [-0.5,0.0,0.5].forEach((jx,ji)=>{
    const jar=BABYLON.MeshBuilder.CreateCylinder('k_hjar'+ji,{diameterTop:0.05,diameterBottom:0.06,height:0.14,tessellation:8},scene); jar.position.set(jx,3.27,-D/2+0.5);
    const jm=mat('k_hjm'+ji); jm.diffuseColor=new BABYLON.Color3(0.3+Math.random()*0.3,0.12+Math.random()*0.12,0.05+Math.random()*0.1); jar.material=jm;
  });

  // Copper pot rack
  const rackM=mat('k_rackM'); rackM.diffuseColor=new BABYLON.Color3(0.3,0.18,0.08); rackM.specularColor=new BABYLON.Color3(0.3,0.2,0.1);
  const rackBar=BABYLON.MeshBuilder.CreateBox('k_rack',{width:3.5,height:0.06,depth:0.06},scene); rackBar.position.set(0,H-0.6,0); rackBar.material=rackM;
  [-1.6,1.6].forEach((cx,ci)=>{ const ch=BABYLON.MeshBuilder.CreateCylinder('k_rackchain'+ci,{diameter:0.012,height:0.6,tessellation:6},scene); ch.position.set(cx,H-0.3,0); ch.material=rackM; });
  for(let p=0;p<5;p++){ const px=-1.5+p*0.75;
    const pan=BABYLON.MeshBuilder.CreateCylinder('k_pan'+p,{diameterTop:0.3,diameterBottom:0.25,height:0.12,tessellation:12},scene); pan.position.set(px,H-0.9,0); pan.material=rackM;
    const hook=BABYLON.MeshBuilder.CreateCylinder('k_hook'+p,{diameter:0.01,height:0.3,tessellation:4},scene); hook.position.set(px,H-0.75,0); hook.material=rackM;
  }

  // Leaded window
  makeWindow('k_win', -W/2 + 0.02, 2.0, 0, Math.PI/2, 2.0, 2.4, {seed:37, glow:0.44, cols:2, rows:3, tw:320, th:380});
  for(let h=0;h<3;h++){ const herb=BABYLON.MeshBuilder.CreateCylinder('k_winHerb'+h,{diameterTop:0.03,diameterBottom:0.06,height:0.25,tessellation:6},scene); herb.position.set(-W/2+0.15,0.85,-0.5+h*0.5); const hm=mat('k_whm'+h); hm.diffuseColor=new BABYLON.Color3(0.25,0.3,0.12); herb.material=hm; }

  // Butcher's block
  const blockM=pbr('k_blockM',TEX.wood_d,TEX.wood_n,2,1,new BABYLON.Color3(0.32,0.24,0.14));
  const block=BABYLON.MeshBuilder.CreateBox('k_block',{width:1.5,height:0.9,depth:1.0},scene); block.position.set(W/2-2,0.45,1); block.material=blockM;
  const cleaverM=mat('k_cleaverM'); cleaverM.diffuseColor=new BABYLON.Color3(0.44,0.46,0.48); cleaverM.specularColor=new BABYLON.Color3(0.85,0.85,0.85); cleaverM.specularPower=64;
  const bHandleM=mat('k_bHandleM'); bHandleM.diffuseColor=new BABYLON.Color3(0.16,0.10,0.06);
  // three cleavers standing in the butcher's block, blade down
  [[-0.30,0.30,0.12],[0.02,0.18,-0.10],[0.34,0.42,0.20]].forEach(([dx,dz,tilt],ci)=>{
    const cl=BABYLON.MeshBuilder.CreateBox('k_cleaver'+ci,{width:0.035,height:0.26,depth:0.16},scene);
    cl.position.set(W/2-2+dx,0.955,0.9+dz); cl.rotation.x=tilt; cl.material=cleaverM;
    const ch=BABYLON.MeshBuilder.CreateBox('k_cleaverHandle'+ci,{width:0.03,height:0.15,depth:0.045},scene);
    ch.position.set(W/2-2+dx,1.16,0.9+dz+Math.sin(tilt)*0.13); ch.rotation.x=tilt; ch.material=bHandleM; ch.isPickable=false;
  });
  // and four knives laid out on it, blades and handles
  for(let k=0;k<4;k++){
    const kx=W/2-2-0.42+k*0.26, kz=1.22+(k%2)*0.08, kr=(k%2?0.12:-0.10);
    const bl=BABYLON.MeshBuilder.CreateBox('k_knife'+k,{width:0.26,height:0.008,depth:0.045},scene);
    bl.position.set(kx,0.912,kz); bl.rotation.y=kr; bl.material=cleaverM;
    const hd=BABYLON.MeshBuilder.CreateBox('k_knifeHandle'+k,{width:0.10,height:0.018,depth:0.028},scene);
    hd.position.set(kx+Math.cos(kr)*0.18,0.916,kz-Math.sin(kr)*0.18); hd.rotation.y=kr; hd.material=bHandleM; hd.isPickable=false;
  }

  // Spice shelves
  for(let s=0;s<3;s++){ const shelf=BABYLON.MeshBuilder.CreateBox('k_spice'+s,{width:2.5,height:0.05,depth:0.25},scene); shelf.position.set(W/2-2.5,1.0+s*0.5,-D/2+0.15); shelf.material=woodM;
    for(let j=0;j<6;j++){ const jar=BABYLON.MeshBuilder.CreateCylinder('k_sjar'+s+'_'+j,{diameterTop:0.04,diameterBottom:0.05,height:0.15,tessellation:8},scene); jar.position.set(W/2-3.2+j*0.4,1.1+s*0.5,-D/2+0.2); const jm=mat('k_sjm'+s+j); jm.diffuseColor=new BABYLON.Color3(0.3+Math.random()*0.3,0.15+Math.random()*0.15,0.05+Math.random()*0.1); jar.material=jm; }
  }

  // Herbalist's shelf on the right wall, between the panel frames: the three
  // specimen jars that used to sit in the entrance hall, same glass tints.
  const specShelf=BABYLON.MeshBuilder.CreateBox('specimenShelf',{width:0.36,height:0.09,depth:1.42},scene);
  specShelf.position.set(6.79,1.45,-4.0); specShelf.material=woodM;
  [[0.34,0.25,0.11],[0.13,0.26,0.16],[0.26,0.15,0.23]].forEach(([r,g,b],i)=>{
    const jz=-4.41+i*0.41;
    const jm=mat('specimenJarM'+i);
    jm.diffuseColor=new BABYLON.Color3(r,g,b);
    jm.emissiveColor=new BABYLON.Color3(r*0.12,g*0.12,b*0.12);
    const jar=BABYLON.MeshBuilder.CreateCylinder('specimenJar'+i,{diameter:0.15,height:0.29,tessellation:12},scene);
    jar.position.set(6.75,1.64,jz); jar.material=jm;
    const lid=BABYLON.MeshBuilder.CreateCylinder('specimenLid'+i,{diameter:0.16,height:0.055,tessellation:12},scene);
    lid.position.set(6.75,1.81,jz); lid.material=woodM;
    interactables.set(jar.name,'jars'); interactables.set(lid.name,'jars');
  });

  // A wall candle above the shelf, so the jars are read rather than guessed at
  // in that corner, and it keeps the arrangement she had in the entrance hall.
  const specBracket=BABYLON.MeshBuilder.CreateBox('specBracket',{width:0.14,height:0.22,depth:0.10},scene);
  specBracket.position.set(6.92,2.32,-4.0); specBracket.material=woodM; specBracket.isPickable=false;
  const specCandle=BABYLON.MeshBuilder.CreateCylinder('specCandle',{diameter:0.05,height:0.18,tessellation:8},scene);
  specCandle.position.set(6.90,2.44,-4.0); specCandle.material=mat('specCandleM'); specCandle.material.diffuseColor=new BABYLON.Color3(0.52,0.46,0.31); specCandle.isPickable=false;
  const specFlame=BABYLON.MeshBuilder.CreateSphere('specFlame',{diameter:0.032,segments:6},scene);
  specFlame.position.set(6.90,2.57,-4.0); specFlame.scaling.y=2.0;
  specFlame.material=mat('specFlameM'); specFlame.material.emissiveColor=new BABYLON.Color3(1.0,0.62,0.16); specFlame.material.diffuseColor=new BABYLON.Color3(0,0,0);
  const specLight=new BABYLON.PointLight('k_specL',new BABYLON.Vector3(6.45,2.45,-4.0),scene);
  specLight.diffuse=new BABYLON.Color3(0.95,0.66,0.34); specLight.intensity=0.55; specLight.range=5;
  scene.registerBeforeRender(()=>{ const st=performance.now()*0.001; specLight.intensity=0.50+0.055*Math.sin(st*3.1)+0.035*Math.sin(st*7.7); });

  // Red rug
  const rugM=mat('k_rugM'); rugM.diffuseColor=new BABYLON.Color3(0.35,0.08,0.06);
  const rug=BABYLON.MeshBuilder.CreateGround('k_rug',{width:3.0,height:4.0,subdivisions:2},scene); rug.position.set(0,0.01,2); rug.material=rugM;

  // Hanging things from the beams. A garlic cone never read as garlic; what
  // reads is a braid: bulbs with pointed dried bases stacked on a straw plait.
  // Rosemary and mixed dried bundles hang beside them, tied and turning.
  const garlicSkinM=mat('k_garlicSkinM'); garlicSkinM.diffuseColor=new BABYLON.Color3(0.86,0.82,0.70); garlicSkinM.specularColor=new BABYLON.Color3(0.14,0.14,0.11);
  const garlicPurpleM=mat('k_garlicPurpleM'); garlicPurpleM.diffuseColor=new BABYLON.Color3(0.60,0.48,0.55); garlicPurpleM.specularColor=new BABYLON.Color3(0.14,0.12,0.14);
  const strawM=mat('k_strawM'); strawM.diffuseColor=new BABYLON.Color3(0.54,0.46,0.26);
  const rosM=mat('k_rosM'); rosM.diffuseColor=new BABYLON.Color3(0.40,0.47,0.34);
  const rosTipM=mat('k_rosTipM'); rosTipM.diffuseColor=new BABYLON.Color3(0.56,0.61,0.49);
  const herbOliveM=mat('k_herbOliveM'); herbOliveM.diffuseColor=new BABYLON.Color3(0.56,0.55,0.34);
  const herbBrownM=mat('k_herbBrownM'); herbBrownM.diffuseColor=new BABYLON.Color3(0.60,0.47,0.28);
  const hangSpin=[];
  const hangRoot=(name,x,z)=>{ const n=new BABYLON.TransformNode(name,scene); n.position.set(x,H-0.26,z); return n; };

  function garlicBraid(name,x,z,seed){
    const root=hangRoot(name,x,z);
    const plait=BABYLON.MeshBuilder.CreateCylinder(name+'_plait',{diameter:0.016,height:0.66,tessellation:6},scene);
    plait.parent=root; plait.position.y=-0.33; plait.material=strawM; plait.isPickable=false;
    const loop=BABYLON.MeshBuilder.CreateTorus(name+'_loop',{diameter:0.05,thickness:0.008,tessellation:8},scene);
    loop.parent=root; loop.position.y=-0.02; loop.rotation.x=Math.PI/2; loop.material=strawM; loop.isPickable=false;
    for(let i=0;i<4;i++){
      const a=i*1.571+seed;
      const st=BABYLON.MeshBuilder.CreateCylinder(name+'_tuft'+i,{diameter:0.007,height:0.14,tessellation:4},scene);
      st.parent=root; st.position.set(Math.cos(a)*0.028,-0.10,Math.sin(a)*0.028);
      st.rotation.set(Math.sin(a)*0.3,0,Math.cos(a)*0.3); st.material=strawM; st.isPickable=false;
    }
    for(let i=0;i<5;i++){
      const t=i/4, by=-0.17-t*0.42, side=(i%2?1:-1), r=0.075*(1-t*0.26);
      const bx=side*0.030*(1-t*0.3), bz=side*0.014;
      const bm=(i%3===1)?garlicPurpleM:garlicSkinM;
      const bulb=BABYLON.MeshBuilder.CreateSphere(name+'_bulb'+i,{diameter:r*2,segments:8},scene);
      bulb.parent=root; bulb.position.set(bx,by,bz); bulb.scaling.set(1,1.16,1); bulb.material=bm; bulb.isPickable=false;
      const tip=BABYLON.MeshBuilder.CreateCylinder(name+'_tip'+i,{diameterTop:r*0.9,diameterBottom:0.014,height:r*0.9,tessellation:8},scene);
      tip.parent=root; tip.position.set(bx,by-r*0.95,bz); tip.material=bm; tip.isPickable=false;
      const stalk=BABYLON.MeshBuilder.CreateCylinder(name+'_stalk'+i,{diameter:0.011,height:0.10,tessellation:4},scene);
      stalk.parent=root; stalk.position.set(bx,by+r*1.05,bz); stalk.material=strawM; stalk.isPickable=false;
    }
    return root;
  }

  function herbHang(name,x,z,rot,kind,leafM){
    const root=hangRoot(name,x,z); hangSpin.push(root);
    const cord=BABYLON.MeshBuilder.CreateCylinder(name+'_cord',{diameter:0.008,height:0.09,tessellation:4},scene);
    cord.parent=root; cord.position.y=-0.045; cord.material=strawM; cord.isPickable=false;
    const tie=BABYLON.MeshBuilder.CreateCylinder(name+'_tie',{diameter:0.042,height:0.055,tessellation:8},scene);
    tie.parent=root; tie.position.y=-0.10; tie.material=strawM; tie.isPickable=false;
    const n=(kind==='rosemary')?11:9, L=(kind==='rosemary')?0.40:0.34, th=(kind==='rosemary')?0.19:0.22;
    for(let i=0;i<n;i++){
      const a=i*(Math.PI*2/n)+rot;
      const st=BABYLON.MeshBuilder.CreateCylinder(name+'_sp'+i,{diameterTop:0.014,diameterBottom:0.009,height:L,tessellation:4},scene);
      st.parent=root;
      st.position.set(Math.sin(th)*Math.cos(a)*L/2,-0.10-Math.cos(th)*L/2,Math.sin(th)*Math.sin(a)*L/2);
      st.rotation.x=-th*Math.sin(a); st.rotation.z=th*Math.cos(a);
      st.material=(kind==='rosemary')?((i%3===0)?rosTipM:rosM):strawM;
      st.isPickable=(i===0);
      if(kind!=='rosemary'){
        const lf=BABYLON.MeshBuilder.CreateSphere(name+'_lf'+i,{diameter:0.070,segments:6},scene);
        lf.parent=root;
        lf.position.set(Math.sin(th)*Math.cos(a)*L*0.78,-0.10-Math.cos(th)*L*0.78,Math.sin(th)*Math.sin(a)*L*0.78);
        lf.scaling.set(1,1.5,1); lf.rotation.y=a; lf.material=leafM; lf.isPickable=false;
      }
    }
    return root;
  }

  garlicBraid('k_garlicBraid0',-4,-3,0.4);
  garlicBraid('k_garlicBraid1',-4,3,1.1);
  garlicBraid('k_garlicBraid2',2,-3,2.0);
  garlicBraid('k_garlicBraid3',2,3,2.7);
  herbHang('k_rosemary0',-4,-1.0,0.3,'rosemary',null);
  herbHang('k_rosemary1',2,1.0,1.7,'rosemary',null);
  herbHang('k_herbBunch0',-1,-3.4,0.2,'mixed',herbOliveM);
  herbHang('k_herbBunch1',-1,3.4,1.4,'mixed',herbBrownM);
  herbHang('k_herbBunch2',2,-1.0,2.4,'mixed',herbOliveM);

  // Flour workbench along the left wall
  const benchTop=BABYLON.MeshBuilder.CreateBox('k_benchTop',{width:1.0,height:0.07,depth:4.6},scene); benchTop.position.set(-6.3,0.92,-0.75); benchTop.material=woodM;
  [[-6.72,-2.95],[-5.88,-2.95],[-6.72,1.45],[-5.88,1.45]].forEach(([lx,lz],li)=>{
    const leg=BABYLON.MeshBuilder.CreateCylinder('k_bleg'+li,{diameter:0.08,height:0.9,tessellation:8},scene); leg.position.set(lx,0.45,lz); leg.material=woodM;
  });
  const bshelf=BABYLON.MeshBuilder.CreateBox('k_bshelf',{width:0.9,height:0.05,depth:4.3},scene); bshelf.position.set(-6.3,0.35,-0.75); bshelf.material=woodM;
  const rpin=BABYLON.MeshBuilder.CreateCylinder('k_rpin',{diameter:0.06,height:0.38,tessellation:10},scene); rpin.rotation.x=Math.PI/2; rpin.position.set(-6.3,0.985,-2.2); rpin.material=woodM;
  const bowlM=mat('k_bowlM'); bowlM.diffuseColor=new BABYLON.Color3(0.55,0.5,0.42);
  const bowl=BABYLON.MeshBuilder.CreateCylinder('k_bowl',{diameterTop:0.24,diameterBottom:0.14,height:0.11,tessellation:12},scene); bowl.position.set(-6.3,0.99,-0.2); bowl.material=bowlM;
  const dough=BABYLON.MeshBuilder.CreateSphere('k_dough',{diameter:0.2,segments:8},scene); dough.scaling.y=0.5; dough.position.set(-6.3,1.0,-0.2); dough.material=bowlM;
  const sackM=mat('k_sackM'); sackM.diffuseColor=new BABYLON.Color3(0.45,0.38,0.28);
  const sack=BABYLON.MeshBuilder.CreateSphere('k_sack',{diameter:0.3,segments:8},scene); sack.scaling.set(1,1.15,0.75); sack.position.set(-6.45,1.06,0.9); sack.material=sackM;
  const sackTie=BABYLON.MeshBuilder.CreateCylinder('k_sackTie',{diameterTop:0.02,diameterBottom:0.06,height:0.1,tessellation:6},scene); sackTie.position.set(-6.45,1.26,0.9); sackTie.material=sackM;

  // Utensil rail above the workbench
  const urail=BABYLON.MeshBuilder.CreateCylinder('k_urail',{diameter:0.025,height:3.0,tessellation:8},scene); urail.rotation.x=Math.PI/2; urail.position.set(-6.6,1.75,-0.75); urail.material=rackM;
  const utenM=mat('k_utenM'); utenM.diffuseColor=new BABYLON.Color3(0.35,0.28,0.16); utenM.specularColor=new BABYLON.Color3(0.4,0.35,0.25);
  for(let u=0;u<3;u++){
    const uz=-1.8+u*1.05;
    const uh=BABYLON.MeshBuilder.CreateCylinder('k_uhook'+u,{diameter:0.01,height:0.16,tessellation:4},scene); uh.position.set(-6.6,1.66,uz); uh.material=rackM;
    const hd=BABYLON.MeshBuilder.CreateCylinder('k_uhand'+u,{diameter:0.018,height:0.28,tessellation:6},scene); hd.position.set(-6.6,1.45,uz); hd.material=utenM;
    const bw=BABYLON.MeshBuilder.CreateSphere('k_ubowl'+u,{diameter:0.09,segments:8},scene); bw.scaling.y=0.55; bw.position.set(-6.6,1.3,uz); bw.material=utenM;
  }

  // Stone wash-trough sink, right wall
  const sinkM=pbr('k_sinkM',TEX.rock_d,TEX.rock_n,1,1,new BABYLON.Color3(0.42,0.44,0.45));
  const sink=BABYLON.MeshBuilder.CreateBox('k_sink',{width:0.7,height:0.64,depth:1.3},scene); sink.position.set(6.55,0.32,3.0); sink.material=sinkM;
  const basinM=mat('k_basinM'); basinM.diffuseColor=new BABYLON.Color3(0.1,0.12,0.13);
  const basinIn=BABYLON.MeshBuilder.CreateBox('k_basinIn',{width:0.5,height:0.04,depth:1.05},scene); basinIn.position.set(6.55,0.58,3.0); basinIn.material=basinM;
  const jug=BABYLON.MeshBuilder.CreateCylinder('k_jug',{diameterTop:0.09,diameterBottom:0.16,height:0.34,tessellation:10},scene); jug.position.set(6.55,0.76,3.85); jug.material=bowlM;

  // Firewood and bellows beside the hearth
  const logM=pbr('k_logM',TEX.wood_d,TEX.wood_n,1,1,new BABYLON.Color3(0.3,0.2,0.1));
  [[-5.55,0.07],[-5.32,0.07],[-5.44,0.2],[-5.55,0.33],[-5.32,0.33]].forEach(([lz,ly],li)=>{
    const log=BABYLON.MeshBuilder.CreateCylinder('k_woodlog'+li,{diameter:0.13,height:0.55,tessellation:8},scene); log.rotation.z=Math.PI/2; log.position.set(2.0,ly,lz-0.1); log.material=logM;
  });
  const belA=BABYLON.MeshBuilder.CreateBox('k_belA',{width:0.5,height:0.03,depth:0.18},scene); belA.position.set(1.1,0.04,-5.5); belA.rotation.y=0.3; belA.material=woodM;
  const belB=BABYLON.MeshBuilder.CreateBox('k_belB',{width:0.5,height:0.03,depth:0.18},scene); belB.position.set(1.1,0.1,-5.5); belB.rotation.x=0.22; belB.rotation.y=0.3; belB.material=woodM;

  // Copper kettle hung at the hearth arch
  const ketM=mat('k_ketM'); ketM.diffuseColor=new BABYLON.Color3(0.45,0.26,0.1); ketM.specularColor=new BABYLON.Color3(0.6,0.4,0.2);
  const karm=BABYLON.MeshBuilder.CreateCylinder('k_karm',{diameter:0.014,height:0.45,tessellation:6},scene); karm.rotation.x=Math.PI/2; karm.position.set(0.9,2.05,-5.3); karm.material=rackM;
  const khook=BABYLON.MeshBuilder.CreateCylinder('k_khook',{diameter:0.012,height:0.25,tessellation:4},scene); khook.position.set(0.9,1.95,-5.08); khook.material=rackM;
  const kettle=BABYLON.MeshBuilder.CreateSphere('k_kettle',{diameter:0.28,segments:10},scene); kettle.scaling.y=0.8; kettle.position.set(0.9,1.76,-5.08); kettle.material=ketM;
  const kspout=BABYLON.MeshBuilder.CreateCylinder('k_kspout',{diameter:0.03,height:0.14,tessellation:6},scene); kspout.rotation.z=Math.PI/3; kspout.position.set(1.03,1.78,-5.08); kspout.material=ketM;
  const khandle=BABYLON.MeshBuilder.CreateTorus('k_khandle',{diameter:0.14,thickness:0.014,tessellation:10},scene); khandle.rotation.x=Math.PI/2; khandle.position.set(0.9,1.86,-5.08); khandle.material=ketM;

  // Cast-iron skillet on the butcher's block
  const skillet=BABYLON.MeshBuilder.CreateCylinder('k_skillet',{diameter:0.26,height:0.035,tessellation:14},scene); skillet.position.set(5.0,0.94,0.75); skillet.material=cauldM;
  const skh=BABYLON.MeshBuilder.CreateBox('k_skhandle',{width:0.2,height:0.02,depth:0.04},scene); skh.position.set(5.2,0.94,0.75); skh.material=cauldM;

  // Storage barrels by the pantry door
  const barrelM=pbr('k_barrelM',TEX.wood_d,TEX.wood_n,1,1,new BABYLON.Color3(0.35,0.26,0.15));
  [[-5.2,-5.25],[-2.8,-5.5]].forEach(([bx,bz],bi)=>{
    const bar=BABYLON.MeshBuilder.CreateCylinder('k_barrel'+bi,{diameterTop:0.44,diameterBottom:0.4,height:0.62,tessellation:12},scene); bar.position.set(bx,0.31,bz); bar.material=barrelM;
  });

  // ── The preparation table: the middle of the room, and everything on it ──
  const PX=0, PZ=0.62, PTW=4.2, PTD=1.5, PTH=0.95;
  const steelM=mat('k_steelM'); steelM.diffuseColor=new BABYLON.Color3(0.58,0.60,0.62); steelM.specularColor=new BABYLON.Color3(0.95,0.95,0.95); steelM.specularPower=72;
  const darkWoodM=mat('k_darkWoodM'); darkWoodM.diffuseColor=new BABYLON.Color3(0.15,0.095,0.055); darkWoodM.specularColor=new BABYLON.Color3(0.10,0.08,0.05);
  const blockWoodM=mat('k_blockWoodM'); blockWoodM.diffuseColor=new BABYLON.Color3(0.56,0.43,0.26);
  const stoneM=mat('k_stoneM'); stoneM.diffuseColor=new BABYLON.Color3(0.44,0.44,0.41); stoneM.specularColor=new BABYLON.Color3(0.16,0.16,0.16);
  const bloodM=mat('k_bloodM'); bloodM.diffuseColor=new BABYLON.Color3(0.20,0.045,0.035); bloodM.specularColor=new BABYLON.Color3(0.28,0.10,0.08);
  const fleshM=mat('k_fleshM'); fleshM.diffuseColor=new BABYLON.Color3(0.54,0.26,0.24);
  const rootM=mat('k_rootM'); rootM.diffuseColor=new BABYLON.Color3(0.64,0.45,0.20);
  const greenM=mat('k_greenM'); greenM.diffuseColor=new BABYLON.Color3(0.22,0.36,0.16);
  const darkInM=mat('k_darkInM'); darkInM.diffuseColor=new BABYLON.Color3(0.07,0.07,0.06);
  const waxM=mat('k_waxM'); waxM.diffuseColor=new BABYLON.Color3(0.84,0.79,0.66);
  const baskM=mat('k_baskM'); baskM.diffuseColor=new BABYLON.Color3(0.44,0.35,0.20);
  const handleM=mat('k_handleM'); handleM.diffuseColor=new BABYLON.Color3(0.30,0.19,0.11); handleM.specularColor=new BABYLON.Color3(0.18,0.14,0.10);

  const prepTop=BABYLON.MeshBuilder.CreateBox('k_prepTop',{width:PTW,height:0.11,depth:PTD},scene);
  prepTop.position.set(PX,PTH-0.055,PZ); prepTop.material=woodM;
  [[0,PTD/2-0.05],[0,-(PTD/2-0.05)]].forEach(([ax,az],i)=>{
    const r=BABYLON.MeshBuilder.CreateBox('k_prepApron'+i,{width:PTW-0.1,height:0.16,depth:0.06},scene);
    r.position.set(PX+ax,PTH-0.19,PZ+az); r.material=woodM; r.isPickable=false;
  });
  [[PTW/2-0.06,0],[-(PTW/2-0.06),0]].forEach(([ax,az],i)=>{
    const r=BABYLON.MeshBuilder.CreateBox('k_prepApronS'+i,{width:0.06,height:0.16,depth:PTD-0.1},scene);
    r.position.set(PX+ax,PTH-0.19,PZ+az); r.material=woodM; r.isPickable=false;
  });
  [[-1,1],[-1,-1],[1,1],[1,-1]].forEach(([sx,sz],i)=>{
    const leg=BABYLON.MeshBuilder.CreateBox('k_prepLeg'+i,{width:0.14,height:0.84,depth:0.14},scene);
    leg.position.set(PX+sx*(PTW/2-0.12),0.42,PZ+sz*(PTD/2-0.12)); leg.material=woodM; leg.isPickable=false;
  });
  const prepShelf=BABYLON.MeshBuilder.CreateBox('k_prepShelf',{width:PTW-0.4,height:0.06,depth:PTD-0.3},scene);
  prepShelf.position.set(PX,0.30,PZ); prepShelf.material=woodM; prepShelf.isPickable=false;
  const prepCrate=BABYLON.MeshBuilder.CreateBox('k_prepCrate',{width:0.5,height:0.30,depth:0.40},scene);
  prepCrate.position.set(PX+1.2,0.48,PZ); prepCrate.material=woodM; prepCrate.isPickable=false;
  const prepBucket=BABYLON.MeshBuilder.CreateCylinder('k_prepBucket',{diameterTop:0.30,diameterBottom:0.24,height:0.32,tessellation:12},scene);
  prepBucket.position.set(PX-1.2,0.49,PZ); prepBucket.material=woodM; prepBucket.isPickable=false;

  // chopping block, scored and stained, with the onion half still on it
  const cblock=BABYLON.MeshBuilder.CreateBox('k_chopBlock',{width:0.78,height:0.10,depth:0.54},scene);
  cblock.position.set(PX-1.42,1.00,PZ+0.16); cblock.material=blockWoodM;
  for(let i=0;i<3;i++){
    const g=BABYLON.MeshBuilder.CreateTorus('k_chopGrain'+i,{diameter:0.10+i*0.13,thickness:0.006,tessellation:16},scene);
    g.position.set(PX-1.60+i*0.17,1.052,PZ+0.10+i*0.09); g.scaling.z=0.8; g.material=darkWoodM; g.isPickable=false;
  }
  const stain=BABYLON.MeshBuilder.CreateDisc('k_chopStain',{radius:0.15,tessellation:18},scene);
  stain.position.set(PX-1.28,1.053,PZ+0.24); stain.rotation.x=-Math.PI/2; stain.scaling.z=0.8; stain.material=bloodM; stain.isPickable=false;
  const chopOnion=BABYLON.MeshBuilder.CreateSphere('k_chopOnion',{diameter:0.14,segments:10},scene);
  chopOnion.scaling.set(1,0.6,1); chopOnion.position.set(PX-1.13,1.09,PZ+0.02); chopOnion.material=fleshM; chopOnion.isPickable=false;

  function knife(name,x,z,rot,len,y){
    const bl=BABYLON.MeshBuilder.CreateBox(name,{width:len,height:0.010,depth:0.045},scene);
    bl.position.set(x,y,z); bl.rotation.y=rot; bl.material=steelM; bl.isPickable=false;
    const hd=BABYLON.MeshBuilder.CreateBox(name+'_h',{width:0.11,height:0.020,depth:0.028},scene);
    hd.position.set(x+Math.cos(rot)*(len/2+0.055),y+0.002,z-Math.sin(rot)*(len/2+0.055)); hd.rotation.y=rot; hd.material=darkWoodM; hd.isPickable=false;
  }
  knife('k_knifeA',PX-1.30,PZ+0.32,0.5,0.30,1.062);
  knife('k_knifeB',PX-1.66,PZ-0.06,-0.9,0.26,1.062);
  knife('k_knifeC',PX-0.25,PZ+0.50,0.0,0.24,1.016);

  // the knife block, six handles up
  const kblock=BABYLON.MeshBuilder.CreateBox('k_knifeBlock',{width:0.30,height:0.34,depth:0.26},scene);
  kblock.position.set(PX-0.72,1.12,PZ-0.42); kblock.material=blockWoodM;
  for(let i=0;i<6;i++){
    const hx=PX-0.82+(i%3)*0.10, hz=PZ-0.50+Math.floor(i/3)*0.09;
    const hd=BABYLON.MeshBuilder.CreateBox('k_knifeUp'+i,{width:0.030,height:0.13,depth:0.024},scene);
    hd.position.set(hx,1.345,hz); hd.rotation.z=(i%2?0.07:-0.06); hd.rotation.x=(i%3===1?0.05:0); hd.material=handleM; hd.isPickable=false;
    const bol=BABYLON.MeshBuilder.CreateCylinder('k_knifeBol'+i,{diameter:0.032,height:0.012,tessellation:10},scene);
    bol.position.set(hx,1.286,hz); bol.material=steelM; bol.isPickable=false;
  }

  // cleavers lying out
  function layCleaver(name,x,z,rot){
    const b=BABYLON.MeshBuilder.CreateBox(name,{width:0.27,height:0.012,depth:0.18},scene);
    b.position.set(x,0.962,z); b.rotation.y=rot; b.material=steelM; b.isPickable=false;
    const hd=BABYLON.MeshBuilder.CreateBox(name+'_h',{width:0.14,height:0.024,depth:0.036},scene);
    hd.position.set(x+Math.cos(rot)*0.20,0.966,z-Math.sin(rot)*0.20); hd.rotation.y=rot; hd.material=darkWoodM; hd.isPickable=false;
  }
  layCleaver('k_cleaverA',PX+0.06,PZ-0.34,0.22);
  layCleaver('k_cleaverB',PX+0.06,PZ-0.10,-0.35);

  // pestle and mortar
  const mortar=BABYLON.MeshBuilder.CreateCylinder('k_mortar',{diameterTop:0.28,diameterBottom:0.18,height:0.17,tessellation:18},scene);
  mortar.position.set(PX+0.44,1.035,PZ+0.30); mortar.material=stoneM;
  const mortarIn=BABYLON.MeshBuilder.CreateCylinder('k_mortarIn',{diameter:0.22,height:0.02,tessellation:18},scene);
  mortarIn.position.set(PX+0.44,1.108,PZ+0.30); mortarIn.material=darkInM; mortarIn.isPickable=false;
  const pestle=BABYLON.MeshBuilder.CreateCylinder('k_pestle',{diameterTop:0.045,diameterBottom:0.072,height:0.30,tessellation:10},scene);
  pestle.position.set(PX+0.52,1.17,PZ+0.34); pestle.rotation.z=-0.55; pestle.rotation.x=0.18; pestle.material=stoneM; pestle.isPickable=false;

  // whetstone with the knife still on it
  const whet=BABYLON.MeshBuilder.CreateBox('k_whetstone',{width:0.26,height:0.055,depth:0.11},scene);
  whet.position.set(PX-0.25,0.978,PZ+0.44); whet.material=stoneM; whet.isPickable=false;

  // bowls, a basket of roots, and a crock of spoons
  const bowlA=BABYLON.MeshBuilder.CreateCylinder('k_prepBowlA',{diameterTop:0.30,diameterBottom:0.16,height:0.13,tessellation:18},scene);
  bowlA.position.set(PX+1.42,1.015,PZ-0.28); bowlA.material=blockWoodM; bowlA.isPickable=false;
  const bowlAin=BABYLON.MeshBuilder.CreateCylinder('k_prepBowlAin',{diameter:0.26,height:0.02,tessellation:18},scene);
  bowlAin.position.set(PX+1.42,1.064,PZ-0.28); bowlAin.material=greenM; bowlAin.isPickable=false;
  const bowlB=BABYLON.MeshBuilder.CreateCylinder('k_prepBowlB',{diameterTop:0.22,diameterBottom:0.13,height:0.11,tessellation:16},scene);
  bowlB.position.set(PX+0.86,1.005,PZ-0.42); bowlB.material=blockWoodM; bowlB.isPickable=false;
  const bowlBin=BABYLON.MeshBuilder.CreateCylinder('k_prepBowlBin',{diameter:0.19,height:0.02,tessellation:16},scene);
  bowlBin.position.set(PX+0.86,1.048,PZ-0.42); bowlBin.material=fleshM; bowlBin.isPickable=false;
  const bask=BABYLON.MeshBuilder.CreateCylinder('k_prepBasket',{diameterTop:0.42,diameterBottom:0.30,height:0.22,tessellation:16},scene);
  bask.position.set(PX+1.45,1.06,PZ+0.36); bask.material=baskM; bask.isPickable=false;
  for(let i=0;i<5;i++){
    const a=i*1.257;
    const rt=BABYLON.MeshBuilder.CreateCylinder('k_prepRoot'+i,{diameterTop:0.045,diameterBottom:0.018,height:0.22,tessellation:6},scene);
    rt.position.set(PX+1.45+Math.cos(a)*0.08,1.22,PZ+0.36+Math.sin(a)*0.08);
    rt.rotation.set(Math.sin(a)*0.28,0,Math.cos(a)*0.28); rt.material=rootM; rt.isPickable=false;
  }
  const crock=BABYLON.MeshBuilder.CreateCylinder('k_toolCrock',{diameterTop:0.17,diameterBottom:0.14,height:0.22,tessellation:14},scene);
  crock.position.set(PX-1.95,1.06,PZ-0.46); crock.material=stoneM; crock.isPickable=false;
  for(let i=0;i<4;i++){
    const sp=BABYLON.MeshBuilder.CreateCylinder('k_toolSpoon'+i,{diameter:0.014,height:0.32,tessellation:5},scene);
    sp.position.set(PX-1.99+(i%2)*0.07,1.24,PZ-0.49+Math.floor(i/2)*0.06);
    sp.rotation.z=(i%2?0.13:-0.11); sp.rotation.x=(i<2?0.10:-0.09); sp.material=darkWoodM; sp.isPickable=false;
  }

  // one candle at the end of the table, because the middle of this room is dark
  const prepCandle=BABYLON.MeshBuilder.CreateCylinder('k_prepCandle',{diameter:0.055,height:0.17,tessellation:12},scene);
  prepCandle.position.set(PX+1.94,1.035,PZ-0.50); prepCandle.material=waxM; prepCandle.isPickable=false;
  const prepFlame=BABYLON.MeshBuilder.CreateSphere('k_prepFlame',{diameter:0.035,segments:6},scene);
  prepFlame.position.set(PX+1.94,1.135,PZ-0.50); prepFlame.scaling.y=1.6; prepFlame.material=emitM('k_prepFlameM',1.0,0.72,0.34,0.5); prepFlame.isPickable=false;
  const prepLight=new BABYLON.PointLight('k_prepL',new BABYLON.Vector3(PX+1.94,1.20,PZ-0.50),scene);
  prepLight.diffuse=new BABYLON.Color3(1.0,0.72,0.38); prepLight.intensity=0.55; prepLight.range=4.2;

  // the wall of knives above the butcher's block
  const krail=BABYLON.MeshBuilder.CreateCylinder('k_knifeRail',{diameter:0.03,height:2.6,tessellation:8},scene);
  krail.rotation.x=Math.PI/2; krail.position.set(6.90,1.95,0.55); krail.material=rackM; krail.isPickable=false;
  for(let i=0;i<7;i++){
    const zz=-0.60+i*0.38, big=(i%3===2);
    const bl=BABYLON.MeshBuilder.CreateBox('k_wallKnife'+i,{width:0.012,height:big?0.22:0.26,depth:big?0.11:0.05},scene);
    bl.position.set(6.87,big?1.68:1.66,zz); bl.material=steelM; bl.isPickable=false;
    const hd=BABYLON.MeshBuilder.CreateBox('k_wallKnifeH'+i,{width:0.02,height:0.13,depth:0.03},scene);
    hd.position.set(6.87,1.855,zz); hd.material=handleM; hd.isPickable=false;
    const hk=BABYLON.MeshBuilder.CreateCylinder('k_wallKnifeHook'+i,{diameter:0.012,height:0.05,tessellation:4},scene);
    hk.position.set(6.87,1.945,zz); hk.material=rackM; hk.isPickable=false;
  }

  // Warm workbench light reveals the paneling without changing the room controls.
  const benchGlow=new BABYLON.PointLight('k_benchGlow',new BABYLON.Vector3(-5.4,2.4,0),scene);
  benchGlow.diffuse=new BABYLON.Color3(0.92,0.65,0.36); benchGlow.intensity=0.8; benchGlow.range=7;

  // Lights
  const hearthLight=new BABYLON.PointLight('k_hL',new BABYLON.Vector3(0,0.8,-D/2+0.5),scene);
  hearthLight.diffuse=new BABYLON.Color3(0.1,0.6,0.2); hearthLight.intensity=1.5; hearthLight.range=10;
  const winLight=new BABYLON.PointLight('k_wL',new BABYLON.Vector3(-W/2+1,2.5,0),scene);
  winLight.diffuse=new BABYLON.Color3(0.2,0.3,0.5); winLight.intensity=1.0; winLight.range=12;
  const warmL=new BABYLON.PointLight('k_warmL',new BABYLON.Vector3(0,1.2,-4.6),scene);
  warmL.diffuse=new BABYLON.Color3(0.35,0.5,0.3); warmL.intensity=0.7; warmL.range=7;
  // A low warm bounce along the ceiling, so what hangs from the beams has form
  // instead of sitting in the dark.
  const ceilL=new BABYLON.PointLight('k_ceilL',new BABYLON.Vector3(-0.5,3.42,0),scene);
  ceilL.diffuse=new BABYLON.Color3(0.56,0.45,0.30); ceilL.intensity=0.9; ceilL.range=14;
  const ambient=new BABYLON.HemisphericLight('k_amb',new BABYLON.Vector3(0,1,0),scene);
  ambient.intensity=0.68; ambient.diffuse=new BABYLON.Color3(0.68,0.59,0.46); ambient.groundColor=new BABYLON.Color3(0.16,0.11,0.07);

  let ft=0;
  function flk(base,amp,sp,off){ return base+amp*(Math.sin(ft*sp+off)*0.5+Math.sin(ft*sp*2.3+off*1.7)*0.3+Math.sin(ft*sp*0.41+off*0.9)*0.2); }
  scene.registerBeforeRender(()=>{
    ft+=engine.getDeltaTime()*0.001;
    hearthLight.intensity=flk(1.5,0.3,2.5,0.5);
    if(brew) brew.material.emissiveColor=new BABYLON.Color3(0.03,flk(0.4,0.1,1.8,2),0.12);
    if(smoke) { smoke.rotation.y=ft*0.3; smoke.position.y=1.3+Math.sin(ft*0.5)*0.1; }
    hangSpin.forEach((n,i)=>{ n.rotation.y=ft*(0.055+i*0.004); });
    flames.forEach((fl,i)=>{ fl.scaling.x=0.8+0.25*Math.sin(ft*7+i*2.1); fl.scaling.z=0.8+0.25*Math.cos(ft*6.3+i*1.7); fl.rotation.y=ft*(0.8+i*0.3); });
  });

  interactables.set('k_cauldron','cauldron'); interactables.set('k_brew','cauldron'); interactables.set('k_cchain','cauldron');
  interactables.set('k_hearth','fireplace'); interactables.set('k_hmantel','fireplace'); interactables.set('k_hlintel','fireplace');
  interactables.set('k_rosemary0_sp0','herbs'); interactables.set('k_rosemary1_sp0','herbs');
  interactables.set('k_herbBunch0_sp0','herbs'); interactables.set('k_herbBunch1_sp0','herbs'); interactables.set('k_herbBunch2_sp0','herbs');
  interactables.set('k_benchTop','workbench'); interactables.set('k_bowl','workbench');
  interactables.set('k_sink','stonesink'); interactables.set('k_kettle','kettle');
  interactables.set('k_prepTop','preptable'); interactables.set('k_chopBlock','preptable');
  interactables.set('k_mortar','preptable'); interactables.set('k_knifeBlock','preptable');

  buildDoor('door_entrance', 0, D/2, Math.PI, 1.34, 2.38);
  interactables.set('door_entrance','door_entrance');
  buildDoor('door_pantry', -W/2+3, -D/2, 0, 1.14, 2.38);
  interactables.set('door_pantry','door_pantry');

  // ── the ledger of what she made and who never paid ──────────────────────────
  const rlCoverM = mat('k_rlCoverM'); rlCoverM.diffuseColor = new BABYLON.Color3(0.16,0.10,0.07);
  const rlPageM  = mat('k_rlPageM');  rlPageM.diffuseColor  = new BABYLON.Color3(0.62,0.57,0.46);
  const rlCover = BABYLON.MeshBuilder.CreateBox('k_ledgerCover', {width:0.34, height:0.03, depth:0.26}, scene);
  rlCover.position.set(-6.30, 0.968, -0.75); rlCover.rotation.y = 0.18; rlCover.material = rlCoverM;
  const rlPage = BABYLON.MeshBuilder.CreateBox('k_ledgerPage', {width:0.32, height:0.02, depth:0.24}, scene);
  rlPage.position.set(-6.30, 0.988, -0.75); rlPage.rotation.y = 0.18; rlPage.material = rlPageM;
  interactables.set('k_ledgerCover','remedy_ledger');
  interactables.set('k_ledgerPage','remedy_ledger');

  // the switch by the door
  makeRoomSwitch('kitchen', 1.05, 1.38, D/2 - 0.06, Math.PI);

  // ── bones on the workbench, where she was working on them ─────────────────
  const kPlateM = mat('k_skelPlateM'); kPlateM.diffuseColor = new BABYLON.Color3(0.48,0.45,0.39);
  const kPlate = BABYLON.MeshBuilder.CreateCylinder('k_skelPlate', {diameter:0.24, height:0.010, tessellation:16}, scene);
  kPlate.position.set(-6.30, 0.958, -1.50); kPlate.material = kPlateM; kPlate.isPickable = false;
  makeSkeleton('k_skelFish', 'fish', -6.30, 0.968, -1.50, {s:0.90, rotY:1.57});
  const kPlate2 = BABYLON.MeshBuilder.CreateCylinder('k_skelPlate2', {diameter:0.22, height:0.010, tessellation:16}, scene);
  kPlate2.position.set(-6.30, 0.958, 0.45); kPlate2.material = kPlateM; kPlate2.isPickable = false;
  makeSkeleton('k_skelHen', 'bird', -6.30, 0.966, 0.45, {s:1.00, rotY:2.2});

  // ── her collection, framed on the wall by the window ─────────────────────
  // Three cases of pinned insects, hung at eye height on the right wall, clear of
  // the cleavers and the spice shelves.
  makeInsectFrame('k_insects1', W/2 - 0.05, 2.10, 2.65, -Math.PI/2, {w:0.54, h:0.68, n:6, seed:9});
  makeInsectFrame('k_insects2', W/2 - 0.05, 2.02, 3.55, -Math.PI/2, {w:0.44, h:0.52, n:4, seed:23});
  makeInsectFrame('k_insects3', W/2 - 0.05, 2.16, 4.55, -Math.PI/2, {w:0.50, h:0.60, n:6, seed:41});
}
