function buildLivingRoom(){
  const W=16, D=12, H=4.5;
  const wallM = pbr('lr_wallM', TEX.plaster_d, TEX.plaster_n, 3, 2, new BABYLON.Color3(0.28,0.24,0.30));
  const floorM = pbr('lr_floorM', TEX.wood_d, TEX.wood_n, 5, 4, new BABYLON.Color3(0.35,0.25,0.16));
  const ceilM = pbr('lr_ceilM', TEX.beam_d, TEX.beam_n, 4, 3, new BABYLON.Color3(0.15,0.10,0.06));
  const woodM = pbr('lr_woodM', TEX.darkwood_d, TEX.darkwood_n, 3, 1, new BABYLON.Color3(0.3,0.22,0.12));

  // Faded oxblood damask, with walnut joinery rather than bare flat plaster.
  const paperTex=new BABYLON.DynamicTexture('lr_damaskTex',{width:256,height:256},scene,false);
  const pc=paperTex.getContext();
  pc.fillStyle='#583c40'; pc.fillRect(0,0,256,256);
  pc.strokeStyle='#b38b70'; pc.lineWidth=2.2;
  for(let row=-1;row<5;row++) for(let col=-1;col<5;col++){
    const x=col*64+(row%2)*32, y=row*64;
    pc.beginPath(); pc.moveTo(x,y-25);
    pc.bezierCurveTo(x+25,y-13,x+25,y+13,x,y+25);
    pc.bezierCurveTo(x-25,y+13,x-25,y-13,x,y-25); pc.stroke();
    pc.beginPath(); pc.moveTo(x,y-15); pc.quadraticCurveTo(x+12,y,x,y+15); pc.quadraticCurveTo(x-12,y,x,y-15); pc.stroke();
    pc.fillStyle='#a58566'; pc.fillRect(x-1,y-2,2,4);
  }
  paperTex.update(); paperTex.uScale=3; paperTex.vScale=2;
  wallM.diffuseTexture=paperTex; wallM.bumpTexture=null; wallM.diffuseColor=new BABYLON.Color3(0.88,0.77,0.73);
  const joinM=pbr('lr_joinM',TEX.darkwood_d,TEX.darkwood_n,1,1,new BABYLON.Color3(0.68,0.43,0.23));
  const panelM=pbr('lr_panelM',TEX.wood_d,TEX.wood_n,1,1,new BABYLON.Color3(0.40,0.25,0.14));
  const brassM=mat('lr_brassM'); brassM.diffuseColor=new BABYLON.Color3(0.53,0.36,0.13); brassM.specularColor=new BABYLON.Color3(0.30,0.23,0.12);
  function box(n,w,h,d,x,y,z,m){const b=BABYLON.MeshBuilder.CreateBox(n,{width:w,height:h,depth:d},scene);b.position.set(x,y,z);b.material=m;b.isPickable=false;return b;}
  function ball(n,diam,x,y,z,m,sx=1,sy=1,sz=1){const b=BABYLON.MeshBuilder.CreateSphere(n,{diameter:diam,segments:10},scene);b.position.set(x,y,z);b.scaling.set(sx,sy,sz);b.material=m;b.isPickable=false;return b;}
  function cyl(n,diam,h,x,y,z,m){const b=BABYLON.MeshBuilder.CreateCylinder(n,{diameter:diam,height:h,tessellation:12},scene);b.position.set(x,y,z);b.material=m;b.isPickable=false;return b;}
  function trimRun(n,length,x,z,side){
    box(n+'_back',side?0.04:length,1.18,side?length:0.04,x,0.59,z,panelM);
    box(n+'_base',side?0.10:length,0.16,side?length:0.10,x,0.08,z,joinM);
    box(n+'_cap',side?0.13:length,0.085,side?length:0.13,x,1.2,z,joinM);
    const count=Math.ceil(length/1.1),step=length/count;
    for(let i=0;i<count;i++){
      const q=-length/2+(i+0.5)*step;
      const frameX=x+(side?0:q),frameZ=z+(side?q:0);
      box(n+'_recess'+i,side?0.065:step-0.1,0.76,side?step-0.1:0.065,frameX,0.62,frameZ,panelM);
      box(n+'_stile'+i,side?0.08:0.065,1.1,side?0.065:0.08,x+(side?0:q-step/2),0.62,z+(side?q-step/2:0),joinM);
      for(const y of [0.23,1.0])box(n+'_rail'+i+'_'+y,side?0.09:step-0.09,0.04,side?step-0.09:0.09,frameX,y,frameZ,joinM);
    }
  }

  const floor=BABYLON.MeshBuilder.CreateGround('lr_floor',{width:W,height:D,subdivisions:4},scene);
  floor.material=floorM; floor.receiveShadows=true;
  const ceil=BABYLON.MeshBuilder.CreatePlane('lr_ceil',{width:W,height:D},scene);
  ceil.position.y=H; ceil.rotation.x=Math.PI/2; ceilM.backFaceCulling=false; ceil.material=ceilM;
  function lrWall(n,w,h,pos,ry){ const m=BABYLON.MeshBuilder.CreatePlane(n,{width:w,height:h},scene); m.position.copyFrom(pos); m.rotation.y=ry; const wm=wallM.clone(n+'_m'); wm.backFaceCulling=false; m.material=wm; }
  lrWall('lr_wB',W,H,new BABYLON.Vector3(0,H/2,-D/2),0); lrWall('lr_wL',D,H,new BABYLON.Vector3(-W/2,H/2,0),Math.PI/2);
  doorwayWall('lr_wF',W,H,0,D/2,Math.PI,wallM,[{dx:0,dz:D/2,dw:1.5,dh:2.5}]);
  // Solid right wall: the living room is reached only from the entrance hall,
  // so there is no door through to the kitchen.
  lrWall('lr_wR',D,H,new BABYLON.Vector3(W/2,H/2,0),-Math.PI/2);
  // DynamicTexture.clone() makes a blank canvas; all wall segments share the painted wallpaper.
  scene.meshes.filter(m=>/^lr_w[BLFR](?:_|$)/.test(m.name)).forEach(m=>{if(m.material)m.material.diffuseTexture=paperTex;});
  makeWindow('win_lB1', -4.5, 2.9, -D/2, 0);
  makeWindow('win_lF1', -4.2, 2.9,  D/2, Math.PI);
  makeWindow('win_lF2',  4.2, 2.9,  D/2, Math.PI);

  trimRun('lr_panelB',W,0,-5.92,false);
  trimRun('lr_panelL',D,-7.92,0,true);
  trimRun('lr_panelFL',7.15,-4.425,5.92,false);
  trimRun('lr_panelFR',7.15,4.425,5.92,false);
  trimRun('lr_panelR1',2.15,7.92,-4.925,true);
  trimRun('lr_panelR2',8.15,7.92,1.925,true);
  for(const y of [4.28,4.39]){
    box('lr_corniceB'+y,W,0.08,0.14,0,y,-5.9,joinM); box('lr_corniceF'+y,W,0.08,0.14,0,y,5.9,joinM);
    box('lr_corniceL'+y,0.14,0.08,D,-7.9,y,0,joinM); box('lr_corniceR'+y,0.14,0.08,D,7.9,y,0,joinM);
  }

  // ── house elements ──
  makeWeb('el_liv_web1',-7.6,4.05,-5.6,0,1.0);
  makeWeb('el_liv_web2',-0.9,3.15,5.9,Math.PI,0.8);
  makeDust('el_liv_dust',-4.5,2.4,-5.4);
  makeWax('el_liv_wax1',-0.5,-5.35); makeWax('el_liv_wax2',0.65,-5.45,0.10);
  makeRockingChair('el_liv_rock',-6.3,-3.3,2.7);
  makeSheet('el_liv_sheet',6.3,-3.5,-0.6,true);
  makeFlowers('el_liv_flowers',4.6,-5.3,0);
  makeMoths('el_liv_moths',-1.1,1.1,-5.3);

  [-5,-2,1,4].forEach(bx=>{ const b=BABYLON.MeshBuilder.CreateBox('lr_beam'+bx,{width:0.3,height:0.28,depth:D},scene); b.position.set(bx,H-0.16,0); const bm=mat('lr_bm'+bx); bm.diffuseColor=new BABYLON.Color3(0.16,0.08,0.04); b.material=bm; });

  // Large arched window (back wall) — moonlight
  makeWindow('lr_win', 0, 2.4, -D/2 + 0.02, 0, 3.2, 3.0, {seed:23, glow:0.48, cols:3, rows:3, tw:420, th:400});
  const archM=mat('lr_archM'); archM.diffuseColor=new BABYLON.Color3(0.2,0.26,0.32);
  for(let a=0;a<8;a++){ const ang=(a/7)*Math.PI; const ax=Math.cos(ang)*1.5; const ay=3.9+Math.sin(ang)*0.45; const b=BABYLON.MeshBuilder.CreateBox('lr_archB'+a,{width:0.3,height:0.4,depth:0.3},scene); b.position.set(ax,ay,-D/2+0.1); b.material=archM; }
  const curtainM=mat('lr_curtainM');curtainM.diffuseColor=new BABYLON.Color3(0.22,0.32,0.31);
  const braidM=mat('lr_braidM');braidM.diffuseColor=new BABYLON.Color3(0.50,0.35,0.15);
  function curtains(n,x,z,width,front){
    const pole=cyl(n+'_pole',0.055,width+0.8,x,4.05,z,brassM);pole.rotation.z=Math.PI/2;
    for(const side of [-1,1]){
      const cx=x+side*(width/2+0.18);
      for(let i=0;i<5;i++){
        const f=ball(n+'_fold'+side+'_'+i,1,cx+(i-2)*0.12,2.03,z,curtainM,0.17,3.82,0.15);
        f.rotation.z=-side*0.035;
      }
      box(n+'_tie'+side,0.67,0.055,0.17,cx,1.6,z+(front?-0.06:0.06),braidM);
      cyl(n+'_tassel'+side,0.06,0.22,cx-side*0.23,1.45,z+(front?-0.08:0.08),braidM);
      ball(n+'_finial'+side,0.14,x+side*(width/2+0.45),4.05,z,brassM);
    }
  }
  curtains('lr_backDrapes',0,-5.65,3.2,false);
  curtains('lr_frontDrapesL',-4.2,5.66,1.35,true);
  curtains('lr_frontDrapesR',4.2,5.66,1.35,true);

  // Deep sandstone surround and open hearth on the right wall.
  const fpX=W/2-0.15, fpZ=0;
  const fpM=pbr('lr_fpM',TEX.rock_d,TEX.rock_n,1,1,new BABYLON.Color3(0.64,0.57,0.46));
  const fpDarkM=pbr('lr_fpDarkM',TEX.mstone_d,TEX.mstone_n,1,1,new BABYLON.Color3(0.48,0.43,0.36));
  box('lr_chimneyBreast',0.6,4.1,2.85,7.65,2.05,0,fpDarkM);
  const fbm=mat('lr_fbM');fbm.diffuseColor=new BABYLON.Color3(0.025,0.018,0.013);
  const fb=BABYLON.MeshBuilder.CreateBox('lr_firebox',{width:0.12,height:1.92,depth:1.95},scene);fb.position.set(7.23,1.06,0);fb.material=fbm;
  for(const z of [-1.18,1.18]){
    box('lr_fpPillar'+z,0.63,2.25,0.43,7.1,1.18,z,fpM);
    for(let row=0;row<6;row++)box('lr_fpCourse'+z+'_'+row,0.67,0.32,0.47,7.07,0.22+row*0.375,z,row%2?fpM:fpDarkM);
  }
  box('lr_fpLintel',0.69,0.42,2.8,7.08,2.4,0,fpM);
  for(const z of [-1.02,-0.52,0.52,1.02])box('lr_lintelJoint'+z,0.035,0.39,0.014,6.72,2.4,z,fpDarkM);
  box('lr_fpKeyStone',0.12,0.49,0.42,6.7,2.43,0,fpM);
  box('lr_hearthSlab',1.37,0.09,3.08,7.28,0.045,0,fpM);
  const mantel=BABYLON.MeshBuilder.CreateBox('lr_mantel',{width:0.91,height:0.15,depth:3.05},scene);mantel.position.set(7.07,2.7,0);mantel.material=joinM;
  for(let row=0;row<4;row++)for(let col=0;col<4;col++)box('lr_chimneyCourse'+row+'_'+col,0.06,0.32,0.63,7.31,2.98+row*0.37,-1.05+col*0.7,(row+col)%2?fpM:fpDarkM);
  const emberM=mat('lr_emberM');emberM.emissiveColor=new BABYLON.Color3(0.6,0.18,0.02);
  const embers=BABYLON.MeshBuilder.CreateBox('lr_embers',{width:0.55,height:0.035,depth:1.65},scene);embers.position.set(7.0,0.13,0);embers.material=emberM;
  const logM=pbr('lr_logM',TEX.beam_d,TEX.beam_n,1,1,new BABYLON.Color3(0.19,0.10,0.06));
  for(let i=0;i<3;i++){const log=cyl('lr_fireLog'+i,0.15,1.34,7.05+(i%2)*0.16,0.23+(i===2?0.12:0),-0.1,logM);log.rotation.x=Math.PI/2;log.rotation.y=(i-1)*0.18;}
  const flameM=mat('lr_fireFlameM');flameM.emissiveColor=new BABYLON.Color3(1.0,0.37,0.07);flameM.diffuseColor=new BABYLON.Color3(0.75,0.16,0.02);
  const fireFlames=[];
  for(let i=0;i<5;i++){const f=BABYLON.MeshBuilder.CreateCylinder('lr_fireFlame'+i,{diameterTop:0,diameterBottom:0.16,height:0.42+(i%3)*0.13,tessellation:7},scene);f.position.set(6.96,0.50+(i%3)*0.045,-0.58+i*0.29);f.material=flameM;f.isPickable=false;fireFlames.push(f);}
  const mirrorM=mat('lr_mirrorM');mirrorM.diffuseColor=new BABYLON.Color3(0.14,0.18,0.19);mirrorM.emissiveColor=new BABYLON.Color3(0.025,0.035,0.04);mirrorM.specularColor=new BABYLON.Color3(0.26,0.24,0.17);
  ball('lr_mantelMirrorFrame',1,7.21,3.4,0,brassM,0.11,1.10,1.63);
  ball('lr_mantelMirrorGlass',1,7.14,3.4,0,mirrorM,0.04,0.94,1.45);
  for(const z of [-1.17,1.17]){
    cyl('lr_mantelCandleFoot'+z,0.17,0.045,7.0,2.80,z,brassM);cyl('lr_mantelCandleStem'+z,0.055,0.25,7.0,2.94,z,brassM);
    const waxM=mat('lr_candleWaxM'+z);waxM.diffuseColor=new BABYLON.Color3(0.75,0.63,0.45);
    cyl('lr_mantelCandle'+z,0.075,0.26,7.0,3.15,z,waxM);ball('lr_mantelCandleFlame'+z,0.065,7.0,3.31,z,emitM('lr_candleFire'+z,1,0.56,0.16,1),0.7,1.7,0.7);
  }

  // A rolled-arm, button-tufted oxblood sofa, turned into the room.
  const couchM=mat('lr_couchM'); couchM.diffuseColor=new BABYLON.Color3(0.37,0.15,0.12); couchM.specularColor=new BABYLON.Color3(0.12,0.07,0.05); couchM.specularPower=18;
  const weltM=mat('lr_weltM'); weltM.diffuseColor=new BABYLON.Color3(0.20,0.085,0.06);
  const sofaRoot=new BABYLON.TransformNode('lr_sofaRoot',scene);sofaRoot.position.set(-6.35,0,0.75);sofaRoot.rotation.y=Math.PI/2;
  function sofaPart(m){m.parent=sofaRoot;return m;}
  sofaPart(box('lr_couch',3.1,0.34,1.24,0,0.43,0,couchM));
  sofaPart(ball('lr_couchBack',1,0,1.0,-0.51,couchM,3.08,1.13,0.38));
  for(const x of [-1.41,1.41]){
    sofaPart(ball('lr_sofaArm'+x,1,x,0.77,0,couchM,0.40,0.68,1.36));
    sofaPart(ball('lr_armRoll'+x,1,x,1.00,0,couchM,0.41,0.32,1.36));
  }
  for(let i=0;i<3;i++)sofaPart(ball('lr_sofaCushion'+i,1,-0.86+i*0.86,0.66,0.08,couchM,0.83,0.22,0.95));
  for(const x of [-1.13,1.13])for(const z of [-0.43,0.43])sofaPart(cyl('lr_sofaFoot'+x+'_'+z,0.11,0.25,x,0.125,z,joinM));
  for(let row=0;row<2;row++)for(let col=0;col<7;col++)sofaPart(ball('lr_tuft'+row+'_'+col,0.055,-1.13+col*0.375,0.91+row*0.28,-0.33,weltM));
  const pillowM=mat('lr_pillowM');pillowM.diffuseColor=new BABYLON.Color3(0.42,0.32,0.16);
  const pillow=sofaPart(ball('lr_sofaPillow',1,-0.84,0.94,-0.16,pillowM,0.48,0.48,0.18));pillow.rotation.z=-0.25;

  // An ornate low rug anchors the seating, leaving the centered camera and exits clear.
  const rugTex=new BABYLON.DynamicTexture('lr_rugTex',{width:512,height:512},scene,false);
  const rc=rugTex.getContext();rc.fillStyle='#703e37';rc.fillRect(0,0,512,512);
  rc.strokeStyle='#b09362';rc.lineWidth=10;rc.strokeRect(15,15,482,482);rc.lineWidth=3;rc.strokeRect(34,34,444,444);
  rc.strokeStyle='#3b3430';rc.lineWidth=14;rc.strokeRect(48,48,416,416);
  for(let i=0;i<16;i++){const q=65+i*25;rc.fillStyle=i%2?'#b19466':'#948071';rc.fillRect(q,22,8,8);rc.fillRect(q,482,8,8);rc.fillRect(22,q,8,8);rc.fillRect(482,q,8,8);}
  rc.save();rc.translate(256,256);rc.rotate(Math.PI/4);rc.fillStyle='#303e40';rc.fillRect(-105,-105,210,210);rc.strokeStyle='#b79a67';rc.lineWidth=6;rc.strokeRect(-105,-105,210,210);rc.fillStyle='#a57c53';rc.fillRect(-56,-56,112,112);rc.restore();
  for(let y=90;y<440;y+=65)for(let x=90;x<440;x+=65){if(Math.hypot(x-256,y-256)<130)continue;rc.beginPath();rc.moveTo(x,y-11);rc.lineTo(x+8,y);rc.lineTo(x,y+11);rc.lineTo(x-8,y);rc.closePath();rc.fillStyle='#ba9663';rc.fill();}
  rugTex.update();const rugM=mat('lr_rugM');rugM.diffuseTexture=rugTex;rugM.specularColor=new BABYLON.Color3(0,0,0);
  const rug=BABYLON.MeshBuilder.CreateGround('lr_parlourRug',{width:4.9,height:4.3},scene);rug.position.set(-4.8,0.017,0.65);rug.material=rugM;rug.isPickable=false;

  // Tea table beside the sofa, not through the player's centered viewpoint.
  const tabletop=BABYLON.MeshBuilder.CreateCylinder('lr_table',{diameter:1.25,height:0.085,tessellation:32},scene);tabletop.position.set(-3.85,0.74,0.9);tabletop.material=woodM;
  cyl('lr_tableApron',1.1,0.17,-3.85,0.62,0.9,joinM);
  for(const x of [-4.23,-3.47])for(const z of [0.52,1.28])cyl('lr_tableLeg'+x+'_'+z,0.08,0.59,x,0.295,z,joinM);
  const chinaM=mat('lr_chinaM');chinaM.diffuseColor=new BABYLON.Color3(0.82,0.76,0.62);
  cyl('lr_teaSaucer',0.23,0.018,-3.54,0.795,0.87,chinaM);
  cyl('lr_teaCup',0.13,0.14,-3.54,0.87,0.87,chinaM);
  const cupHandle=BABYLON.MeshBuilder.CreateTorus('lr_cupHandle',{diameter:0.12,thickness:0.023,tessellation:12},scene);cupHandle.position.set(-3.46,0.87,0.87);cupHandle.rotation.x=Math.PI/2;cupHandle.material=chinaM;cupHandle.isPickable=false;
  // tea in the cup, and the pot that lifts off the tray to pour it
  const teaSurfM=mat('lr_teaSurfM'); teaSurfM.diffuseColor=new BABYLON.Color3(0.17,0.095,0.04);
  teaSurfM.emissiveColor=new BABYLON.Color3(0.06,0.03,0.012); teaSurfM.specularColor=new BABYLON.Color3(0.30,0.24,0.14); teaSurfM.specularPower=64;
  const teaSurf=BABYLON.MeshBuilder.CreateDisc('lr_teaSurface',{radius:0.055,tessellation:20},scene);
  teaSurf.position.set(-3.54,0.9415,0.87); teaSurf.rotation.x=-Math.PI/2; teaSurf.material=teaSurfM; teaSurf.isPickable=false;

  // The pot hangs on a pivot at its own centre, so it can rise and tip as one piece.
  const potPivot=new BABYLON.TransformNode('lr_teaPotPivot',scene);
  potPivot.position.set(-4.08,0.91,0.90);
  const potBody=ball('lr_teaPot',0.29,0,0,0,chinaM,1,0.82,1); potBody.parent=potPivot;
  const potLid=cyl('lr_teaLid',0.17,0.025,0,0.118,0,brassM); potLid.parent=potPivot;
  const potKnob=ball('lr_teaKnob',0.05,0,0.142,0,brassM); potKnob.parent=potPivot;
  const potHandle=BABYLON.MeshBuilder.CreateTorus('lr_teaHandle',{diameter:0.15,thickness:0.022,tessellation:18},scene);
  potHandle.position.set(-0.155,0.05,0); potHandle.rotation.x=Math.PI/2; potHandle.material=chinaM; potHandle.isPickable=false; potHandle.parent=potPivot;
  const spout=cyl('lr_teaSpout',0.048,0.20,0.17,0.04,0,chinaM); spout.rotation.z=-0.86; spout.parent=potPivot;
  const spoutTip=new BABYLON.TransformNode('lr_teaSpoutTip',scene); spoutTip.parent=spout; spoutTip.position.set(0,0.10,0);

  const streamM=mat('lr_teaStreamM'); streamM.diffuseColor=new BABYLON.Color3(0.24,0.14,0.05);
  streamM.emissiveColor=new BABYLON.Color3(0.10,0.05,0.02); streamM.alpha=0; streamM.specularColor=new BABYLON.Color3(0,0,0);
  const stream=cyl('lr_teaStream',0.015,1,0,0,0,streamM); stream.setEnabled(false);

  // rest -> rise -> hover -> tip over the cup -> pour -> right itself -> settle
  const teaKeys=[
    [0.00,-4.08,0.910,0.90, 0.00],
    [0.12,-4.05,1.175,0.90, 0.02],
    [0.46,-4.05,1.215,0.90,-0.02],
    [0.56,-3.77,1.300,0.88,-1.05],
    [0.78,-3.77,1.288,0.88,-1.02],
    [0.88,-4.05,1.175,0.90, 0.02],
    [1.00,-4.08,0.910,0.90, 0.00],
  ];
  const tsm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
  let teaT=0;
  scene.registerBeforeRender(()=>{
    teaT=(teaT+engine.getDeltaTime()*0.001/11)%1;
    let i=0; while(i<teaKeys.length-2 && teaT>teaKeys[i+1][0]) i++;
    const a=teaKeys[i], b=teaKeys[i+1];
    const u=tsm((teaT-a[0])/(b[0]-a[0]));
    const bob=Math.sin(teaT*Math.PI*2*2)*0.012;
    potPivot.position.set(a[1]+(b[1]-a[1])*u, a[2]+(b[2]-a[2])*u+bob, a[3]+(b[3]-a[3])*u);
    potPivot.rotation.z=a[4]+(b[4]-a[4])*u;
    // the slow sway stops while it pours, so the spout aims straight into the cup
    const sway=1-tsm((teaT-0.50)/0.05)*(1-tsm((teaT-0.80)/0.05));
    potPivot.rotation.y=Math.sin(teaT*Math.PI*2)*0.18*sway;
    const pour=Math.min(1,Math.max(0,(teaT-0.565)/0.03))*(1-Math.min(1,Math.max(0,(teaT-0.755)/0.03)));
    if(pour>0.002){
      spoutTip.computeWorldMatrix(true);
      const tip=spoutTip.getAbsolutePosition();
      const rim=0.945, len=Math.max(0.03,tip.y-rim);
      stream.setEnabled(true);
      stream.position.set(tip.x,(tip.y+rim)/2,tip.z);
      stream.scaling.set(1,len,1);
      streamM.alpha=pour*0.85;
      const rip=1+0.10*Math.sin(teaT*Math.PI*2*22)*pour;
      teaSurf.scaling.set(rip,1,rip);
    } else {
      if(stream.isEnabled()) stream.setEnabled(false);
      teaSurf.scaling.set(1,1,1);
    }
  });

  // Crystal ball (glowing)
  const cbM=mat('lr_cbM'); cbM.diffuseColor=new BABYLON.Color3(0.08,0.12,0.2); cbM.emissiveColor=new BABYLON.Color3(0.06,0.1,0.18); cbM.specularColor=new BABYLON.Color3(0.3,0.4,0.6); cbM.specularPower=64; cbM.alpha=0.7;
  const crystalBall=BABYLON.MeshBuilder.CreateSphere('lr_crystalBall',{diameter:0.45,segments:16},scene);
  crystalBall.position.set(-W/2+3.5,1.18,-2); crystalBall.material=cbM;

  cyl('lr_orbPedestal',0.18,0.64,-4.5,0.32,-2,joinM);
  cyl('lr_orbFoot',0.6,0.08,-4.5,0.04,-2,joinM);
  cyl('lr_orbTray',0.65,0.07,-4.5,0.85,-2,joinM);
  const orbCradle=BABYLON.MeshBuilder.CreateTorus('lr_orbCradle',{diameter:0.3,thickness:0.055,tessellation:16},scene);orbCradle.position.set(-4.5,0.93,-2);orbCradle.material=brassM;orbCradle.isPickable=false;

  // Pentacle inlay
  const pentM=mat('lr_pentM'); pentM.diffuseColor=new BABYLON.Color3(0.15,0.1,0.05); pentM.emissiveColor=new BABYLON.Color3(0.04,0.02,0.01);
  const pent=BABYLON.MeshBuilder.CreateDisc('lr_pent',{diameter:2.5,tessellation:5},scene); pent.position.set(0,0.02,0); pent.rotation.x=Math.PI/2; pent.material=pentM;

  // ── THE BOOKCASE (back wall) ────────────────────────────────────────────────
  // What stood here was a 3m slab of wood with four boards poking out of it, four
  // identical translucent cones per shelf at dead-even spacing, no books at all,
  // and the photographs hovering in mid air behind the shelf edge. It read as a
  // pattern rather than furniture. This is a real case: carcass with sides, plinth
  // and cornice, five compartments, volumes with painted spines that lean and
  // leave gaps, specimen jars of different sizes, and the photographs standing on
  // a shelf of their own.
  const bsX = 4, bsHalfW = 1.5, bsBH = 3.24;
  const bsBackZ = -5.96, bsDepth = 0.34;
  const bsMidZ = bsBackZ + bsDepth/2, bsFrontZ = bsBackZ + bsDepth;
  const bsRoot = new BABYLON.TransformNode('lr_bsRoot', scene);
  const bsTrimM = pbr('lr_bsTrimM', TEX.darkwood_d, TEX.darkwood_n, 2, 2, new BABYLON.Color3(0.23,0.155,0.09));
  const bsDarkM = mat('lr_bsDarkM'); bsDarkM.diffuseColor = new BABYLON.Color3(0.045,0.034,0.026);
  const bsBox=(n,w,h,d,x,y,z,m)=>{const b=BABYLON.MeshBuilder.CreateBox(n,{width:w,height:h,depth:d},scene);b.position.set(x,y,z);b.material=m;b.isPickable=false;b.parent=bsRoot;return b;};

  const bsBack = bsBox('lr_bsBack', bsHalfW*2, bsBH, 0.03, bsX, bsBH/2, bsBackZ, bsDarkM);
  bsBack.isPickable = true;                                   // the case answers clicks
  bsBox('lr_bsSideL', 0.05, bsBH, bsDepth, bsX-bsHalfW, bsBH/2, bsMidZ, bsTrimM);
  bsBox('lr_bsSideR', 0.05, bsBH, bsDepth, bsX+bsHalfW, bsBH/2, bsMidZ, bsTrimM);
  bsBox('lr_bsPlinth', bsHalfW*2+0.10, 0.14, bsDepth+0.06, bsX, 0.07, bsMidZ, bsTrimM);
  bsBox('lr_bsCornice', bsHalfW*2+0.10, 0.06, bsDepth+0.06, bsX, bsBH-0.05, bsMidZ, bsTrimM);
  bsBox('lr_bsCrown', bsHalfW*2+0.14, 0.04, bsDepth+0.10, bsX, bsBH, bsMidZ, bsTrimM);

  // five compartments; the boards are 4cm thick and the top one closes the case
  const bsShelfY = [0.16,0.76,1.36,1.96,2.56];
  bsShelfY.forEach((sy,i)=>{
    // the boards stay unpickable: a click on the case reaches the back panel and
    // opens the bookshelf, instead of hitting a board that answers nothing
    bsBox('lr_bs'+i, bsHalfW*2-0.10, 0.04, bsDepth-0.02, bsX, sy-0.02, bsMidZ-0.005, bsTrimM);
    bsBox('lr_bsLip'+i, bsHalfW*2-0.10, 0.025, 0.012, bsX, sy-0.045, bsFrontZ-0.006, bsDarkM);
  });
  bsBox('lr_bsTop', bsHalfW*2-0.10, 0.035, bsDepth-0.02, bsX, 3.145, bsMidZ-0.005, bsTrimM);

  // ── the books ──────────────────────────────────────────────────────────────
  // One painted spine per colourway: leather, gilt rules at head and tail, a title
  // panel that reads as lettering at any distance, and enough wear that no two
  // look stamped from the same die.
  function lrSpineTex(i, base){
    const t = new BABYLON.DynamicTexture('lr_spineTex'+i, {width:64, height:256}, scene, false);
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
  const bsPalette = ['#4a1d18','#2a1c14','#1f3326','#3a2617','#5a4520','#17161a','#33202c','#2e3320'];
  const bsSpineM = bsPalette.map((col,i) => {
    const m = mat('lr_bsSpineM'+i);
    m.diffuseTexture = lrSpineTex(i, col);
    m.emissiveColor = new BABYLON.Color3(0.050,0.043,0.038);
    m.specularColor = new BABYLON.Color3(0.10,0.09,0.07); m.specularPower = 24;
    return m;
  });

  const bsBooks = [];
  function bsAddBook(sy, x, th, h, dp, lean, variant){
    const n = bsBooks.length;
    const pivot = new BABYLON.TransformNode('lr_bsPiv'+n, scene);
    pivot.parent = bsRoot;
    pivot.position.set(x, sy, bsBackZ+0.05+dp/2);
    pivot.rotation.z = lean;                                  // a lean tips it on its foot
    const b = BABYLON.MeshBuilder.CreateBox('lr_bsBook'+n, {width:th, height:h, depth:dp}, scene);
    b.parent = pivot; b.position.y = h/2; b.material = bsSpineM[variant]; b.isPickable = false;
    bsBooks.push(b);
  }
  const bsXMin = bsX-bsHalfW+0.055, bsXMax = bsX+bsHalfW-0.055;
  function bsFillShelf(sy, blocked){
    let x = bsXMin, guard = 0;
    while(x < bsXMax-0.05){
      if(++guard > 400) break;                                  // never spin on a bay edge
      const hit = blocked.find(([a,b]) => x >= a-0.02 && x <= b);
      if(hit){ x = hit[1]+0.025; continue; }
      if(Math.random() < 0.10){ x += 0.05+Math.random()*0.10; continue; }   // a gap where a book is out
      const th = 0.045+Math.random()*0.05;
      if(x+th > bsXMax) break;
      const h  = 0.26+Math.random()*0.19;
      const dp = 0.15+Math.random()*0.06;
      const lean = Math.random()<0.18 ? (Math.random()<0.5?-1:1)*(0.05+Math.random()*0.10) : 0;
      bsAddBook(sy, x+th/2, th, h, dp, lean, Math.floor(Math.random()*bsSpineM.length));
      x += th + 0.004;
    }
  }

  // ── the specimen jars ──────────────────────────────────────────────────────
  // Uneven sizes, uneven spacing, a brass lid and something suspended inside, so
  // they read as things kept rather than a row of identical cones.
  const bsGlassM = mat('lr_jarGlassM'); bsGlassM.diffuseColor = new BABYLON.Color3(0.22,0.26,0.22);
  bsGlassM.alpha = 0.40; bsGlassM.specularColor = new BABYLON.Color3(0.55,0.55,0.55); bsGlassM.specularPower = 64;
  const bsSpecM = [0,1,2].map(i => { const m = mat('lr_jarSpecM'+i);
    m.diffuseColor = new BABYLON.Color3([0.30,0.16,0.20][i],[0.13,0.20,0.12][i],[0.09,0.10,0.16][i]);
    m.specularColor = new BABYLON.Color3(0.18,0.18,0.18); return m; });
  const bsJars = [
    [2.82,0,0.17,0.30],[3.36,0,0.13,0.23],[4.62,0,0.19,0.34],[5.14,0,0.12,0.19],
    [3.04,1,0.15,0.26],[4.26,1,0.20,0.31],[5.10,1,0.13,0.22]
  ];
  bsJars.forEach(([jx,si,d,h],n)=>{
    const sy = bsShelfY[si], jz = bsBackZ+0.11+d/2;
    const jar = BABYLON.MeshBuilder.CreateCylinder('lr_jar'+n, {diameterTop:d*0.94, diameterBottom:d, height:h, tessellation:14}, scene);
    jar.position.set(jx, sy+h/2, jz); jar.material = bsGlassM; jar.isPickable = false; jar.parent = bsRoot;
    const spec = BABYLON.MeshBuilder.CreateSphere('lr_jarSpec'+n, {diameter:d*0.60, segments:8}, scene);
    spec.position.set(jx, sy+h*0.30, jz); spec.scaling.y = 1.7; spec.material = bsSpecM[n%3]; spec.isPickable = false; spec.parent = bsRoot;
    const lid = BABYLON.MeshBuilder.CreateCylinder('lr_jarLid'+n, {diameter:d*1.06, height:0.022, tessellation:14}, scene);
    lid.position.set(jx, sy+h+0.011, jz); lid.material = brassM; lid.isPickable = false; lid.parent = bsRoot;
  });

  // books, shelf by shelf: jars keep their own bays, the photographs keep theirs
  const bsBlocked = [[],[],[],[],[]];
  bsJars.forEach(([jx,si,d]) => bsBlocked[si].push([jx-d*0.75, jx+d*0.75]));
  bsBlocked[3].push([2.72, 5.28]);                            // the photograph shelf
  bsShelfY.forEach((sy,si) => bsFillShelf(sy, bsBlocked[si]));

  // Chandelier with dried herbs
  const chanY=H-0.5;
  const chanRing=BABYLON.MeshBuilder.CreateTorus('lr_chanRing',{diameter:1.5,thickness:0.04,tessellation:16},scene); chanRing.position.set(0,chanY,0); chanRing.material=mat('lr_chanM'); chanRing.material.diffuseColor=new BABYLON.Color3(0.12,0.1,0.08);
  for(let h=0;h<8;h++){ const ang=h/8*Math.PI*2; const hx=Math.cos(ang)*0.7, hz=Math.sin(ang)*0.7;
    const herb=BABYLON.MeshBuilder.CreateCylinder('lr_chanHerb'+h,{diameterTop:0.03,diameterBottom:0.08,height:0.3,tessellation:6},scene); herb.position.set(hx,chanY-0.2,hz); const hm=mat('lr_hm'+h); hm.diffuseColor=new BABYLON.Color3(0.25,0.3,0.12); herb.material=hm;
    const fl=BABYLON.MeshBuilder.CreateSphere('lr_cf'+h,{diameter:0.05,segments:6},scene); fl.position.set(hx,chanY+0.05,hz); fl.scaling.y=1.6; fl.material=emitM('lr_cfm'+h,1,0.62,0.12,1.0);
  }

  // ── the raven, caged ───────────────────────────────────────────────────────
  // He used to sit loose on the windowsill, hovering a hand's width off it. He
  // hangs in a domed iron cage now, off the beam, and the cage door is not shut.
  const cageX = 1.05, cageZ = -5.20, cageR = 0.30;
  const ironM = mat('lr_ironM');
  ironM.diffuseColor = new BABYLON.Color3(0.055,0.052,0.048);
  ironM.specularColor = new BABYLON.Color3(0.34,0.32,0.29); ironM.specularPower = 46;
  const cageBaseY = 1.10, cageTopY = 2.20;

  cyl('lr_cageChain', 0.026, 1.86, cageX, 3.28, cageZ, ironM);       // up into the beam
  const hook = BABYLON.MeshBuilder.CreateTorus('lr_cageHook', {diameter:0.10, thickness:0.022, tessellation:18}, scene);
  hook.position.set(cageX, 4.19, cageZ); hook.material = ironM; hook.isPickable = false;

  const cageBase = cyl('lr_cageBase', 0.66, 0.07, cageX, cageBaseY, cageZ, ironM);
  cageBase.isPickable = true;
  const cageRim = BABYLON.MeshBuilder.CreateTorus('lr_cageRim', {diameter:0.62, thickness:0.028, tessellation:28}, scene);
  cageRim.position.set(cageX, cageBaseY+0.05, cageZ); cageRim.material = ironM; cageRim.isPickable = false;

  const NBARS = 14;
  for(let i=0;i<NBARS;i++){
    const a = i/NBARS*Math.PI*2;
    const bx = cageX+Math.cos(a)*cageR, bz = cageZ+Math.sin(a)*cageR;
    cyl('lr_cageBar'+i, 0.016, cageTopY-cageBaseY-0.02, bx, (cageBaseY+cageTopY)/2, bz, ironM);
  }
  [1.16, 1.68, 2.19].forEach((ry,k)=>{
    const ring = BABYLON.MeshBuilder.CreateTorus('lr_cageRing'+k, {diameter:0.60, thickness:k===2?0.030:0.020, tessellation:28}, scene);
    ring.position.set(cageX, ry, cageZ); ring.material = ironM; ring.isPickable = false;
  });

  // domed crown, bent from eight bars rather than a solid lid
  for(let i=0;i<8;i++){
    const a = i/8*Math.PI*2, pts = [];
    for(let s=0;s<=7;s++){
      const t = s/7, rr = cageR*Math.cos(t*Math.PI/2)*0.97, yy = cageTopY+Math.sin(t*Math.PI/2)*0.30;
      pts.push(new BABYLON.Vector3(cageX+Math.cos(a)*rr, yy, cageZ+Math.sin(a)*rr));
    }
    const dome = BABYLON.MeshBuilder.CreateTube('lr_cageDome'+i, {path:pts, radius:0.011, tessellation:6, cap:BABYLON.Mesh.NO_CAP}, scene);
    dome.material = ironM; dome.isPickable = false;
  }
  const cageCap = cyl('lr_cageCap', 0.09, 0.05, cageX, cageTopY+0.32, cageZ, ironM);
  cageCap.isPickable = true;
  const cageTopRing = BABYLON.MeshBuilder.CreateTorus('lr_cageTopRing', {diameter:0.07, thickness:0.016, tessellation:16}, scene);
  cageTopRing.position.set(cageX, cageTopY+0.37, cageZ); cageTopRing.material = ironM; cageTopRing.isPickable = false;

  // perch, seed cup, and a door that is standing open on its hinge
  const perch = cyl('lr_cagePerch', 0.042, 0.44, cageX, 1.52, cageZ, woodM); perch.rotation.z = Math.PI/2;
  cyl('lr_cageCup', 0.075, 0.05, cageX-0.16, 1.16, cageZ-0.12, brassM);
  cyl('lr_cageCup2', 0.065, 0.045, cageX+0.17, 1.16, cageZ-0.10, brassM);
  const doorZ = cageZ+cageR-0.012;
  box('lr_cageDoorTop', 0.20, 0.018, 0.02, cageX, 1.72, doorZ, ironM);
  box('lr_cageDoorBot', 0.20, 0.018, 0.02, cageX, 1.22, doorZ, ironM);
  box('lr_cageDoorL', 0.018, 0.52, 0.02, cageX-0.09, 1.47, doorZ, ironM);
  box('lr_cageDoorR', 0.018, 0.52, 0.02, cageX+0.09, 1.47, doorZ, ironM);
  for(let i=0;i<3;i++) box('lr_cageDoorBar'+i, 0.013, 0.50, 0.016, cageX-0.05+i*0.05, 1.47, doorZ+0.004, ironM);
  const latch = ball('lr_cageLatch', 0.05, cageX+0.10, 1.30, doorZ+0.02, brassM);
  cyl('lr_cageLatchChain', 0.010, 0.16, cageX+0.115, 1.22, doorZ+0.03, brassM);

  // ── the bird itself ────────────────────────────────────────────────────────
  // Two spheres and a cone read as a black chicken. This is built to the raven
  // silhouette: long body, low breast, folded wings, wedge tail, heavy hooked
  // bill, shaggy throat, and legs gripping the perch.
  const ravenM=mat('lr_ravenM');
  ravenM.diffuseColor=new BABYLON.Color3(0.035,0.037,0.048);
  ravenM.specularColor=new BABYLON.Color3(0.26,0.28,0.36); ravenM.specularPower=42;
  const ravenEyeM=mat('lr_ravenEyeM'); ravenEyeM.diffuseColor=new BABYLON.Color3(0.05,0.05,0.05);
  ravenEyeM.emissiveColor=new BABYLON.Color3(0.55,0.53,0.46); ravenEyeM.specularColor=new BABYLON.Color3(0,0,0);
  const rvn=(n,diam,x,y,z,sx,sy,sz,m)=>{const b=BABYLON.MeshBuilder.CreateSphere(n,{diameter:diam,segments:10},scene);
    b.position.set(x,y,z); b.scaling.set(sx,sy,sz); b.material=m; b.isPickable=true; return b;};

  const ravenRoot=new BABYLON.TransformNode('lr_ravenRoot',scene);
  ravenRoot.position.set(cageX,1.541,cageZ);
  const rv=(m)=>{m.parent=ravenRoot;return m;};

  // legs and feet on the perch
  [-0.02,0.02].forEach((lx,i)=>{
    const leg=rv(cyl('lr_ravenLeg'+i,0.009,0.048,lx,0.027,0,ravenM)); leg.isPickable=true;
    rv(box('lr_ravenFoot'+i,0.026,0.006,0.05,lx,0.004,0.006,ravenM));
  });

  // body, breast, folded wings, wedge tail
  const ravenBody=rv(rvn('lr_raven',0.155,0,0.115,-0.012,0.78,0.85,1.35,ravenM));
  ravenBody.rotation.x=-0.12;
  rv(rvn('lr_ravenBreast',0.115,0,0.108,0.046,0.90,0.95,0.85,ravenM));
  [-1,1].forEach(s=>{
    const w=rv(rvn('lr_ravenWing'+(s>0?'R':'L'),0.135,s*0.055,0.125,-0.02,0.20,0.52,1.30,ravenM));
    w.rotation.x=-0.10; w.rotation.z=-s*0.06;
  });
  const ravenTail=rv(box('lr_ravenTail',0.058,0.012,0.115,0,0.132,-0.155,ravenM));
  ravenTail.rotation.x=-0.10; ravenTail.isPickable=true;

  // head: small, forward, heavy hooked bill, shaggy throat
  const ravenHeadNode=new BABYLON.TransformNode('lr_ravenHeadNode',scene);
  ravenHeadNode.parent=ravenRoot; ravenHeadNode.position.set(0,0.215,0.075);
  const rh=(m)=>{m.parent=ravenHeadNode;return m;};
  rh(rvn('lr_ravenHead',0.072,0,0,0.012,0.92,0.95,1.08,ravenM));
  rh(rvn('lr_ravenNape',0.06,0,0.014,-0.012,0.85,0.8,0.9,ravenM));
  const bill=rh(BABYLON.MeshBuilder.CreateCylinder('lr_ravenBeak',{diameterTop:0.004,diameterBottom:0.027,height:0.062,tessellation:8},scene));
  bill.position.set(0,-0.004,0.056); bill.rotation.x=Math.PI/2+0.10; bill.material=ravenM; bill.isPickable=true;
  rh(rvn('lr_ravenHook',0.014,0,-0.016,0.083,1,0.9,1,ravenM));
  [-1,1].forEach(s=>rh(rvn('lr_ravenEye'+(s>0?'R':'L'),0.011,s*0.024,0.009,0.038,1,1,1,ravenEyeM)));
  [-1,1].forEach(s=>{ const h=rh(BABYLON.MeshBuilder.CreateCylinder('lr_ravenHackle'+(s>0?'R':'L'),{diameterTop:0.028,diameterBottom:0.004,height:0.045,tessellation:6},scene));
    h.position.set(s*0.013,-0.032,0.028); h.rotation.x=Math.PI; h.material=ravenM; h.isPickable=false; });

  // Lights
  const moonLight=new BABYLON.PointLight('lr_moonL',new BABYLON.Vector3(0,3,-D/2+1),scene);
  moonLight.diffuse=new BABYLON.Color3(0.25,0.35,0.55); moonLight.intensity=0.8; moonLight.range=15;
  const fireLight=new BABYLON.PointLight('lr_fireL',new BABYLON.Vector3(6.5,0.85,fpZ),scene);
  fireLight.diffuse=new BABYLON.Color3(1.0,0.5,0.15); fireLight.intensity=1.9; fireLight.range=13;
  const cbLight=new BABYLON.PointLight('lr_cbL',new BABYLON.Vector3(-W/2+3.5,1.45,-2),scene);
  cbLight.diffuse=new BABYLON.Color3(0.1,0.2,0.5); cbLight.intensity=0.6; cbLight.range=5;
  const ambient=new BABYLON.HemisphericLight('lr_amb',new BABYLON.Vector3(0,1,0),scene);
  ambient.intensity=0.68; ambient.diffuse=new BABYLON.Color3(0.65,0.57,0.48); ambient.groundColor=new BABYLON.Color3(0.15,0.08,0.06);
  const chanLight=new BABYLON.PointLight('lr_chanL',new BABYLON.Vector3(0,chanY-0.5,0),scene);
  chanLight.diffuse=new BABYLON.Color3(0.6,0.5,0.3); chanLight.intensity=3.0; chanLight.range=15;

  let ft=0;
  function flk(base,amp,sp,off){ return base+amp*(Math.sin(ft*sp+off)*0.5+Math.sin(ft*sp*2.3+off*1.7)*0.3+Math.sin(ft*sp*0.41+off*0.9)*0.2); }
  scene.registerBeforeRender(()=>{
    ft+=engine.getDeltaTime()*0.001;
    fireFlames.forEach((f,i)=>{f.scaling.y=0.88+Math.sin(ft*(4.1+i*0.6)+i*1.8)*0.15;f.scaling.x=0.9+Math.sin(ft*(3.3+i*0.3)+i)*0.10;});
    fireLight.intensity=flk(2.5,0.5,3.7,1.2);
    chanLight.intensity=flk(1.0,0.15,2.1,0);
    if(embers) embers.material.emissiveColor=new BABYLON.Color3(flk(0.6,0.15,3.7,0.5),flk(0.18,0.06,3.7,1.0),0.02);
    ravenHeadNode.rotation.y=Math.sin(ft*0.55)*0.42+Math.sin(ft*1.7)*0.14;
    ravenRoot.position.y=1.541+Math.sin(ft*2.1)*0.003;
    if(crystalBall) crystalBall.material.emissiveColor=new BABYLON.Color3(0.04,flk(0.1,0.04,1.5,2),flk(0.18,0.06,1.5,3));
  });

  interactables.set('lr_crystalBall','crystalball');
  ['lr_raven','lr_ravenBreast','lr_ravenWingL','lr_ravenWingR','lr_ravenTail','lr_ravenLeg0','lr_ravenLeg1',
   'lr_ravenHead','lr_ravenNape','lr_ravenBeak','lr_ravenHook'].forEach(m=>interactables.set(m,'raven'));
  // the cage answers clicks too, so the whole hanging thing is one object
  interactables.set('lr_cageBase','raven'); interactables.set('lr_cageCap','raven');
  interactables.set('lr_table','tea');
  interactables.set('lr_bsBack','bookshelf');
  interactables.set('lr_embers','fireplace'); interactables.set('lr_firebox','fireplace'); interactables.set('lr_mantel','fireplace');

  buildDoor('door_entrance', 0, D/2, Math.PI, 1.34, 2.38);


  // ── nine frames on the top shelf, the same four people, getting older ───────
  const phFrameM = mat('lr_phFrameM'); phFrameM.diffuseColor = new BABYLON.Color3(0.20,0.16,0.10);
  const phImageM = mat('lr_phImageM'); phImageM.diffuseColor = new BABYLON.Color3(0.31,0.28,0.23);
  const phEmptyM = mat('lr_phEmptyM'); phEmptyM.diffuseColor = new BABYLON.Color3(0.09,0.08,0.07);
  // They stand on the fourth shelf now, leaning back against the case, instead of
  // hanging in the air behind the shelf edge.
  for (let i = 0; i < 9; i++) {
    const px = 2.86 + i * 0.285;
    const hold = new BABYLON.TransformNode('lr_photoHold' + i, scene);
    hold.parent = bsRoot;
    hold.position.set(px, 2.10, -5.90);
    hold.rotation.x = -0.12;                                   // tipped back on its foot
    hold.rotation.z = (i % 3 - 1) * 0.022;                     // and never quite straight
    const fr = BABYLON.MeshBuilder.CreateBox('lr_photo' + i, {width:0.20, height:0.26, depth:0.02}, scene);
    fr.parent = hold; fr.material = (i >= 6) ? phEmptyM : phFrameM;
    if (i < 6) {
      const im = BABYLON.MeshBuilder.CreatePlane('lr_photoImg' + i, {width:0.15, height:0.20}, scene);
      im.parent = hold; im.position.z = 0.012; im.material = phImageM;
      interactables.set('lr_photoImg' + i, 'photographs');
    }
    interactables.set('lr_photo' + i, 'photographs');
  }

  // the switch by the door
  makeRoomSwitch('living', 1.05, 1.38, D/2 - 0.06, Math.PI);
}

// ─── KITCHEN ──────────────────────────────────────────────────────────────────
