function buildBathroom(){
  // ── THE BATHROOM ───────────────────────────────────────────────────────────
  // Small, cold, tiled to shoulder height. Freestanding tub under the window,
  // high-tank WC on the left wall, pedestal basin on the right. The whole room
  // is built from lathed porcelain rather than spheres and cones.
  const W=6, D=5, H=3.5;
  const V=BABYLON.Vector3;

  // ── surfaces ───────────────────────────────────────────────────────────────
  const wallM = pbr('b_wallM', TEX.plaster_d, TEX.plaster_n, 2, 2, new BABYLON.Color3(0.34, 0.33, 0.30));
  const ceilM = mat('b_ceilM'); ceilM.diffuseColor=new BABYLON.Color3(0.32,0.31,0.28);
  const skirM = pbr('b_skirM', TEX.darkwood_d, TEX.darkwood_n, 3, 1, new BABYLON.Color3(0.24,0.16,0.10));

  // small glazed tiles: 4x4 per texture, scaled so one tile is 15cm
  function tileTex(nm, cols, px){
    const dt=new BABYLON.DynamicTexture(nm,{width:px,height:px},scene,true);
    const c=dt.getContext(); const cells=cols.length;
    c.fillStyle='#6b665c'; c.fillRect(0,0,px,px);
    const ts=px/4, g=Math.max(2,Math.floor(ts*0.055));
    for(let yy=0;yy<4;yy++)for(let xx=0;xx<4;xx++){
      const base=cols[(xx+yy)%cols.length];
      const v=(Math.random()-0.5)*0.10;
      const r=Math.min(255,Math.max(0,Math.round(base[0]*(1+v))));
      const gg=Math.min(255,Math.max(0,Math.round(base[1]*(1+v))));
      const b=Math.min(255,Math.max(0,Math.round(base[2]*(1+v))));
      c.fillStyle='rgb('+r+','+gg+','+b+')';
      c.fillRect(xx*ts+g, yy*ts+g, ts-2*g, ts-2*g);
      // a soft glaze sheen across the top of each tile
      const gr=c.createLinearGradient(xx*ts, yy*ts, xx*ts, yy*ts+ts);
      gr.addColorStop(0,'rgba(255,255,255,0.10)'); gr.addColorStop(0.5,'rgba(255,255,255,0.0)');
      gr.addColorStop(1,'rgba(0,0,0,0.10)');
      c.fillStyle=gr; c.fillRect(xx*ts+g, yy*ts+g, ts-2*g, ts-2*g);
    }
    // grime in the grout
    for(let i=0;i<160;i++){
      c.fillStyle='rgba(40,34,26,'+(0.05+Math.random()*0.10).toFixed(3)+')';
      c.fillRect(Math.random()*px, Math.random()*px, 3+Math.random()*14, 2+Math.random()*5);
    }
    dt.update(); return dt;
  }
  const TILE=0.15;
  const wallTileM = mat('b_wtileM');
  wallTileM.diffuseTexture = tileTex('b_wtile', [[214,208,192],[206,200,184]], 512);
  wallTileM.specularColor = new BABYLON.Color3(0.32,0.32,0.30);
  wallTileM.specularPower = 64;
  wallTileM.backFaceCulling = false;
  const floorTileM = mat('b_ftileM');
  floorTileM.diffuseTexture = tileTex('b_ftile', [[176,170,152],[166,160,144]], 512);
  floorTileM.specularColor = new BABYLON.Color3(0.20,0.20,0.18);
  floorTileM.specularPower = 48;
  function setTileScale(m, w, h){
    m.diffuseTexture.uScale = w/(TILE*4);
    m.diffuseTexture.vScale = h/(TILE*4);
  }

  const floor=BABYLON.MeshBuilder.CreateGround('b_floor',{width:W,height:D,subdivisions:2},scene);
  floor.material=floorTileM; floor.receiveShadows=true;
  setTileScale(floorTileM, W, D);
  // dark border band of tiles round the edge
  const bordM=mat('b_bordM'); bordM.diffuseColor=new BABYLON.Color3(0.17,0.18,0.19); bordM.specularColor=new BABYLON.Color3(0.2,0.2,0.2);
  [[W,0.22,0,-D/2+0.11],[W,0.22,0,D/2-0.11]].forEach(([bw,bd,bx,bz],i)=>{
    const b=BABYLON.MeshBuilder.CreateBox('b_floorBand'+i,{width:bw,height:0.008,depth:bd},scene);
    b.position.set(bx,0.006,bz); b.material=bordM; b.isPickable=false;
  });
  [[0.22,D-0.44,-W/2+0.11,0],[0.22,D-0.44,W/2-0.11,0]].forEach(([bw,bd,bx,bz],i)=>{
    const b=BABYLON.MeshBuilder.CreateBox('b_floorBandS'+i,{width:bw,height:0.008,depth:bd},scene);
    b.position.set(bx,0.006,bz); b.material=bordM; b.isPickable=false;
  });

  const ceil=BABYLON.MeshBuilder.CreatePlane('b_ceil',{width:W,height:D},scene);
  ceil.position.y=H; ceil.rotation.x=Math.PI/2; ceilM.backFaceCulling=false; ceil.material=ceilM;
  // cornice
  const cornM=mat('b_cornM'); cornM.diffuseColor=new BABYLON.Color3(0.26,0.25,0.22);
  [[W,0.14,0,-D/2+0.07,0],[W,0.14,0,D/2-0.07,0]].forEach(([cw,ch,cx,cz],i)=>{
    const c1=BABYLON.MeshBuilder.CreateBox('b_corn'+i,{width:cw,height:ch,depth:0.14},scene);
    c1.position.set(cx,H-ch/2,cz); c1.material=cornM; c1.isPickable=false;
  });
  [[0.14,D-0.28,-W/2+0.07,0],[0.14,D-0.28,W/2-0.07,0]].forEach(([cw,cd,cx,cz],i)=>{
    const c2=BABYLON.MeshBuilder.CreateBox('b_cornS'+i,{width:cw,height:0.14,depth:cd},scene);
    c2.position.set(cx,H-0.07,cz); c2.material=cornM; c2.isPickable=false;
  });

  function bWall(n,w,h,pos,ry){ const m=BABYLON.MeshBuilder.CreatePlane(n,{width:w,height:h},scene); m.position.copyFrom(pos); m.rotation.y=ry; const wm=wallM.clone(n+'_m'); wm.backFaceCulling=false; m.material=wm; }
  bWall('b_wB',W,H,new V(0,H/2,-D/2),0);
  bWall('b_wL',D,H,new V(-W/2,H/2,0),Math.PI/2);
  bWall('b_wR',D,H,new V(W/2,H/2,0),-Math.PI/2);
  doorwayWall('b_wF',W,H,0,D/2,Math.PI,wallM,[{dx:0,dz:D/2,dw:1.1,dh:2.3}]);
  makeWindow('win_bB1', 0, 2.25, -D/2, 0, 0.85, 1.15);

  // ── tiled dado, capping rail and skirting ──────────────────────────────────
  const DADO=1.22;
  // each wall gets its own canvas: a cloned DynamicTexture never uploads
  function dado(n,w,x,y,z,ry){
    const p=BABYLON.MeshBuilder.CreatePlane(n,{width:w,height:DADO},scene);
    p.position.set(x,y,z); p.rotation.y=ry;
    const m=mat(n+'_m');
    m.diffuseTexture=tileTex(n+'_tex',[[214,208,192],[206,200,184]],512);
    m.diffuseTexture.uScale=w/(TILE*4); m.diffuseTexture.vScale=DADO/(TILE*4);
    m.specularColor=new BABYLON.Color3(0.32,0.32,0.30); m.specularPower=64; m.backFaceCulling=false;
    p.material=m;
    return p;
  }
  dado('b_dadoB', W, 0, DADO/2, -D/2+0.012, 0);
  dado('b_dadoL', D, -W/2+0.012, DADO/2, 0, Math.PI/2);
  dado('b_dadoR', D, W/2-0.012, DADO/2, 0, -Math.PI/2);
  dado('b_dadoFL', 2.45, -1.775, DADO/2, D/2-0.012, Math.PI);
  dado('b_dadoFR', 2.45, 1.775, DADO/2, D/2-0.012, Math.PI);
  // cap rail and skirting
  function trim(nm,w,d,x,y,z,ry){
    const b=BABYLON.MeshBuilder.CreateBox(nm,{width:w,height:0.055,depth:d},scene);
    b.position.set(x,y,z); b.rotation.y=ry; b.material=skirM; b.isPickable=false; return b;
  }
  trim('b_capB', W,0.06, 0,DADO+0.027,-D/2+0.03, 0);
  trim('b_capL', D,0.06, -W/2+0.03,DADO+0.027,0, Math.PI/2);
  trim('b_capR', D,0.06, W/2-0.03,DADO+0.027,0, -Math.PI/2);
  trim('b_capFL', 2.45,0.06, -1.775,DADO+0.027,D/2-0.03, Math.PI);
  trim('b_capFR', 2.45,0.06, 1.775,DADO+0.027,D/2-0.03, Math.PI);
  [[W,0,-D/2+0.035,0],[D,-W/2+0.035,0,Math.PI/2],[D,W/2-0.035,0,-Math.PI/2]].forEach(([lw,lx,lz,ry],i)=>{
    const sk=BABYLON.MeshBuilder.CreateBox('b_skirt'+i,{width:lw,height:0.16,depth:0.07},scene);
    sk.position.set(lx,0.08,lz); sk.rotation.y=ry; sk.material=skirM; sk.isPickable=false;
  });

  // ── materials ──────────────────────────────────────────────────────────────
  const porcM=mat('b_porM'); porcM.diffuseColor=new BABYLON.Color3(0.90,0.89,0.85);
  porcM.specularColor=new BABYLON.Color3(0.75,0.75,0.72); porcM.specularPower=110;
  const brassM=mat('b_brassM'); brassM.diffuseColor=new BABYLON.Color3(0.44,0.32,0.13);
  brassM.specularColor=new BABYLON.Color3(0.85,0.74,0.42); brassM.specularPower=140;
  const ironM=mat('b_ironM'); ironM.diffuseColor=new BABYLON.Color3(0.10,0.10,0.11);
  ironM.specularColor=new BABYLON.Color3(0.35,0.35,0.38); ironM.specularPower=60;

  // ── the tub: a lathed vessel, not a capsule ────────────────────────────────
  const tubProfile=[[0.00,0.06],[0.16,0.07],[0.30,0.12],[0.40,0.24],[0.46,0.44],[0.50,0.64],
                    [0.525,0.76],[0.545,0.815],[0.520,0.845],[0.487,0.828],[0.470,0.70],
                    [0.430,0.50],[0.380,0.30],[0.300,0.20],[0.180,0.155],[0.00,0.145]]
                   .map(p=>new BABYLON.Vector2(p[0],p[1]));
  const tub=BABYLON.MeshBuilder.CreateLathe('b_tub',{shape:tubProfile,tessellation:30,sideOrientation:BABYLON.Mesh.DOUBLESIDE},scene);
  tub.scaling.set(1.55,0.68,0.80);
  tub.position.set(0,0.16,-D/2+0.78);
  tub.material=porcM;
  // rolled brass rim following the tub mouth
  const tubRim=BABYLON.MeshBuilder.CreateTorus('b_tubrim',{diameter:2*0.545,thickness:0.042,tessellation:40},scene);
  tubRim.scaling.set(1.55,1,0.80); tubRim.position.set(0,0.16+0.845*0.68,-D/2+0.78); tubRim.material=brassM;
  // the water, sitting inside the vessel
  const waterM=mat('b_waterM'); waterM.diffuseColor=new BABYLON.Color3(0.045,0.070,0.062);
  waterM.specularColor=new BABYLON.Color3(0.30,0.36,0.34); waterM.specularPower=200; waterM.alpha=0.88;
  const water=BABYLON.MeshBuilder.CreateCylinder('b_water',{diameter:2*0.455,height:0.01,tessellation:32},scene);
  water.scaling.set(1.55,1,0.80); water.position.set(0,0.16+0.60*0.68,-D/2+0.78); water.material=waterM;
  // ball and claw feet
  [[-0.52,-0.245],[0.52,-0.245],[-0.52,0.245],[0.52,0.245]].forEach(([fx,fz],i)=>{
    const shank=BABYLON.MeshBuilder.CreateCylinder('b_footShank'+i,{diameterTop:0.085,diameterBottom:0.055,height:0.13,tessellation:10},scene);
    shank.position.set(fx,0.175,-D/2+0.78+fz); shank.material=ironM;
    const ball=BABYLON.MeshBuilder.CreateSphere('b_footBall'+i,{diameter:0.10,segments:10},scene);
    ball.position.set(fx,0.085,-D/2+0.78+fz); ball.scaling.y=1.1; ball.material=ironM;
    for(let t=0;t<3;t++){
      const a=-0.5+t*0.5;
      const toe=BABYLON.MeshBuilder.CreateSphere('b_toe'+i+'_'+t,{diameter:0.045,segments:6},scene);
      toe.position.set(fx+Math.cos(a)*0.055,0.028,-D/2+0.78+fz+Math.sin(a)*0.055);
      toe.scaling.set(1,0.7,1.5); toe.material=ironM;
    }
  });
  // taps at the head end, on the rim
  const tapBase=BABYLON.MeshBuilder.CreateCylinder('b_tapBase',{diameter:0.10,height:0.02,tessellation:12},scene);
  tapBase.position.set(0.62,0.755,-D/2+0.78); tapBase.material=brassM;
  [[0.50,-0.10],[0.74,-0.10]].forEach(([tx,tz],i)=>{
    const stem=BABYLON.MeshBuilder.CreateCylinder('b_tapStem'+i,{diameter:0.035,height:0.16,tessellation:10},scene);
    stem.position.set(tx,0.83,-D/2+0.78+tz); stem.material=brassM;
    const head=BABYLON.MeshBuilder.CreateCylinder('b_tapHead'+i,{diameter:0.075,height:0.022,tessellation:4},scene);
    head.position.set(tx,0.915,-D/2+0.78+tz); head.material=brassM;
  });
  const spout=BABYLON.MeshBuilder.CreateCylinder('b_spout',{diameter:0.032,height:0.20,tessellation:10},scene);
  spout.rotation.z=Math.PI/2; spout.position.set(0.55,0.90,-D/2+0.78-0.10); spout.material=brassM;
  const spoutDrop=BABYLON.MeshBuilder.CreateCylinder('b_spoutDrop',{diameter:0.028,height:0.10,tessellation:10},scene);
  spoutDrop.position.set(0.46,0.855,-D/2+0.78-0.10); spoutDrop.material=brassM;

  // ── the high-tank WC on the left wall ──────────────────────────────────────
  const wc=new BABYLON.TransformNode('b_wcRoot',scene);
  wc.position.set(-W/2+0.42,0,-0.55); wc.rotation.y=Math.PI/2;
  const panProfile=[[0.00,0.055],[0.10,0.06],[0.17,0.10],[0.215,0.20],[0.235,0.30],
                    [0.245,0.365],[0.225,0.375],[0.205,0.355],[0.150,0.215],[0.075,0.135],[0.00,0.125]]
                   .map(p=>new BABYLON.Vector2(p[0],p[1]));
  const pan=BABYLON.MeshBuilder.CreateLathe('b_wc_bowl',{shape:panProfile,tessellation:24,sideOrientation:BABYLON.Mesh.DOUBLESIDE},scene);
  pan.parent=wc; pan.scaling.set(1.15,1,0.92); pan.position.set(0,0.045,0.05); pan.material=porcM;
  const seat=BABYLON.MeshBuilder.CreateTorus('b_wc_seat',{diameter:0.44,thickness:0.055,tessellation:28},scene);
  seat.parent=wc; seat.scaling.set(1.13,1,0.92); seat.position.set(0,0.435,0.05); seat.material=porcM;
  const lid=BABYLON.MeshBuilder.CreateCylinder('b_wc_lid',{diameter:0.44,height:0.025,tessellation:28},scene);
  lid.parent=wc; lid.scaling.set(1.13,1,0.92); lid.position.set(0,0.475,0.05); lid.material=porcM;
  // pedestal foot
  const wcFoot=BABYLON.MeshBuilder.CreateCylinder('b_wc_foot',{diameterTop:0.20,diameterBottom:0.26,height:0.10,tessellation:16},scene);
  wcFoot.parent=wc; wcFoot.position.set(0,0.05,0.05); wcFoot.material=porcM;
  // high cistern on the wall above
  const cistern=BABYLON.MeshBuilder.CreateBox('b_wc_cistern',{width:0.46,height:0.40,depth:0.30},scene);
  cistern.parent=wc; cistern.position.set(0,1.92,-0.26); cistern.material=porcM;
  const cisLid=BABYLON.MeshBuilder.CreateBox('b_wc_cislid',{width:0.50,height:0.05,depth:0.34},scene);
  cisLid.parent=wc; cisLid.position.set(0,2.145,-0.26); cisLid.material=porcM;
  const cisBracket=BABYLON.MeshBuilder.CreateBox('b_wc_bracket',{width:0.34,height:0.05,depth:0.24},scene);
  cisBracket.parent=wc; cisBracket.position.set(0,1.70,-0.26); cisBracket.material=ironM;
  // the flush pipe from cistern to pan
  const flushPipe=BABYLON.MeshBuilder.CreateCylinder('b_wc_pipe',{diameter:0.055,height:1.14,tessellation:12},scene);
  flushPipe.parent=wc; flushPipe.position.set(0,1.13,-0.16); flushPipe.material=brassM;
  const flushElbow=BABYLON.MeshBuilder.CreateCylinder('b_wc_elbow',{diameter:0.058,height:0.16,tessellation:12},scene);
  flushElbow.parent=wc; flushElbow.rotation.x=Math.PI/2; flushElbow.position.set(0,0.50,-0.06); flushElbow.material=brassM;
  // pull chain and handle
  for(let ci=0;ci<9;ci++){
    const link=BABYLON.MeshBuilder.CreateTorus('b_wc_link'+ci,{diameter:0.022,thickness:0.006,tessellation:6},scene);
    link.parent=wc; link.rotation.x=(ci%2)?Math.PI/2:0;
    link.position.set(0.02,1.66-ci*0.045,-0.10); link.material=brassM; link.isPickable=false;
  }
  const pull=BABYLON.MeshBuilder.CreateCylinder('b_wc_ring',{diameter:0.085,height:0.03,tessellation:14},scene);
  pull.parent=wc; pull.rotation.x=Math.PI/2; pull.position.set(0.02,1.25,-0.10); pull.material=brassM;
  interactables.set('b_wc_bowl','hightank'); interactables.set('b_wc_seat','hightank');
  interactables.set('b_wc_cistern','hightank'); interactables.set('b_wc_ring','hightank');
  interactables.set('b_wc_cislid','hightank');

  // ── the pedestal basin on the right wall ───────────────────────────────────
  const basinRoot=new BABYLON.TransformNode('b_sinkRoot',scene);
  basinRoot.position.set(W/2-0.40,0,-0.55); basinRoot.rotation.y=-Math.PI/2;
  const pedProfile=[[0.00,0.00],[0.115,0.00],[0.095,0.06],[0.085,0.30],[0.095,0.50],[0.13,0.60],[0.00,0.60]]
                   .map(p=>new BABYLON.Vector2(p[0],p[1]));
  const ped=BABYLON.MeshBuilder.CreateLathe('b_sinkped',{shape:pedProfile,tessellation:20,sideOrientation:BABYLON.Mesh.DOUBLESIDE},scene);
  ped.parent=basinRoot; ped.material=porcM;
  const bowlProfile=[[0.00,0.00],[0.12,0.01],[0.19,0.06],[0.245,0.14],[0.265,0.195],
                     [0.245,0.205],[0.225,0.185],[0.185,0.11],[0.115,0.055],[0.00,0.045]]
                    .map(p=>new BABYLON.Vector2(p[0],p[1]));
  const bowl=BABYLON.MeshBuilder.CreateLathe('b_sinkbasin',{shape:bowlProfile,tessellation:28,sideOrientation:BABYLON.Mesh.DOUBLESIDE},scene);
  bowl.parent=basinRoot; bowl.scaling.set(1.12,1,0.94); bowl.position.set(0,0.60,0); bowl.material=porcM;
  // waste and overflow
  const waste=BABYLON.MeshBuilder.CreateCylinder('b_sinkwaste',{diameter:0.035,height:0.012,tessellation:10},scene);
  waste.parent=basinRoot; waste.position.set(0,0.655,0); waste.material=brassM; waste.isPickable=false;
  // pillar taps with cross handles
  [[-0.115],[0.115]].forEach(([tx],i)=>{
    const stem=BABYLON.MeshBuilder.CreateCylinder('b_sfstem'+i,{diameter:0.030,height:0.14,tessellation:10},scene);
    stem.parent=basinRoot; stem.position.set(tx,0.855,-0.135); stem.material=brassM;
    const cross=BABYLON.MeshBuilder.CreateCylinder('b_sfcross'+i,{diameter:0.075,height:0.018,tessellation:4},scene);
    cross.parent=basinRoot; cross.position.set(tx,0.93,-0.135); cross.material=brassM;
    const spout=BABYLON.MeshBuilder.CreateCylinder('b_sfspout'+i,{diameter:0.024,height:0.09,tessellation:8},scene);
    spout.parent=basinRoot; spout.rotation.x=Math.PI/2; spout.position.set(tx,0.845,-0.075); spout.material=brassM;
  });
  // soap dish and a glass shelf with bottles
  const soapM=mat('b_soapM'); soapM.diffuseColor=new BABYLON.Color3(0.78,0.74,0.62);
  const dish=BABYLON.MeshBuilder.CreateCylinder('b_soapdish',{diameter:0.12,height:0.018,tessellation:16},scene);
  dish.position.set(W/2-0.09,1.115,-0.24); dish.material=porcM; dish.isPickable=false;
  const soap=BABYLON.MeshBuilder.CreateBox('b_soap',{width:0.055,height:0.024,depth:0.038},scene);
  soap.position.set(W/2-0.09,1.137,-0.24); soap.material=soapM; soap.isPickable=false;
  interactables.set('b_sinkbasin','washbasin'); interactables.set('b_sinkped','washbasin');
  interactables.set('b_sfstem0','washbasin'); interactables.set('b_sfstem1','washbasin');

  // ── the covered mirror on the left wall ──────────────────────────────────
  // Bigger than the basin glass and turned to face the door, so it is the first
  // thing you see coming in, and it is under a sheet.
  makeHauntedMirror('b_hauntMirror', -W/2 + 0.05, 1.55, 1.75, Math.PI/2);

  // mirror over the basin, and a shelf under it
  makeMirror('b_mirror', W/2-0.05, 1.66, -0.55, -Math.PI/2);
  const shelfM=mat('b_shelfM'); shelfM.diffuseColor=new BABYLON.Color3(0.55,0.60,0.58); shelfM.alpha=0.55;
  const shelf=BABYLON.MeshBuilder.CreateBox('b_shelf',{width:0.055,height:0.012,depth:0.70},scene);
  shelf.position.set(W/2-0.09,1.10,-0.55); shelf.material=shelfM; shelf.isPickable=false;
  [[1.22],[-0.02]].forEach(([bz],i)=>{
    const br=BABYLON.MeshBuilder.CreateBox('b_shelfBr'+i,{width:0.06,height:0.02,depth:0.05},scene);
    br.position.set(W/2-0.06,1.08,bz); br.material=brassM; br.isPickable=false;
  });
  const bottleCols=[[0.16,0.20,0.16],[0.22,0.16,0.13],[0.14,0.14,0.20]];
  bottleCols.forEach((c,i)=>{
    const bm=mat('b_bottleM'+i); bm.diffuseColor=new BABYLON.Color3(c[0],c[1],c[2]); bm.specularColor=new BABYLON.Color3(0.5,0.5,0.5);
    const bt=BABYLON.MeshBuilder.CreateCylinder('b_bottle'+i,{diameter:0.045,height:0.11,tessellation:10},scene);
    bt.position.set(W/2-0.09,1.17,-0.80+i*0.16); bt.material=bm; bt.isPickable=false;
    const nk=BABYLON.MeshBuilder.CreateCylinder('b_bottleneck'+i,{diameter:0.020,height:0.035,tessellation:8},scene);
    nk.position.set(W/2-0.09,1.24,-0.80+i*0.16); nk.material=bm; nk.isPickable=false;
  });

  // ── towel rail, towel, wall cupboard ───────────────────────────────────────
  const railY=1.30, railZ=0.95;
  [[railZ-0.32],[railZ+0.32]].forEach(([bz],i)=>{
    const br=BABYLON.MeshBuilder.CreateBox('b_railBr'+i,{width:0.09,height:0.05,depth:0.04},scene);
    br.position.set(W/2-0.05,railY,bz); br.material=brassM; br.isPickable=false;
  });
  const railBar=BABYLON.MeshBuilder.CreateCylinder('b_railBar',{diameter:0.026,height:0.70,tessellation:10},scene);
  railBar.rotation.x=Math.PI/2; railBar.position.set(W/2-0.10,railY,railZ); railBar.material=brassM;
  [[railZ-0.35],[railZ+0.35]].forEach(([bz],i)=>{
    const fin=BABYLON.MeshBuilder.CreateSphere('b_railFin'+i,{diameter:0.045,segments:8},scene);
    fin.position.set(W/2-0.10,railY,bz); fin.material=brassM; fin.isPickable=false;
  });
  const towelM=mat('b_towelM'); towelM.diffuseColor=new BABYLON.Color3(0.46,0.44,0.38);
  const towelM2=mat('b_towelM2'); towelM2.diffuseColor=new BABYLON.Color3(0.54,0.51,0.43);
  const towelBack=BABYLON.MeshBuilder.CreateBox('b_towelBack',{width:0.035,height:0.52,depth:0.40},scene);
  towelBack.position.set(W/2-0.135,railY-0.26,railZ); towelBack.material=towelM;
  const towelFront=BABYLON.MeshBuilder.CreateBox('b_towelFront',{width:0.035,height:0.46,depth:0.40},scene);
  towelFront.position.set(W/2-0.055,railY-0.23,railZ); towelFront.material=towelM2;
  const towelFold=BABYLON.MeshBuilder.CreateCylinder('b_towelFold',{diameter:0.075,height:0.40,tessellation:10},scene);
  towelFold.rotation.x=Math.PI/2; towelFold.position.set(W/2-0.095,railY+0.01,railZ); towelFold.material=towelM2;

  // wall cupboard on the left wall
  const cupM=pbr('b_cupM', TEX.darkwood_d, TEX.darkwood_n, 2, 2, new BABYLON.Color3(0.30,0.21,0.13));
  const cup=BABYLON.MeshBuilder.CreateBox('b_cupboard',{width:0.18,height:0.62,depth:0.52},scene);
  cup.position.set(-W/2+0.10,1.62,0.95); cup.material=cupM;
  [[-0.13],[0.13]].forEach(([dz],i)=>{
    const dr=BABYLON.MeshBuilder.CreateBox('b_cupdoor'+i,{width:0.03,height:0.54,depth:0.24},scene);
    dr.position.set(-W/2+0.20,1.62,0.95+dz); dr.material=cupM; dr.isPickable=false;
    const kn=BABYLON.MeshBuilder.CreateSphere('b_cupknob'+i,{diameter:0.035,segments:8},scene);
    kn.position.set(-W/2+0.23,1.62,0.95+dz*0.35); kn.material=brassM; kn.isPickable=false;
  });
  const cupTop=BABYLON.MeshBuilder.CreateBox('b_cuptop',{width:0.22,height:0.05,depth:0.56},scene);
  cupTop.position.set(-W/2+0.11,1.955,0.95); cupTop.material=cupM; cupTop.isPickable=false;

  // ── mats ───────────────────────────────────────────────────────────────────
  const matM=mat('b_matM'); matM.diffuseColor=new BABYLON.Color3(0.26,0.08,0.07); matM.backFaceCulling=false;
  const bathmat=BABYLON.MeshBuilder.CreatePlane('b_bathmat',{width:1.15,height:0.62},scene);
  bathmat.rotation.x=Math.PI/2; bathmat.position.set(0,0.013,-D/2+1.75); bathmat.material=matM;
  const rugM=mat('b_rugM'); rugM.diffuseColor=new BABYLON.Color3(0.20,0.19,0.16); rugM.backFaceCulling=false;
  const rug=BABYLON.MeshBuilder.CreatePlane('b_rug',{width:1.0,height:1.5},scene);
  rug.rotation.x=Math.PI/2; rug.position.set(0,0.012,1.35); rug.material=rugM;

  // ── the tin jug and pan, on the floor at the head of the tub ──────────────
  const tinM=mat('b_tinM'); tinM.diffuseColor=new BABYLON.Color3(0.46,0.45,0.42);
  tinM.specularColor=new BABYLON.Color3(0.80,0.78,0.72); tinM.specularPower=90;
  const JX=-1.62, JZ=-1.52;
  // shallow pan
  const washPanProfile=[[0.00,0.008],[0.10,0.010],[0.155,0.028],[0.175,0.062],[0.163,0.070],
                    [0.150,0.050],[0.090,0.024],[0.00,0.018]].map(p=>new BABYLON.Vector2(p[0],p[1]));
  const washPan=BABYLON.MeshBuilder.CreateLathe('b_washpan',{shape:washPanProfile,tessellation:26,sideOrientation:BABYLON.Mesh.DOUBLESIDE},scene);
  washPan.position.set(JX,0,JZ); washPan.scaling.set(1.02,1,1); washPan.material=tinM;
  const panWaterM=mat('b_panWaterM'); panWaterM.diffuseColor=new BABYLON.Color3(0.10,0.12,0.11);
  panWaterM.specularColor=new BABYLON.Color3(0.4,0.45,0.44); panWaterM.specularPower=180; panWaterM.alpha=0.85;
  const panWater=BABYLON.MeshBuilder.CreateCylinder('b_panWater',{diameter:0.29,height:0.008,tessellation:26},scene);
  panWater.position.set(JX,0.042,JZ); panWater.material=panWaterM; panWater.isPickable=false;
  // wire loop handle on the pan
  const panHandle=BABYLON.MeshBuilder.CreateTorus('b_panHandle',{diameter:0.075,thickness:0.008,tessellation:12},scene);
  panHandle.position.set(JX+0.20,0.055,JZ); panHandle.rotation.x=Math.PI/2; panHandle.material=tinM;
  // jug standing in the pan
  const jugProfile=[[0.00,0.005],[0.070,0.010],[0.082,0.032],[0.100,0.100],[0.096,0.165],
                    [0.072,0.215],[0.054,0.245],[0.060,0.272],[0.072,0.284],[0.058,0.286],
                    [0.048,0.262],[0.062,0.212],[0.086,0.160],[0.090,0.100],[0.070,0.030],[0.00,0.026]]
                   .map(p=>new BABYLON.Vector2(p[0],p[1]));
  const jug=BABYLON.MeshBuilder.CreateLathe('b_washjug',{shape:jugProfile,tessellation:24,sideOrientation:BABYLON.Mesh.DOUBLESIDE},scene);
  jug.position.set(JX+0.02,0.030,JZ+0.01); jug.material=tinM;
  const jugHandle=BABYLON.MeshBuilder.CreateTorus('b_washjugHandle',{diameter:0.115,thickness:0.013,tessellation:16},scene);
  jugHandle.position.set(JX+0.02-0.095,0.030+0.175,JZ+0.01); jugHandle.rotation.x=Math.PI/2; jugHandle.rotation.z=0.10;
  jugHandle.material=tinM;
  interactables.set('b_washjug','washjug'); interactables.set('b_washpan','washjug');
  interactables.set('b_washjugHandle','washjug');

  // ── ivy, in the back right corner, climbing behind the head of the bath ────
  const ivyLeafA=mat('b_ivyA'); ivyLeafA.diffuseColor=new BABYLON.Color3(0.155,0.235,0.100);
  ivyLeafA.specularColor=new BABYLON.Color3(0.12,0.16,0.09); ivyLeafA.specularPower=40; ivyLeafA.backFaceCulling=false;
  ivyLeafA.emissiveColor=new BABYLON.Color3(0.012,0.020,0.009);
  const ivyLeafB=mat('b_ivyB'); ivyLeafB.diffuseColor=new BABYLON.Color3(0.095,0.165,0.070);
  ivyLeafB.specularColor=new BABYLON.Color3(0.09,0.13,0.08); ivyLeafB.specularPower=40; ivyLeafB.backFaceCulling=false;
  ivyLeafB.emissiveColor=new BABYLON.Color3(0.009,0.015,0.007);
  const ivyStemM=mat('b_ivyStemM'); ivyStemM.diffuseColor=new BABYLON.Color3(0.135,0.110,0.065);
  ivyStemM.specularColor=new BABYLON.Color3(0.10,0.09,0.06); ivyStemM.backFaceCulling=false;

  // a three lobed ivy leaf, drawn once and stamped along the runners
  const LEAF=[[0,-0.140],[0.055,-0.105],[0.130,-0.050],[0.185,0.030],[0.105,0.100],
              [0.062,0.185],[0,0.255],[-0.062,0.185],[-0.105,0.100],[-0.185,0.030],
              [-0.130,-0.050],[-0.055,-0.105]];
  // runners: w 0 = back wall (leaves face +z), w 1 = right wall (leaves face -x)
  const IVY_STEMS=[
    { w:0, p:[[2.60,0.02,-2.462],[2.58,0.35,-2.462],[2.66,0.72,-2.462],[2.60,1.10,-2.462],[2.68,1.50,-2.462],[2.62,1.95,-2.462],[2.66,2.35,-2.462],[2.60,2.62,-2.462]] },
    { w:0, p:[[2.84,0.02,-2.458],[2.86,0.40,-2.458],[2.80,0.85,-2.458],[2.86,1.30,-2.458],[2.82,1.75,-2.458],[2.85,2.06,-2.458]] },
    { w:1, p:[[2.952,0.02,-2.40],[2.952,0.45,-2.34],[2.952,0.90,-2.42],[2.952,1.35,-2.30],[2.952,1.70,-2.24]] },
    { w:0, p:[[2.50,0.02,-2.465],[2.46,0.30,-2.465],[2.52,0.55,-2.465],[2.44,0.85,-2.465],[2.48,1.05,-2.465]] },
    { w:0, p:[[2.72,1.32,-2.440],[2.74,1.06,-2.385],[2.70,0.80,-2.345],[2.73,0.58,-2.305]] },
    { w:1, p:[[2.950,0.02,-2.10],[2.950,0.38,-2.14],[2.950,0.70,-2.08],[2.950,1.00,-2.12]] }
  ];
  const ivyTubes=[];
  IVY_STEMS.forEach(function(st,i){
    const path=st.p.map(function(q){return new V(q[0],q[1],q[2]);});
    const tube=BABYLON.MeshBuilder.CreateTube('b_ivyStem'+i,{path:path,radius:0.0062,tessellation:5,cap:BABYLON.Mesh.CAP_ALL},scene);
    tube.material=ivyStemM; ivyTubes.push(tube);
  });
  const ivyStemMerged=BABYLON.Mesh.MergeMeshes(ivyTubes,true,true,undefined,false,false);
  if(ivyStemMerged){ ivyStemMerged.name='b_ivyStems'; ivyStemMerged.material=ivyStemM; interactables.set('b_ivyStems','ivy'); }

  const ivyPos=[[],[]], ivyIdx=[[],[]];
  function stampLeaf(cx,cy,cz,wall,off,size,roll,tilt,set){
    const P=ivyPos[set], I=ivyIdx[set];
    const base=P.length/3;
    const cr=Math.cos(roll), sr=Math.sin(roll);
    function put(lx,ly){
      const rx=lx*cr - ly*sr, ry=lx*sr + ly*cr;
      const depth=Math.max(0,ly)*tilt + Math.abs(lx)*0.14;
      const px=(wall===0)? (cx+off+rx) : (cx-depth);
      const py=cy+ry;
      const pz=(wall===0)? (cz+depth) : (cz+off+rx);
      P.push(px, Math.max(py,0.012), Math.max(pz,-2.478));
    }
    put(0,0);
    for(let k=0;k<LEAF.length;k++) put(LEAF[k][0]*size, LEAF[k][1]*size);
    for(let k=0;k<LEAF.length;k++) I.push(base, base+1+((k+1)%LEAF.length), base+1+k);
  }
  IVY_STEMS.forEach(function(st){
    for(let s=0;s<st.p.length-1;s++){
      const a=st.p[s], b=st.p[s+1];
      const dx=b[0]-a[0], dy=b[1]-a[1], dz=b[2]-a[2];
      const len=Math.sqrt(dx*dx+dy*dy+dz*dz);
      const steps=Math.max(1,Math.round(len/0.052));
      for(let k=0;k<steps;k++){
        const t=(k+0.35)/steps;
        const cx=a[0]+dx*t, cy=a[1]+dy*t, cz=a[2]+dz*t;
        const n=(Math.random()<0.42)?2:1;
        for(let j=0;j<n;j++){
          const side=(Math.random()*2-1);
          const off=side*0.050;
          const size=0.30+Math.random()*0.14;
          const roll=(Math.random()*2-1)*1.1 + (side>0?0.35:-0.35);
          const tilt=0.22+Math.random()*0.45;
          const set=(Math.random()<0.45)?1:0;
          stampLeaf(cx, cy+(Math.random()-0.5)*0.03, cz, st.w, off, size, roll, tilt, set);
        }
      }
    }
  });
  let ivyLeafTris=0;
  [[0,ivyLeafA,'b_ivyLeavesA'],[1,ivyLeafB,'b_ivyLeavesB']].forEach(function(cfg){
    const pos=ivyPos[cfg[0]], idx=ivyIdx[cfg[0]];
    if(!pos.length) return;
    const nrm=[]; BABYLON.VertexData.ComputeNormals(pos,idx,nrm);
    const vd=new BABYLON.VertexData(); vd.positions=pos; vd.indices=idx; vd.normals=nrm;
    const m=new BABYLON.Mesh(cfg[2],scene); vd.applyToMesh(m,true); m.material=cfg[1];
    interactables.set(cfg[2],'ivy');
    ivyLeafTris+=idx.length/3;
  });
  interactables.set('b_ivyStems','ivy');

  // ── one web, one spider, in the back left corner ───────────────────────────
  makeWeb('b_web1', -W/2+0.15, H-0.55, -D/2+0.15, Math.PI/4, 0.62);
  const spiderM=mat('b_spiderM'); spiderM.diffuseColor=new BABYLON.Color3(0.05,0.04,0.035);
  const spiderBody=BABYLON.MeshBuilder.CreateSphere('b_spider',{diameter:0.10,segments:8},scene);
  spiderBody.position.set(-W/2+0.28,H-0.72,-D/2+0.28); spiderBody.scaling.set(1,0.65,1.25); spiderBody.material=spiderM;
  for(let l=0;l<8;l++){
    const a=l/8*Math.PI*2;
    const leg=BABYLON.MeshBuilder.CreateCylinder('b_leg'+l,{diameterTop:0.006,diameterBottom:0.012,height:0.26,tessellation:4},scene);
    leg.position.set(-W/2+0.28+Math.cos(a)*0.09,H-0.70,-D/2+0.28+Math.sin(a)*0.09);
    leg.rotation.x=Math.sin(a)*0.7; leg.rotation.z=Math.cos(a)*0.7; leg.material=spiderM;
  }
  interactables.set('b_spider','spider'); interactables.set('b_leg0','spider');
  scene.meshes.forEach(function(m){ if(m.name.indexOf('b_mirror')===0) interactables.set(m.name,'basin_mirror'); });
  interactables.set('b_tub','bathtub'); interactables.set('b_tubrim','bathtub');
  interactables.set('b_water','bathtub');

  // ── light: a pendant, a sconce by the basin, moonlight through the window ──
  const shadeM=mat('b_shadeM'); shadeM.diffuseColor=new BABYLON.Color3(0.62,0.58,0.48);
  shadeM.emissiveColor=new BABYLON.Color3(0.22,0.16,0.08); shadeM.backFaceCulling=false;
  const cord=BABYLON.MeshBuilder.CreateCylinder('b_cord',{diameter:0.014,height:0.92,tessellation:6},scene);
  cord.position.set(0,H-0.46,0.25); cord.material=ironM;
  const shade=BABYLON.MeshBuilder.CreateCylinder('b_shade',{diameterTop:0.10,diameterBottom:0.36,height:0.20,tessellation:20},scene);
  shade.position.set(0,2.48,0.25); shade.material=shadeM;
  const bulb=BABYLON.MeshBuilder.CreateSphere('b_bulb',{diameter:0.09,segments:8},scene);
  bulb.position.set(0,2.40,0.25); bulb.material=emitM('b_bulbM',1.0,0.82,0.52,0.95);
  const pend=new BABYLON.PointLight('b_pend',new V(0,2.34,0.25),scene);
  pend.diffuse=new BABYLON.Color3(1.0,0.80,0.52); pend.intensity=2.1; pend.range=10;

  const sconceArm=BABYLON.MeshBuilder.CreateCylinder('b_scArm',{diameter:0.02,height:0.14,tessellation:6},scene);
  sconceArm.rotation.z=Math.PI/2; sconceArm.position.set(W/2-0.07,1.92,0.42); sconceArm.material=brassM;
  const sconceShade=BABYLON.MeshBuilder.CreateCylinder('b_scShade',{diameterTop:0.05,diameterBottom:0.13,height:0.11,tessellation:14},scene);
  sconceShade.position.set(W/2-0.16,1.99,0.42); sconceShade.material=shadeM;
  const sconceBulb=BABYLON.MeshBuilder.CreateSphere('b_scBulb',{diameter:0.05,segments:6},scene);
  sconceBulb.position.set(W/2-0.16,1.95,0.42); sconceBulb.material=emitM('b_scBulbM',1.0,0.84,0.56,0.95);
  const sconceL=new BABYLON.PointLight('b_sconce',new V(W/2-0.26,1.92,0.42),scene);
  sconceL.diffuse=new BABYLON.Color3(1.0,0.78,0.50); sconceL.intensity=1.7; sconceL.range=6.0;

  // a matching sconce on the WC wall, so the left half is not a black corner
  const sconceArm2=BABYLON.MeshBuilder.CreateCylinder('b_sc2Arm',{diameter:0.02,height:0.14,tessellation:6},scene);
  sconceArm2.rotation.z=Math.PI/2; sconceArm2.position.set(-W/2+0.07,1.92,0.42); sconceArm2.material=brassM;
  const sconceShade2=BABYLON.MeshBuilder.CreateCylinder('b_sc2Shade',{diameterTop:0.05,diameterBottom:0.13,height:0.11,tessellation:14},scene);
  sconceShade2.position.set(-W/2+0.16,1.99,0.42); sconceShade2.material=shadeM;
  const sconceBulb2=BABYLON.MeshBuilder.CreateSphere('b_sc2Bulb',{diameter:0.05,segments:6},scene);
  sconceBulb2.position.set(-W/2+0.16,1.95,0.42); sconceBulb2.material=emitM('b_sc2BulbM',1.0,0.84,0.56,0.95);
  const sconceL2=new BABYLON.PointLight('b_sconce2',new V(-W/2+0.26,1.92,0.42),scene);
  sconceL2.diffuse=new BABYLON.Color3(1.0,0.78,0.50); sconceL2.intensity=1.7; sconceL2.range=6.0;

  const moonL=new BABYLON.PointLight('b_moon',new V(0,2.25,-D/2+0.55),scene);
  moonL.diffuse=new BABYLON.Color3(0.55,0.68,0.92); moonL.intensity=0.45; moonL.range=8.0;

  // a cold spill into the corner, so the ivy is not growing in a black hole
  const ivyL=new BABYLON.PointLight('b_ivyLight',new V(2.40,1.55,-2.00),scene);
  ivyL.diffuse=new BABYLON.Color3(0.62,0.74,0.95); ivyL.intensity=0.42; ivyL.range=3.6;

  const ambient=new BABYLON.HemisphericLight('b_amb',new V(0,1,0),scene);
  ambient.intensity=1.05; ambient.diffuse=new BABYLON.Color3(0.60,0.58,0.55);
  ambient.groundColor=new BABYLON.Color3(0.30,0.29,0.26);

  buildDoor('door_bedroom', 0, D/2, Math.PI, 0.94, 2.18);
  makeRoomSwitch('bathroom', 0.85, 1.35, D/2-0.06, Math.PI);
}
