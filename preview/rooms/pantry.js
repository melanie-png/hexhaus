function buildPantry(){
  const W=10, D=8, H=3.8;
  const wallM = pbr('p_wallM', TEX.mstone_d, TEX.mstone_n, 2, 2, new BABYLON.Color3(0.22,0.25,0.27));
  const floorM = pbr('p_floorM', TEX.stone_d, TEX.stone_n, 3, 2, new BABYLON.Color3(0.18,0.2,0.22));
  const woodM = pbr('p_woodM', TEX.darkwood_d, TEX.darkwood_n, 2, 2, new BABYLON.Color3(0.28,0.2,0.1));

  // One whole slab. The pantry is a dead end: the floor was cut around a
  // stairwell that was never built, which left a hole straight through to the
  // background. The way down is the entrance hall stairs or the outside hatch.
  floorPiece('p_floor',  W, D, 0, 0, floorM, 3/10, 2/8);
  const ceilM=mat('p_ceilM'); ceilM.diffuseColor=new BABYLON.Color3(0.1,0.08,0.06); const ceil=BABYLON.MeshBuilder.CreatePlane('p_ceil',{width:W,height:D},scene); ceil.position.y=H; ceil.rotation.x=Math.PI/2; ceilM.backFaceCulling=false; ceil.material=ceilM;
  function pWall(n,w,h,pos,ry){ const m=BABYLON.MeshBuilder.CreatePlane(n,{width:w,height:h},scene); m.position.copyFrom(pos); m.rotation.y=ry; const wm=wallM.clone(n+'_m'); wm.backFaceCulling=false; m.material=wm; }
  pWall('p_wL',D,H,new BABYLON.Vector3(-W/2,H/2,0),Math.PI/2); pWall('p_wR',D,H,new BABYLON.Vector3(W/2,H/2,0),-Math.PI/2);
  doorwayWall('p_wF',W,H,0,D/2,Math.PI,wallM,[{dx:0,dz:D/2,dw:1.3,dh:2.3}]);
  pWall('p_wB',W,H,new BABYLON.Vector3(0,H/2,-D/2),0);

  // ── house elements ──
  makeWeb('el_pan_web1',-4.65,3.4,-3.55,0,0.85);
  makeDust('el_pan_dust',-4.7,2.3,1.4);
  makeSaltLine('el_pan_salt',4.5,-3.62,0,1.5);
  makeRat('el_pan_rat',[{x:2.2,z:-3.2},{x:5.6,z:-3.3},{x:6.8,z:-2.0},{x:4.9,z:-3.15}],2);

  // Preserved-goods wall: labelled ingredient jars, varied sizes, wax seals, two tipped on their sides.
  const glassM=mat('p_glassM'); glassM.diffuseColor=new BABYLON.Color3(0.62,0.66,0.60); glassM.alpha=0.55; glassM.specularColor=new BABYLON.Color3(0.35,0.4,0.38); glassM.specularPower=48;
  const waxM=mat('p_waxM'); waxM.diffuseColor=new BABYLON.Color3(0.42,0.10,0.09); waxM.specularColor=new BABYLON.Color3(0.06,0.02,0.02);
  const contentCols=[[0.18,0.30,0.10],[0.34,0.20,0.05],[0.08,0.20,0.14],[0.30,0.24,0.04],[0.14,0.22,0.24]];
  const contentMats=contentCols.map((c,i)=>{const m=mat('p_contentM'+i);m.diffuseColor=new BABYLON.Color3(c[0],c[1],c[2]);m.emissiveColor=new BABYLON.Color3(c[0]*0.22,c[1]*0.22,c[2]*0.22);return m;});
  const labelTex=new BABYLON.DynamicTexture('p_labelTex',{width:48,height:64},scene,false),lc=labelTex.getContext();
  lc.fillStyle='#b8a37c';lc.fillRect(0,0,48,64);lc.fillStyle='#4a3d28';for(let k=0;k<4;k++)lc.fillRect(8,14+k*8,30-(k%2)*6,2);lc.strokeStyle='#6b5a3c';lc.lineWidth=2;lc.strokeRect(3,3,42,58);labelTex.update();
  const labelM=mat('p_labelM'); labelM.diffuseTexture=labelTex; labelM.backFaceCulling=false;
  const tipped=(r,c)=>(r===2&&c===4)||(r===0&&c===5);
  for(let row=0;row<3;row++){ for(let col=0;col<6;col++){
    const jx=-W/2+1+col*1.5, shelfY=0.95+row*0.8;
    const h=0.36+((row*5+col*3)%3)*0.07, d=0.13+((row*7+col*2)%3)*0.02;
    const node=new BABYLON.TransformNode('p_jarNode'+row+col,scene);
    const base=tipped(row,col)?{x:jx+0.1,y:shelfY+d/2,z:-D/2+0.34}:{x:jx,y:shelfY,z:-D/2+0.34};
    node.position.set(base.x,base.y,base.z);
    if(tipped(row,col)){ node.rotation.y=0.5+col*0.13; node.rotation.z=Math.PI/2-0.06; }
    const jar=BABYLON.MeshBuilder.CreateCylinder('p_jar'+row+col,{diameterTop:d*0.82,diameterBottom:d,height:h,tessellation:10},scene);
    jar.parent=node; jar.position.y=h/2; jar.material=glassM;
    if(!(row===0&&col===0)&&!(row===1&&col===1)) jar.isPickable=false;
    const fill=BABYLON.MeshBuilder.CreateCylinder('p_jarFill'+row+col,{diameter:d*0.72,height:h*0.62,tessellation:10},scene);
    fill.parent=node; fill.position.y=h*0.42; fill.material=contentMats[(row*3+col)%5]; fill.isPickable=false;
    const lid=BABYLON.MeshBuilder.CreateCylinder('p_lid'+row+col,{diameter:d*0.9,height:0.045,tessellation:10},scene);
    lid.parent=node; lid.position.y=h+0.02; lid.material=woodM; lid.isPickable=false;
    if((row+col)%3===0&&!tipped(row,col)){ const wax=BABYLON.MeshBuilder.CreateCylinder('p_wax'+row+col,{diameter:d*0.98,height:0.02,tessellation:10},scene); wax.parent=node; wax.position.y=h+0.052; wax.material=waxM; wax.isPickable=false; }
    if(!tipped(row,col)&&col<4){ const label=BABYLON.MeshBuilder.CreatePlane('p_label'+row+col,{width:0.075,height:0.10},scene); label.parent=node; label.position.set(0,h*0.38,d/2+0.004); label.material=labelM; label.isPickable=false; }
  }}
  // Chunky shelf boards with lips and wooden corbels.
  for(let row=0;row<3;row++){
    const shelf=BABYLON.MeshBuilder.CreateBox('p_shelf'+row,{width:W-1,height:0.04,depth:0.34},scene); shelf.position.set(0,0.95+row*0.8,-D/2+0.32); shelf.material=woodM;
    const lip=BABYLON.MeshBuilder.CreateBox('p_shelfLip'+row,{width:W-1,height:0.10,depth:0.03},scene); lip.position.set(0,0.99+row*0.8,-D/2+0.475); lip.material=woodM; lip.isPickable=false;
    for(const bx of [-3.6,0,3.6]){ const corbel=BABYLON.MeshBuilder.CreateBox('p_corbel'+row+'_'+Math.round((bx+4)*10),{width:0.14,height:0.22,depth:0.06},scene); corbel.position.set(bx,0.83+row*0.8,-D/2+0.42); corbel.rotation.x=-0.25; corbel.material=woodM; corbel.isPickable=false; }
  }
  // Hanging dried herbs above the shelves.
  const railM=mat('p_railM'); railM.diffuseColor=new BABYLON.Color3(0.24,0.16,0.08);
  for(const seg of [-1,1]){ const rail=BABYLON.MeshBuilder.CreateCylinder('p_hangRail'+seg,{diameter:0.05,height:4.6,tessellation:8},scene); rail.rotation.z=Math.PI/2; rail.position.set(seg*2.55,3.25,-D/2+0.42); rail.material=railM; rail.isPickable=false;
    for(const hx of [seg*1.55,seg*3.55]){ const drop=BABYLON.MeshBuilder.CreateBox('p_hangDrop'+seg+'_'+hx,{width:0.03,height:3.8-3.25,depth:0.03},scene); drop.position.set(hx,3.52,-D/2+0.42); drop.material=railM; drop.isPickable=false; } }
  const herbM=mat('p_herbM'); herbM.diffuseColor=new BABYLON.Color3(0.20,0.24,0.10); herbM.emissiveColor=new BABYLON.Color3(0.02,0.03,0.01);
  for(let i=0;i<7;i++){ const hx=-3.3+i*1.1, sl=0.28+((i*13)%3)*0.09;
    const str=BABYLON.MeshBuilder.CreateCylinder('p_herbStr'+i,{diameter:0.012,height:sl,tessellation:6},scene); str.position.set(hx,3.25-sl/2,-D/2+0.42); str.material=railM; str.isPickable=false;
    for(let l=0;l<3;l++){ const leaf=BABYLON.MeshBuilder.CreateSphere('p_herb'+i+'_'+l,{diameter:0.075,segments:6},scene); leaf.scaling.set(1,1.8,1); leaf.position.set(hx+(l-1)*0.028,3.25-sl-0.05-l*0.045,-D/2+0.42+(l%2)*0.02); leaf.material=herbM; leaf.isPickable=false; }
  }

  // Leaded window
  makeWindow('p_win', -W/2 + 0.02, 2.0, 0, Math.PI/2, 1.5, 2.0, {seed:41, glow:0.42, cols:2, rows:3, tw:280, th:360});

  // Storage chest. Real body panels so the lid can lift and you can see in:
  // iron banding on the body, a hinged lid with its own straps and clasp, and
  // Helga's things folded inside it.
  const CX=W/2-2, CZ=1;
  const chestIron=mat('p_chestIronM'); chestIron.diffuseColor=new BABYLON.Color3(0.13,0.11,0.09); chestIron.specularColor=new BABYLON.Color3(0.15,0.14,0.12);
  const chestPart=(n,w,h,d,x,y,z,m)=>{const b=BABYLON.MeshBuilder.CreateBox(n,{width:w,height:h,depth:d},scene);b.position.set(x,y,z);b.material=m||woodM;return b;};
  chestPart('p_chest',2.5,0.86,0.06,CX,0.43,CZ+0.37);
  chestPart('p_chestBack',2.5,0.86,0.06,CX,0.43,CZ-0.37).isPickable=false;
  chestPart('p_chestFloor',2.5,0.06,0.8,CX,0.03,CZ).isPickable=false;
  chestPart('p_chestLeft',0.06,0.86,0.68,CX-1.22,0.43,CZ).isPickable=false;
  chestPart('p_chestRight',0.06,0.86,0.68,CX+1.22,0.43,CZ).isPickable=false;
  for(const bx of [-0.78,0.78]){
    const band=BABYLON.MeshBuilder.CreateBox('p_chestBand'+Math.round(bx*10),{width:0.09,height:0.88,depth:0.86},scene);
    band.position.set(CX+bx,0.44,CZ); band.material=chestIron; band.isPickable=false;
  }
  const rim=(n,w,d,x,z)=>{const b=chestPart(n,w,0.035,d,x,0.855,z,chestIron);b.isPickable=false;return b;};
  rim('p_chestSeam',2.56,0.05,CX,CZ+0.395);
  rim('p_chestRimB',2.56,0.05,CX,CZ-0.395);
  rim('p_chestRimL',0.05,0.86,CX-1.255,CZ);
  rim('p_chestRimR',0.05,0.86,CX+1.255,CZ);

  // what is folded inside
  const linenM=mat('p_linenM'); linenM.diffuseColor=new BABYLON.Color3(0.62,0.58,0.48);
  const linenB=mat('p_linenBM'); linenB.diffuseColor=new BABYLON.Color3(0.46,0.43,0.36);
  const paperOld=mat('p_paperOldM'); paperOld.diffuseColor=new BABYLON.Color3(0.68,0.62,0.48);
  const leatherOld=mat('p_leatherOldM'); leatherOld.diffuseColor=new BABYLON.Color3(0.26,0.17,0.11);
  const brassOld=mat('p_brassOldM'); brassOld.diffuseColor=new BABYLON.Color3(0.42,0.34,0.16); brassOld.specularColor=new BABYLON.Color3(0.4,0.34,0.18);
  const dollM=mat('p_dollM'); dollM.diffuseColor=new BABYLON.Color3(0.55,0.44,0.30);
  const cGlass=mat('p_chestGlassM'); cGlass.diffuseColor=new BABYLON.Color3(0.30,0.32,0.30); cGlass.alpha=0.45; cGlass.specularColor=new BABYLON.Color3(0.5,0.55,0.5);
  const cFill=emitM('p_chestFillM',0.34,0.06,0.05,0.12); cFill.alpha=0.72;

  const quilt=chestPart('p_chestStuff',1.05,0.09,0.54,CX-0.45,0.105,CZ,linenM); quilt.rotation.y=0.03;
  const quilt2=chestPart('p_chestQuilt2',1.00,0.09,0.50,CX-0.45,0.195,CZ,linenB); quilt2.rotation.y=-0.05; quilt2.isPickable=false;
  const letters=chestPart('p_chestLetters',0.30,0.10,0.22,CX+0.42,0.11,CZ-0.12,paperOld); letters.rotation.y=-0.12; letters.isPickable=false;
  const thread=BABYLON.MeshBuilder.CreateTorus('p_chestThread',{diameter:0.10,thickness:0.008,tessellation:10},scene);
  thread.position.set(CX+0.42,0.163,CZ-0.12); thread.rotation.x=Math.PI/2; thread.scaling.set(3,1.5,1); thread.material=chestIron; thread.isPickable=false;
  const tin=BABYLON.MeshBuilder.CreateCylinder('p_chestTin',{diameter:0.17,height:0.11,tessellation:12},scene);
  tin.position.set(CX+0.72,0.115,CZ+0.14); tin.material=brassOld; tin.isPickable=false;
  const shoe=chestPart('p_chestShoe',0.22,0.075,0.10,CX+0.55,0.10,CZ+0.25,leatherOld); shoe.rotation.y=0.22; shoe.isPickable=false;
  const toe=BABYLON.MeshBuilder.CreateSphere('p_chestShoeToe',{diameter:0.105,segments:8},scene);
  toe.position.set(CX+0.44,0.10,CZ+0.26); toe.scaling.set(1,0.8,0.9); toe.material=leatherOld; toe.isPickable=false;
  const dollBody=BABYLON.MeshBuilder.CreateCylinder('p_chestDoll',{diameterTop:0.05,diameterBottom:0.07,height:0.14,tessellation:8},scene);
  dollBody.position.set(CX+0.10,0.13,CZ+0.23); dollBody.material=dollM; dollBody.isPickable=false;
  const dollHead=BABYLON.MeshBuilder.CreateSphere('p_chestDollHead',{diameter:0.075,segments:8},scene);
  dollHead.position.set(CX+0.10,0.215,CZ+0.23); dollHead.material=dollM; dollHead.isPickable=false;
  for(let i=0;i<3;i++){
    const st=BABYLON.MeshBuilder.CreateCylinder('p_chestStem'+i,{diameter:0.006,height:0.16,tessellation:4},scene);
    st.position.set(CX+0.26+i*0.05,0.14,CZ+0.26); st.rotation.z=0.30-i*0.22; st.material=railM; st.isPickable=false;
    const bl=BABYLON.MeshBuilder.CreateSphere('p_chestBloom'+i,{diameter:0.036,segments:6},scene);
    bl.position.set(CX+0.26+i*0.05+(0.30-i*0.22)*0.07,0.222,CZ+0.26); bl.material=herbM; bl.isPickable=false;
  }
  const sjar=BABYLON.MeshBuilder.CreateCylinder('p_chestJar',{diameter:0.09,height:0.15,tessellation:10},scene);
  sjar.position.set(CX-0.95,0.135,CZ-0.18); sjar.material=cGlass; sjar.isPickable=false;
  const sjl=BABYLON.MeshBuilder.CreateCylinder('p_chestJarFill',{diameter:0.078,height:0.10,tessellation:10},scene);
  sjl.position.set(CX-0.95,0.115,CZ-0.18); sjl.material=cFill; sjl.isPickable=false;

  // the hinged lid
  const lidHinge=new BABYLON.TransformNode('p_chestHinge',scene);
  lidHinge.position.set(CX,0.86,CZ-0.40);
  const lid=BABYLON.MeshBuilder.CreateBox('p_chestLid',{width:2.54,height:0.12,depth:0.86},scene);
  lid.parent=lidHinge; lid.position.set(0,0.06,0.43); lid.material=woodM;
  for(const bx of [-0.78,0.78]){
    const lb=BABYLON.MeshBuilder.CreateBox('p_chestLidBand'+(bx<0?'L':'R'),{width:0.09,height:0.13,depth:0.87},scene);
    lb.parent=lidHinge; lb.position.set(bx,0.06,0.43); lb.material=chestIron; lb.isPickable=false;
  }
  const clasp=BABYLON.MeshBuilder.CreateBox('p_chestClasp',{width:0.14,height:0.20,depth:0.03},scene);
  clasp.parent=lidHinge; clasp.position.set(0,0.0,0.87); clasp.material=chestIron; clasp.isPickable=false;
  for(const bx of [-0.9,0.9]){
    const hg=BABYLON.MeshBuilder.CreateCylinder('p_chestHingeB'+(bx<0?'L':'R'),{diameter:0.06,height:0.18,tessellation:8},scene);
    hg.parent=lidHinge; hg.position.set(bx,0,0); hg.rotation.z=Math.PI/2; hg.material=chestIron; hg.isPickable=false;
  }
  // an unpainted pick face across the opening, so clicking anywhere inside the
  // open chest reads what is in it
  const inside=BABYLON.MeshBuilder.CreateBox('p_chestInside',{width:2.4,height:0.02,depth:0.68},scene);
  inside.position.set(CX,0.80,CZ); inside.visibility=0; inside.material=linenM;
  interactables.set('p_chestLid','p_chestLid');
  interactables.set('p_chest','p_chestLid');
  interactables.set('p_chestInside','helgaChest');
  LIDS['p_chestLid']={hinge:lidHinge,open:false,angle:1.95};

  // A small round table at the chest's left end, carrying the crystal ball and
  // the bottles that used to sit on the lid.
  const TX=1.28, TZ=1.0;
  const seat=BABYLON.MeshBuilder.CreateCylinder('p_tableTop',{diameter:0.62,height:0.06,tessellation:16},scene);
  seat.position.set(TX,0.49,TZ); seat.material=woodM; seat.isPickable=false;
  for(let i=0;i<3;i++){
    const a=i*Math.PI*2/3+0.5;
    const leg=BABYLON.MeshBuilder.CreateCylinder('p_tableLeg'+i,{diameterTop:0.045,diameterBottom:0.055,height:0.47,tessellation:8},scene);
    leg.position.set(TX+Math.cos(a)*0.22,0.235,TZ+Math.sin(a)*0.22); leg.material=woodM; leg.isPickable=false;
  }

  // Burlap sacks slumped against the north-west corner, tied at the neck.
  const burlapTex=new BABYLON.DynamicTexture('p_burlapTex',{width:128,height:128},scene,false),bc=burlapTex.getContext();
  bc.fillStyle='#6e5f42';bc.fillRect(0,0,128,128);bc.fillStyle='rgba(42,35,20,0.35)';for(let k=0;k<420;k++)bc.fillRect((k*37)%128,(k*71)%128,2,1);bc.strokeStyle='rgba(58,49,30,0.4)';bc.lineWidth=1;for(let k=0;k<128;k+=5){bc.beginPath();bc.moveTo(0,k);bc.lineTo(128,k+3);bc.stroke();for(let j=0;j<128;j+=5){bc.beginPath();bc.moveTo(j,k);bc.lineTo(j+3,k+5);bc.stroke();}}burlapTex.update();
  const burlapM=mat('p_burlapM'); burlapM.diffuseTexture=burlapTex;
  function sack(name,x,z,r,hgt,rot){
    const node=new BABYLON.TransformNode(name+'_node',scene); node.position.set(x,0,z); node.rotation.y=rot;
    const sy=hgt/r*0.82;const body=BABYLON.MeshBuilder.CreateSphere(name,{diameter:r*2,segments:10},scene); body.parent=node; body.scaling.set(1,sy,1); body.position.y=r*sy*0.92; body.material=burlapM; body.isPickable=false;
    const neck=BABYLON.MeshBuilder.CreateCylinder(name+'_neck',{diameterTop:r*0.34,diameterBottom:r*0.62,height:r*0.55,tessellation:10},scene); neck.parent=node; neck.position.y=r*sy*0.92+r*0.32; neck.rotation.z=0.22; neck.material=burlapM; neck.isPickable=false;
    const tie=BABYLON.MeshBuilder.CreateTorus(name+'_tie',{diameter:r*0.36,thickness:0.02,tessellation:10},scene); tie.parent=node; tie.position.y=r*sy*0.92+r*0.47; tie.rotation.x=Math.PI/2; tie.rotation.z=0.22; tie.material=railM; tie.isPickable=false;
    return node;
  }
  sack('p_sack',-4.28,-2.62,0.30,0.52,0.3);
  sack('p_sack2',-4.02,-3.05,0.26,0.44,-0.4);
  sack('p_sack3',-4.28,-2.62,0.20,0.34,1.1); scene.getTransformNodeByName('p_sack3_node').position.y=0.42;

  // Woven wicker baskets, two of them with produce showing.
  const weaveTex=new BABYLON.DynamicTexture('p_weaveTex',{width:128,height:128},scene,false),wc=weaveTex.getContext();
  wc.fillStyle='#7a6136';wc.fillRect(0,0,128,128);wc.strokeStyle='rgba(43,32,15,0.55)';wc.lineWidth=2;for(let k=0;k<128;k+=8){wc.beginPath();wc.moveTo(0,k);wc.lineTo(128,k+6);wc.stroke();wc.beginPath();wc.moveTo(k,0);wc.lineTo(k+6,128);wc.stroke();}weaveTex.update();
  const weaveM=mat('p_weaveM'); weaveM.diffuseTexture=weaveTex;
  const rootM=mat('p_rootM'); rootM.diffuseColor=new BABYLON.Color3(0.32,0.24,0.12);
  const podM=mat('p_podM'); podM.diffuseColor=new BABYLON.Color3(0.36,0.30,0.14);
  [[-3,2,true],[-3,-1,false],[3,-2,true]].forEach(([bx,bz,filled],bi)=>{
    const b=BABYLON.MeshBuilder.CreateCylinder('p_basket',{diameterTop:0.44,diameterBottom:0.34,height:0.35,tessellation:12},scene); b.position.set(bx,0.175,bz); b.material=weaveM; b.isPickable=false;
    const rim=BABYLON.MeshBuilder.CreateTorus('p_basketRim'+bi,{diameter:0.44,thickness:0.022,tessellation:12},scene); rim.position.set(bx,0.35,bz); rim.material=weaveM; rim.isPickable=false;
    if(filled)for(let k=0;k<4;k++){ const item=BABYLON.MeshBuilder.CreateSphere('p_basketFill'+bi+'_'+k,{diameter:0.085,segments:6},scene); item.scaling.set(1,0.8,1); item.position.set(bx+(k%2)*0.09-0.05,0.30+((k===1||k===2)?0.02:0),bz+(k>1?0.08:-0.04)); item.material=(bi===0)?rootM:podM; item.isPickable=false; }
  });

  // Produce crates under the west window. Board crates, long side to the wall,
  // with the word painted on the front and the produce heaped above the rim so
  // it reads from across the room instead of looking like two dark boxes.
  const crateM=pbr('p_crateM',TEX.wood_d,TEX.wood_n,2.4,2.4,new BABYLON.Color3(0.52,0.40,0.25));
  function crateBoard(name,x,y,z,w,h,d){ const b=BABYLON.MeshBuilder.CreateBox(name,{width:w,height:h,depth:d},scene); b.position.set(x,y,z); b.material=crateM; b.isPickable=false; return b; }
  function produceCrate(name,x,z,w,h,d){
    crateBoard(name+'_bottom',x,0.03,z,w,0.06,d);
    for(let row=0;row<3;row++){
      const y=0.11+row*(h-0.22)/2;
      for(const side of [-1,1]){
        crateBoard(name+'_slatX'+row+(side>0?'p':'m'),x,y,z+side*(d/2-0.02),w,0.10,0.04);
        crateBoard(name+'_slatZ'+row+(side>0?'p':'m'),x+side*(w/2-0.02),y,z,0.04,0.10,d);
      }
    }
    for(const xx of [-1,1])for(const zz of [-1,1]) crateBoard(name+'_post'+(xx>0?'p':'m')+(zz>0?'p':'m'),x+xx*(w/2-0.03),h/2,z+zz*(d/2-0.03),0.07,h,0.07);
    crateBoard(name+'_rimXp',x,h-0.025,z+d/2-0.035,w+0.02,0.05,0.07);
    crateBoard(name+'_rimXm',x,h-0.025,z-d/2+0.035,w+0.02,0.05,0.07);
    crateBoard(name+'_rimZp',x+w/2-0.035,h-0.025,z,0.07,0.05,d);
    crateBoard(name+'_rimZm',x-w/2+0.035,h-0.025,z,0.07,0.05,d);
  }
  function stencilM(name,text){
    const t=new BABYLON.DynamicTexture(name+'Tex',{width:256,height:96},scene,true), c=t.getContext();
    c.clearRect(0,0,256,96); c.font='bold 52px Georgia'; c.textAlign='center'; c.textBaseline='middle';
    c.fillStyle='rgba(232,220,190,0.9)'; c.fillText(text,128,52); t.update(); t.hasAlpha=true;
    const m=mat(name+'M'); m.diffuseTexture=t; m.useAlphaFromDiffuseTexture=true; m.emissiveTexture=t; m.emissiveColor=new BABYLON.Color3(0.5,0.47,0.4); m.backFaceCulling=false; return m;
  }
  const potatoM=mat('p_potatoM'); potatoM.diffuseColor=new BABYLON.Color3(0.47,0.38,0.23); potatoM.specularColor=new BABYLON.Color3(0.07,0.06,0.04);
  const onionM=mat('p_onionM'); onionM.diffuseColor=new BABYLON.Color3(0.70,0.54,0.27);
  const CRX=-4.58;
  produceCrate('p_produceCrate0',CRX,0.75,0.66,0.44,1.05);
  produceCrate('p_produceCrate1',CRX,2.05,0.66,0.44,0.95);
  const potLabel=BABYLON.MeshBuilder.CreatePlane('p_crateLabel0',{width:0.62,height:0.20},scene);
  potLabel.position.set(CRX+0.335,0.25,0.75); potLabel.rotation.y=-Math.PI/2; potLabel.material=stencilM('p_crateStencil0','POTATOES'); potLabel.isPickable=false;
  const oniLabel=BABYLON.MeshBuilder.CreatePlane('p_crateLabel1',{width:0.55,height:0.20},scene);
  oniLabel.position.set(CRX+0.335,0.25,2.05); oniLabel.rotation.y=-Math.PI/2; oniLabel.material=stencilM('p_crateStencil1','ONIONS'); oniLabel.isPickable=false;
  // heaped potatoes: two rows of three, then four sitting proud of the rim
  for(let k=0;k<6;k++){
    const t=BABYLON.MeshBuilder.CreateSphere('p_potato'+k,{diameter:0.17,segments:8},scene);
    t.scaling.set(1.18,0.92,1.02); t.rotation.y=k*1.3;
    t.position.set(CRX+((k%2)?0.10:-0.10),0.21,0.45+Math.floor(k/2)*0.30);
    t.material=potatoM; t.isPickable=false;
  }
  for(let k=6;k<10;k++){
    const t=BABYLON.MeshBuilder.CreateSphere('p_potato'+k,{diameter:0.165,segments:8},scene);
    t.scaling.set(1.16,0.94,1.0); t.rotation.y=k*2.1;
    t.position.set(CRX+(((k-6)%2)?0.09:-0.09),0.38,0.58+Math.floor((k-6)/2)*0.30);
    t.material=potatoM; t.isPickable=false;
  }
  for(let k=0;k<5;k++){
    const o=BABYLON.MeshBuilder.CreateSphere('p_onion'+k,{diameter:0.16,segments:8},scene);
    o.scaling.set(1,1.18,1); o.rotation.y=k*0.9;
    o.position.set(CRX+((k%2)?0.10:-0.10),0.21,1.78+Math.floor(k/2)*0.30);
    o.material=onionM; o.isPickable=false;
  }
  for(let k=5;k<8;k++){
    const o=BABYLON.MeshBuilder.CreateSphere('p_onion'+k,{diameter:0.155,segments:8},scene);
    o.scaling.set(1,1.15,1); o.rotation.y=k*1.7;
    o.position.set(CRX+(((k-5)%2)?0.08:-0.08),0.37,1.90+Math.floor((k-5)/2)*0.30);
    o.material=onionM; o.isPickable=false;
  }
  // a few loose ones on the floor and the squash beside the crate
  const loose=[[-4.30,0.085,0.38,potatoM],[-4.34,0.085,1.28,potatoM],[-4.30,0.085,2.62,onionM]];
  loose.forEach(([lx,ly,lz,lm],i)=>{ const b=BABYLON.MeshBuilder.CreateSphere('p_looseProduce'+i,{diameter:0.15,segments:8},scene); b.scaling.set(1.15,0.9,1); b.rotation.y=i*1.1; b.position.set(lx,ly,lz); b.material=lm; b.isPickable=false; });
  const squash=BABYLON.MeshBuilder.CreateSphere('p_squash',{diameter:0.26,segments:10},scene); squash.scaling.set(1,0.74,1); squash.position.set(-4.55,0.10,1.40); squash.material=onionM; squash.isPickable=false;

  // Green glow
  const glowM=emitM('p_glowM',0.1,0.5,0.2,0.4); glowM.alpha=0.5;
  const glow=BABYLON.MeshBuilder.CreateSphere('p_glow',{diameter:0.15,segments:8},scene); glow.position.set(1.28,0.60,1.0); glow.material=glowM;

  // Lights
  const ambient=new BABYLON.HemisphericLight('p_amb',new BABYLON.Vector3(0,1,0),scene);
  ambient.intensity=0.3; ambient.diffuse=new BABYLON.Color3(0.25,0.3,0.35); ambient.groundColor=new BABYLON.Color3(0.1,0.08,0.05);
  const winLight=new BABYLON.PointLight('p_wL',new BABYLON.Vector3(-W/2+1,2,0),scene);
  winLight.diffuse=new BABYLON.Color3(0.2,0.3,0.5); winLight.intensity=0.8; winLight.range=10;
  const glowLight=new BABYLON.PointLight('p_gL',new BABYLON.Vector3(1.28,0.66,1.0),scene);
  glowLight.diffuse=new BABYLON.Color3(0.1,0.5,0.2); glowLight.intensity=0.6; glowLight.range=5;

  let ft=0;
  scene.registerBeforeRender(()=>{ ft+=engine.getDeltaTime()*0.001; glowLight.intensity=0.4+Math.sin(ft*1.5)*0.15; if(glow) glow.material.emissiveColor=new BABYLON.Color3(0.05,0.3+Math.sin(ft*1.5)*0.1,0.1); });

  interactables.set('p_jar00','jars'); interactables.set('p_jar11','jars');
  interactables.set('p_glow','crystalball');

  buildDoor('door_kitchen', 0, D/2, Math.PI, 1.14, 2.18);
  makeRoomSwitch('pantry', 1.0, 1.4, D/2-0.06, Math.PI);
  interactables.set('door_kitchen','door_kitchen');

  // The cellar doorway in the back wall was bricked up when she shut the house
  // to callers. The old opening is filled with rubble and mortar, so there is
  // no way through it and nothing to see past it, and the crescent lock she
  // never answers is still on the face of the fill.
  const sealBackM=mat('p_sealBackM'); sealBackM.diffuseColor=new BABYLON.Color3(0.045,0.04,0.035);
  const sealBack=BABYLON.MeshBuilder.CreatePlane('p_sealBack',{width:1.24,height:2.24},scene);
  sealBack.position.set(W/2-0.5,1.08,-D/2+0.006); sealBack.material=sealBackM;
  const sealM=pbr('p_sealM',TEX.rock_d,TEX.rock_n,2.2,4.2,new BABYLON.Color3(0.30,0.28,0.25));
  const seal=BABYLON.MeshBuilder.CreatePlane('p_sealedDoor',{width:1.14,height:2.14},scene);
  seal.position.set(W/2-0.5,1.08,-D/2+0.018); seal.material=sealM;
  // iron keyhole plate — the crescent-moon lock, now with no door behind it
  const kp=BABYLON.MeshBuilder.CreateBox('p_keyplate',{width:0.1,height:0.16,depth:0.012},scene); kp.position.set(W/2-0.5,1.15,-D/2+0.032); const kpm=mat('p_kpM'); kpm.diffuseColor=new BABYLON.Color3(0.32,0.26,0.12); kpm.specularColor=new BABYLON.Color3(0.5,0.45,0.25); kpm.specularPower=48; kp.material=kpm;
  const kh=BABYLON.MeshBuilder.CreateCylinder('p_keyhole',{diameter:0.045,height:0.012,tessellation:10},scene); kh.position.set(W/2-0.5,1.15,-D/2+0.040); kh.rotation.x=Math.PI/2; const khm=mat('p_khM'); khm.diffuseColor=new BABYLON.Color3(0.01,0.01,0.01); khm.emissiveColor=new BABYLON.Color3(0.02,0.015,0.0); kh.material=khm;

  // ── the jars that are not food ──────────────────────────────────────────────
  const mjGlassM = mat('p_mjGlassM'); mjGlassM.diffuseColor = new BABYLON.Color3(0.34,0.35,0.32); mjGlassM.alpha = 0.85;
  const mjLabelM = mat('p_mjLabelM'); mjLabelM.diffuseColor = new BABYLON.Color3(0.55,0.49,0.37);
  for (let i = 0; i < 5; i++) {
    const jx = -2.40 + i * 1.20;
    const jr = BABYLON.MeshBuilder.CreateCylinder('p_memJar' + i, {diameter:0.17, height:0.24, tessellation:14}, scene);
    jr.position.set(jx, 1.09, -3.68); jr.material = mjGlassM;
    const lb = BABYLON.MeshBuilder.CreatePlane('p_memLabel' + i, {width:0.11, height:0.09}, scene);
    lb.position.set(jx, 1.07, -3.575); lb.material = mjLabelM;
    interactables.set('p_memJar' + i, 'memorial_jars');
    interactables.set('p_memLabel' + i, 'memorial_jars');
  }
  // ── the pickling shelves ────────────────────────────────────────────────────
  // Two shelf units of preserved things: specimens in brine along the right
  // wall, pickled food along the left, potions on the chest and in a crate by
  // the door. Each jar is glass, liquid, contents and a lid; the contents are
  // merged, so a jar costs four meshes rather than a dozen.
  const glassA=mat('p_jGlassA'); glassA.diffuseColor=new BABYLON.Color3(0.30,0.34,0.31); glassA.alpha=0.42; glassA.specularColor=new BABYLON.Color3(0.55,0.6,0.55); glassA.specularPower=72;
  const glassB=mat('p_jGlassB'); glassB.diffuseColor=new BABYLON.Color3(0.34,0.30,0.25); glassB.alpha=0.38; glassB.specularColor=new BABYLON.Color3(0.5,0.48,0.42); glassB.specularPower=72;
  const corkM=mat('p_corkM'); corkM.diffuseColor=new BABYLON.Color3(0.38,0.28,0.16);
  const tinM=mat('p_tinM'); tinM.diffuseColor=new BABYLON.Color3(0.15,0.14,0.13); tinM.specularColor=new BABYLON.Color3(0.28,0.27,0.25); tinM.specularPower=36;
  const liqM={};
  [['brine',0.30,0.34,0.20,0.10],['bile',0.36,0.40,0.08,0.16],['blood',0.34,0.06,0.05,0.14],['amber',0.42,0.25,0.05,0.20],['violet',0.22,0.08,0.34,0.24],['green',0.06,0.38,0.16,0.26],['milk',0.30,0.30,0.26,0.05]].forEach(([n,r,g,b,e])=>{const m=emitM('p_liq_'+n,r,g,b,e); m.alpha=0.7; liqM[n]=m;});
  const fleshM=mat('p_fleshM'); fleshM.diffuseColor=new BABYLON.Color3(0.50,0.28,0.26);
  const chitinM=mat('p_chitinM'); chitinM.diffuseColor=new BABYLON.Color3(0.13,0.10,0.08); chitinM.specularColor=new BABYLON.Color3(0.30,0.26,0.20); chitinM.specularPower=44;
  const boneM=mat('p_boneM'); boneM.diffuseColor=new BABYLON.Color3(0.64,0.60,0.48);
  const snakeM=mat('p_snakeM'); snakeM.diffuseColor=new BABYLON.Color3(0.19,0.23,0.13); snakeM.specularColor=new BABYLON.Color3(0.30,0.30,0.24); snakeM.specularPower=34;
  const eyeM=mat('p_eyeM'); eyeM.diffuseColor=new BABYLON.Color3(0.76,0.74,0.66);
  const irisM=mat('p_irisM'); irisM.diffuseColor=new BABYLON.Color3(0.26,0.33,0.26);
  const gherkinM=mat('p_gherkinM'); gherkinM.diffuseColor=new BABYLON.Color3(0.20,0.29,0.10);
  const beetM=mat('p_beetM'); beetM.diffuseColor=new BABYLON.Color3(0.32,0.05,0.13);
  const eggM=mat('p_eggM'); eggM.diffuseColor=new BABYLON.Color3(0.72,0.66,0.50);
  const cabbageM=mat('p_cabbageM'); cabbageM.diffuseColor=new BABYLON.Color3(0.40,0.43,0.22);
  const mushM=mat('p_mushM'); mushM.diffuseColor=new BABYLON.Color3(0.44,0.40,0.32);

  function mergeInto(name, parts, material){
    if(!parts.length) return null;
    const m=BABYLON.Mesh.MergeMeshes(parts,true,true,undefined,false,false);
    if(!m) return null;
    m.name=name; m.material=material; m.isPickable=false;
    return m;
  }
  // three aged paper labels, shared between the jars
  const labelMats=[0,1,2].map(seed=>{
    const t=new BABYLON.DynamicTexture('p_jLabelTex'+seed,{width:64,height:48},scene,false), c=t.getContext();
    c.fillStyle='#b5a382'; c.fillRect(0,0,64,48);
    c.fillStyle='rgba(88,70,42,0.35)'; for(let k=0;k<26;k++) c.fillRect((k*19+seed*13)%64,(k*31+seed*7)%48,4,2);
    c.strokeStyle='#6b5738'; c.lineWidth=1; c.strokeRect(2,2,60,44);
    c.fillStyle='#3a2f1e';
    for(let r=0;r<3;r++){ let xx=8; const yy=13+r*10; while(xx<50){ const w=2+((xx*7+r*11+seed*5)%4); c.fillRect(xx,yy,w,2); xx+=w+4; } }
    t.update();
    const m=mat('p_jLabelM'+seed); m.diffuseTexture=t; m.backFaceCulling=false; return m;
  });
  let jid=0;

  // What is in the brine. Parts are built in world space so they can be merged.
  function contentsParts(name, kind, x, y, z, h, d){
    const p=[], base=y+h*0.18;
    if(kind==='insect'){
      const seg=[0.32,0.27,0.21];
      for(let i=0;i<3;i++){ const s=BABYLON.MeshBuilder.CreateSphere(name+'_b'+i,{diameter:d*seg[i],segments:6},scene); s.position.set(x,base+i*d*0.30,z); s.scaling.set(1,0.85,1.25); p.push(s); }
      for(let l=0;l<6;l++){ const side=(l%2)?1:-1, row=Math.floor(l/2);
        const leg=BABYLON.MeshBuilder.CreateCylinder(name+'_l'+l,{diameter:0.007,height:d*0.62,tessellation:4},scene);
        leg.position.set(x+side*d*0.24,base+row*d*0.24,z+d*0.10); leg.rotation.z=side*1.15; leg.rotation.x=0.5; p.push(leg); }
      for(let a=0;a<2;a++){ const ant=BABYLON.MeshBuilder.CreateCylinder(name+'_a'+a,{diameter:0.006,height:d*0.50,tessellation:4},scene);
        ant.position.set(x+(a?1:-1)*d*0.10,base+d*0.72,z+d*0.16); ant.rotation.x=-0.9; ant.rotation.z=(a?1:-1)*0.5; p.push(ant); }
    } else if(kind==='snake'){
      for(let i=0;i<3;i++){ const coil=BABYLON.MeshBuilder.CreateTorus(name+'_c'+i,{diameter:d*(0.74-i*0.12),thickness:d*0.15,tessellation:10},scene);
        coil.position.set(x,base+i*d*0.30,z); coil.rotation.x=Math.PI/2; p.push(coil); }
      const head=BABYLON.MeshBuilder.CreateSphere(name+'_hd',{diameter:d*0.26,segments:6},scene);
      head.position.set(x+d*0.16,base+d*0.92,z+d*0.06); head.scaling.set(1.3,0.8,1); p.push(head);
    } else if(kind==='heart'){
      const s=BABYLON.MeshBuilder.CreateSphere(name+'_ht',{diameter:d*0.52,segments:8},scene);
      s.position.set(x,base+d*0.34,z); s.scaling.set(1,1.15,0.85); p.push(s);
      for(let i=0;i<2;i++){ const t=BABYLON.MeshBuilder.CreateCylinder(name+'_v'+i,{diameter:d*0.11,height:d*0.34,tessellation:6},scene);
        t.position.set(x+(i?1:-1)*d*0.10,base+d*0.62,z); t.rotation.z=(i?1:-1)*0.5; p.push(t); }
    } else if(kind==='bones'){
      for(let i=0;i<3;i++){ const bx=x+(i-1)*d*0.16, by=base+d*0.16+i*0.02, bz=z+((i%2)?d*0.10:-d*0.08);
        const b=BABYLON.MeshBuilder.CreateCylinder(name+'_bn'+i,{diameter:d*0.09,height:d*0.50,tessellation:6},scene);
        b.position.set(bx,by,bz); b.rotation.z=1.2+i*0.2; b.rotation.y=i*0.6; p.push(b);
        for(const e of [-1,1]){ const k=BABYLON.MeshBuilder.CreateSphere(name+'_k'+i+(e>0?'p':'m'),{diameter:d*0.13,segments:6},scene);
          k.position.set(bx+e*d*0.24,by+(e>0?d*0.06:-d*0.06),bz); p.push(k); } }
    } else if(kind==='gherkins'){
      for(let i=0;i<4;i++){ const g=BABYLON.MeshBuilder.CreateSphere(name+'_gh'+i,{diameter:d*0.26,segments:6},scene);
        g.position.set(x+((i%2)?d*0.16:-d*0.16),base+d*0.12+Math.floor(i/2)*d*0.26,z+((i<2)?-d*0.12:d*0.12));
        g.scaling.set(0.8,2.2,0.8); g.rotation.z=0.4*(i-1.5); p.push(g); }
    } else if(kind==='eggs'){
      for(let i=0;i<4;i++){ const e=BABYLON.MeshBuilder.CreateSphere(name+'_eg'+i,{diameter:d*0.26,segments:8},scene);
        e.position.set(x+((i%2)?d*0.15:-d*0.15),base+d*0.14+Math.floor(i/2)*d*0.24,z+((i<2)?-d*0.13:d*0.13));
        e.scaling.set(1,1.25,1); p.push(e); }
    } else if(kind==='cabbage'){
      const c=BABYLON.MeshBuilder.CreateSphere(name+'_cb',{diameter:d*0.74,segments:10},scene);
      c.position.set(x,base+d*0.30,z); c.scaling.set(1,0.92,1); p.push(c);
    } else if(kind==='beets'){
      for(let i=0;i<3;i++){ const b=BABYLON.MeshBuilder.CreateCylinder(name+'_bt'+i,{diameter:d*0.30,height:d*0.10,tessellation:10},scene);
        b.position.set(x+((i%2)?d*0.10:-d*0.10),base+d*0.10+i*d*0.14,z+((i===2)?d*0.10:-d*0.05)); b.rotation.z=0.3*(i-1); p.push(b); }
    } else if(kind==='mushrooms'){
      for(let i=0;i<3;i++){ const mx=x+(i-1)*d*0.20, mz=z+((i===1)?d*0.12:-d*0.06);
        const st=BABYLON.MeshBuilder.CreateCylinder(name+'_ms'+i,{diameter:d*0.07,height:d*0.34,tessellation:6},scene);
        st.position.set(mx,base+d*0.17,mz); p.push(st);
        const cap=BABYLON.MeshBuilder.CreateSphere(name+'_mc'+i,{diameter:d*0.26,segments:8},scene);
        cap.position.set(mx,base+d*0.36,mz); cap.scaling.set(1,0.6,1); p.push(cap); }
    } else if(kind==='eyeball'){
      const e=BABYLON.MeshBuilder.CreateSphere(name+'_ey',{diameter:d*0.50,segments:10},scene);
      e.position.set(x,base+d*0.28,z); e.material=eyeM; e.isPickable=false;
      const ir=BABYLON.MeshBuilder.CreateCylinder(name+'_ir',{diameter:d*0.22,height:0.006,tessellation:10},scene);
      ir.position.set(x,base+d*0.28,z+d*0.245); ir.rotation.x=Math.PI/2; ir.material=irisM; ir.isPickable=false;
      const pu=BABYLON.MeshBuilder.CreateCylinder(name+'_pu',{diameter:d*0.10,height:0.006,tessellation:8},scene);
      pu.position.set(x,base+d*0.28,z+d*0.250); pu.rotation.x=Math.PI/2; pu.material=chitinM; pu.isPickable=false;
    }
    return p;
  }

  function labelOn(meshName, x, y, z, w, hgt, face){
    const lb=BABYLON.MeshBuilder.CreatePlane(meshName,{width:w,height:hgt},scene);
    if(face==='x-'){ lb.position.set(x-w*0.5-0.004,y,z); lb.rotation.y=Math.PI/2; }
    else if(face==='x+'){ lb.position.set(x+w*0.5+0.004,y,z); lb.rotation.y=-Math.PI/2; }
    else { lb.position.set(x,y,z+hgt*0.5+0.004); lb.rotation.y=Math.PI; }
    lb.material=labelMats[jid%3]; lb.isPickable=false;
    return lb;
  }

  function specimenJar(name,x,y,z,o){
    o=o||{};
    const h=o.h||0.30, d=o.d||0.17, glass=o.glass||glassA;
    const gp=[];
    const body=BABYLON.MeshBuilder.CreateCylinder(name+'_body',{diameterTop:d*0.96,diameterBottom:d,height:h,tessellation:12},scene);
    body.position.set(x,y+h/2,z); gp.push(body);
    const rim=BABYLON.MeshBuilder.CreateTorus(name+'_rim',{diameter:d*0.96,thickness:0.013,tessellation:12},scene);
    rim.position.set(x,y+h,z); gp.push(rim);
    const glassMesh=mergeInto(name,gp,glass);
    const lq=BABYLON.MeshBuilder.CreateCylinder(name+'_liq',{diameter:d*0.90,height:h*0.84,tessellation:12},scene);
    lq.position.set(x,y+h*0.45,z); lq.material=o.liq||liqM.brine; lq.isPickable=false;
    mergeInto(name+'_in',contentsParts(name,o.kind,x,y,z,h,d),o.cmat||chitinM);
    const lid=BABYLON.MeshBuilder.CreateCylinder(name+'_lid',{diameter:d*0.99,height:0.035,tessellation:12},scene);
    lid.position.set(x,y+h+0.02,z); lid.material=o.lid||tinM; lid.isPickable=false;
    if(o.label!==false) labelOn(name+'_label',x,y+h*0.42,z,Math.min(0.10,d*0.6),Math.min(0.075,d*0.45),o.face||'z+');
    if(glassMesh&&o.key){ glassMesh.isPickable=true; interactables.set(glassMesh.name,o.key); }
    jid++;
    return glassMesh;
  }

  function potionBottle(name,x,y,z,o){
    o=o||{};
    const h=o.h||0.26, d=o.d||0.095, glass=o.glass||glassA;
    const gp=[];
    const body=BABYLON.MeshBuilder.CreateCylinder(name+'_body',{diameterTop:d*0.90,diameterBottom:d,height:h*0.58,tessellation:12},scene);
    body.position.set(x,y+h*0.29,z); gp.push(body);
    const sh=BABYLON.MeshBuilder.CreateCylinder(name+'_sh',{diameterTop:d*0.30,diameterBottom:d*0.90,height:h*0.20,tessellation:12},scene);
    sh.position.set(x,y+h*0.68,z); gp.push(sh);
    const nk=BABYLON.MeshBuilder.CreateCylinder(name+'_nk',{diameterTop:d*0.26,diameterBottom:d*0.28,height:h*0.22,tessellation:12},scene);
    nk.position.set(x,y+h*0.89,z); gp.push(nk);
    const glassMesh=mergeInto(name,gp,glass);
    const lq=BABYLON.MeshBuilder.CreateCylinder(name+'_liq',{diameter:d*0.82,height:h*0.46,tessellation:12},scene);
    lq.position.set(x,y+h*0.25,z); lq.material=o.liq||liqM.green; lq.isPickable=false;
    const ck=BABYLON.MeshBuilder.CreateCylinder(name+'_cork',{diameter:d*0.30,height:0.03,tessellation:10},scene);
    ck.position.set(x,y+h*1.0+0.012,z); ck.material=corkM; ck.isPickable=false;
    if(o.wax){ const wx=BABYLON.MeshBuilder.CreateCylinder(name+'_wax',{diameter:d*0.34,height:0.012,tessellation:10},scene);
      wx.position.set(x,y+h*1.0+0.028,z); wx.material=waxM; wx.isPickable=false; }
    if(o.label!==false) labelOn(name+'_label',x,y+h*0.28,z,0.055,0.045,o.face||'x-');
    if(glassMesh&&o.key){ glassMesh.isPickable=true; interactables.set(glassMesh.name,o.key); }
    jid++;
    return glassMesh;
  }

  // Right wall: three boards, nine vessels a board, running back from the chest.
  const RY=[1.05,1.85,2.62];
  for(let s=0;s<3;s++){
    const sy=RY[s];
    const board=BABYLON.MeshBuilder.CreateBox('p_rshelf'+s,{width:0.34,height:0.04,depth:3.5},scene);
    board.position.set(4.82,sy-0.02,-1.85); board.material=woodM;
    const lip=BABYLON.MeshBuilder.CreateBox('p_rshelfLip'+s,{width:0.03,height:0.10,depth:3.5},scene);
    lip.position.set(4.66,sy+0.02,-1.85); lip.material=woodM; lip.isPickable=false;
    for(const cz of [-3.45,-1.85,-0.25]){
      const cb=BABYLON.MeshBuilder.CreateBox('p_rcorbel'+s+'_'+Math.round((cz+4)*10),{width:0.16,height:0.22,depth:0.06},scene);
      cb.position.set(4.90,sy-0.15,cz); cb.rotation.z=0.25; cb.material=woodM; cb.isPickable=false;
    }
  }
  const k0=['insect','snake','eyeball','heart','bones','insect','snake','bones','insect'];
  const l0=['brine','bile','brine','blood','amber','violet','brine','green','brine'];
  const cmOf=k=>k==='snake'?snakeM:(k==='heart'?fleshM:(k==='bones'?boneM:chitinM));
  for(let i=0;i<9;i++){
    specimenJar('p_specJar'+i,4.82,RY[0],-3.50+i*0.40,{h:0.34,d:0.20,kind:k0[i],cmat:cmOf(k0[i]),liq:liqM[l0[i]],face:'x-',glass:glassB,lid:(i%2?tinM:woodM),key:(i===2?'specimens':null)});
  }
  const k1=['gherkins','insect','eggs','cabbage','bones','gherkins','beets','insect','eggs'];
  const l1=['brine','violet','brine','bile','amber','bile','blood','green','brine'];
  const cm1=k=>k==='gherkins'?gherkinM:(k==='eggs'?eggM:(k==='cabbage'?cabbageM:(k==='beets'?beetM:(k==='bones'?boneM:chitinM))));
  for(let i=0;i<9;i++){
    specimenJar('p_pickJar'+i,4.82,RY[1],-3.50+i*0.40,{h:0.30,d:0.18,kind:k1[i],cmat:cm1(k1[i]),liq:liqM[l1[i]],face:'x-',glass:glassA,lid:tinM});
  }
  const p2=[liqM.green,liqM.amber,liqM.violet,liqM.bile,liqM.blood,liqM.green,liqM.milk,liqM.amber,liqM.violet];
  for(let i=0;i<9;i++){
    potionBottle('p_pot'+i,4.82,RY[2],-3.45+i*0.38,{h:0.24,d:0.090,liq:p2[i],face:'x-',wax:(i%3===0),key:(i===0?'potions':null)});
  }

  // Left wall, back half: the pickled food, out of the window's light.
  const LY=[1.20,2.00];
  for(let s=0;s<2;s++){
    const sy=LY[s];
    const board=BABYLON.MeshBuilder.CreateBox('p_lshelf'+s,{width:0.34,height:0.04,depth:2.8},scene);
    board.position.set(-4.82,sy-0.02,-2.30); board.material=woodM;
    const lip=BABYLON.MeshBuilder.CreateBox('p_lshelfLip'+s,{width:0.03,height:0.10,depth:2.8},scene);
    lip.position.set(-4.66,sy+0.02,-2.30); lip.material=woodM; lip.isPickable=false;
    for(const cz of [-3.50,-2.30,-1.10]){
      const cb=BABYLON.MeshBuilder.CreateBox('p_lcorbel'+s+'_'+Math.round((cz+4)*10),{width:0.16,height:0.22,depth:0.06},scene);
      cb.position.set(-4.90,sy-0.15,cz); cb.rotation.z=-0.25; cb.material=woodM; cb.isPickable=false;
    }
  }
  const kL=['gherkins','eggs','cabbage','beets','mushrooms','gherkins'];
  const lL=['brine','brine','bile','blood','brine','amber'];
  const cmL=k=>k==='gherkins'?gherkinM:(k==='eggs'?eggM:(k==='cabbage'?cabbageM:(k==='beets'?beetM:mushM)));
  for(let s=0;s<2;s++){
    for(let i=0;i<6;i++){
      specimenJar('p_foodJar'+s+i,-4.82,LY[s],-3.55+i*0.42,{h:0.30,d:0.19,kind:kL[i],cmat:cmL(kL[i]),liq:liqM[lL[i]],face:'x+',glass:glassA,lid:(i%2?woodM:tinM)});
    }
  }

  // Two stoneware crocks on the floor under the specimens, cloth tied over them.
  for(let i=0;i<2;i++){
    const cz=i?-2.55:-3.25;
    const crock=BABYLON.MeshBuilder.CreateCylinder('p_crock'+i,{diameterTop:0.40,diameterBottom:0.34,height:0.52,tessellation:14},scene);
    crock.position.set(4.42,0.26,cz); const crm=mat('p_crockM'+i); crm.diffuseColor=new BABYLON.Color3(0.26,0.22,0.17); crock.material=crm; crock.isPickable=false;
    const cloth=BABYLON.MeshBuilder.CreateCylinder('p_crockCloth'+i,{diameterTop:0.40,diameterBottom:0.46,height:0.10,tessellation:14},scene);
    cloth.position.set(4.42,0.55,cz); cloth.material=burlapM; cloth.isPickable=false;
    const tie=BABYLON.MeshBuilder.CreateTorus('p_crockTie'+i,{diameter:0.42,thickness:0.018,tessellation:14},scene);
    tie.position.set(4.42,0.50,cz); tie.rotation.x=Math.PI/2; tie.material=railM; tie.isPickable=false;
  }

  // Potions left out on the chest, and a crate of them on the floor by the door.
  const pC=[liqM.amber,liqM.green,liqM.violet,liqM.bile];
  const potSpot=[[0.135,0.135],[-0.135,0.135],[-0.135,-0.135],[0.135,-0.135]];
  for(let i=0;i<4;i++){
    potionBottle('p_potChest'+i,TX+potSpot[i][0],0.52,TZ+potSpot[i][1],{h:0.22,d:0.085,liq:pC[i],face:'z+',wax:(i===1)});
  }
  const caseM=pbr('p_caseM',TEX.darkwood_d,TEX.darkwood_n,2,2,new BABYLON.Color3(0.34,0.24,0.12));
  const caseBase=BABYLON.MeshBuilder.CreateBox('p_potCase',{width:0.56,height:0.04,depth:0.40},scene);
  caseBase.position.set(3.55,0.06,2.45); caseBase.material=caseM; caseBase.isPickable=false;
  for(const sz of [-1,1]){
    const slat=BABYLON.MeshBuilder.CreateBox('p_potCaseSlat'+(sz>0?'p':'m'),{width:0.56,height:0.16,depth:0.03},scene);
    slat.position.set(3.55,0.12,2.45+sz*0.185); slat.material=caseM; slat.isPickable=false;
  }
  for(const sx of [-1,1]){
    const end=BABYLON.MeshBuilder.CreateBox('p_potCaseEnd'+(sx>0?'p':'m'),{width:0.03,height:0.16,depth:0.40},scene);
    end.position.set(3.55+sx*0.265,0.12,2.45); end.material=caseM; end.isPickable=false;
  }
  const pK=[liqM.green,liqM.blood,liqM.amber,liqM.violet,liqM.bile,liqM.milk];
  for(let i=0;i<6;i++){
    potionBottle('p_potCaseB'+i,3.55+(i%3)*0.17,0.06,2.38+Math.floor(i/3)*0.17,{h:0.20,d:0.075,liq:pK[i],face:'z+',label:false});
  }
  // Rabbit feet: dried, fur on, brass ferrule and a ring, standing between the
  // jars on the shelves and one left on the chest.
  const furM=mat('p_furM'); furM.diffuseColor=new BABYLON.Color3(0.58,0.50,0.37); furM.specularColor=new BABYLON.Color3(0.08,0.07,0.05);
  const furPaleM=mat('p_furPaleM'); furPaleM.diffuseColor=new BABYLON.Color3(0.66,0.60,0.48); furPaleM.specularColor=new BABYLON.Color3(0.08,0.07,0.05);
  const brassM=mat('p_brassM'); brassM.diffuseColor=new BABYLON.Color3(0.46,0.36,0.14); brassM.specularColor=new BABYLON.Color3(0.6,0.52,0.25); brassM.specularPower=64;
  function rabbitFoot(name,x,y,z,rotY,lean,pale){
    const s=1.45;
    const node=new BABYLON.TransformNode(name+'_n',scene); node.position.set(x,y,z); node.rotation.y=rotY; node.rotation.z=lean||0;
    const parts=[];
    const shank=BABYLON.MeshBuilder.CreateCylinder(name+'_sh',{diameterTop:0.030*s,diameterBottom:0.052*s,height:0.115*s,tessellation:8},scene);
    shank.position.set(0,0.074*s,0); parts.push(shank);
    const pad=BABYLON.MeshBuilder.CreateSphere(name+'_pad',{diameter:0.056*s,segments:6},scene);
    pad.position.set(0,0.134*s,0); pad.scaling.set(1,0.72,1.15); parts.push(pad);
    for(let t=0;t<3;t++){ const toe=BABYLON.MeshBuilder.CreateSphere(name+'_t'+t,{diameter:0.025*s,segments:6},scene);
      toe.position.set((t-1)*0.015*s,0.150*s,0.008*s); parts.push(toe); }
    parts.forEach(pt=>{ pt.parent=node; pt.material=pale?furPaleM:furM; pt.isPickable=false; });
    const merged=BABYLON.Mesh.MergeMeshes(parts,true,true,undefined,false,false);
    if(merged){ merged.name=name; merged.material=pale?furPaleM:furM; merged.isPickable=false; }
    const ferrule=BABYLON.MeshBuilder.CreateCylinder(name+'_fer',{diameterTop:0.031*s,diameterBottom:0.037*s,height:0.030*s,tessellation:8},scene);
    ferrule.parent=node; ferrule.position.set(0,0.015*s,0); ferrule.material=brassM; ferrule.isPickable=false;
    const ring=BABYLON.MeshBuilder.CreateTorus(name+'_ring',{diameter:0.024*s,thickness:0.005*s,tessellation:8},scene);
    ring.parent=node; ring.position.set(0,-0.006*s,0); ring.rotation.x=Math.PI/2; ring.material=brassM; ring.isPickable=false;
    return node;
  }
  rabbitFoot('p_foot0',4.82,RY[0],-3.30,0.5,0.10,false);
  rabbitFoot('p_foot1',4.82,RY[0],-1.70,2.1,-0.08,true);
  rabbitFoot('p_foot2',4.82,RY[1],-2.50,1.2,0.06,false);
  rabbitFoot('p_foot3',4.82,RY[1],-0.90,3.0,-0.12,true);
  rabbitFoot('p_foot4',4.82,RY[2],-2.10,0.8,0.09,false);
  rabbitFoot('p_foot5',-4.82,LY[0],-3.34,4.1,-0.07,true);
  rabbitFoot('p_foot6',-4.82,LY[0],-2.08,1.6,0.11,false);
  rabbitFoot('p_foot7',-3.20,1.75,-3.66,2.6,0.05,false);
  rabbitFoot('p_foot8',1.02,0.0,1.34,1.1,0.0,true);


  // ── specimens that were never put in a jar ────────────────────────────────
  makeSkeleton('p_skelBird', 'bird', -2.40, 3.00, 1.60, {s:1.10, rotY:0.5});
  specimenWire('p_skelBirdWire', -2.40, 1.60, 3.8, 3.17);
  makeSkeleton('p_skelRabbit', 'quad', -3.50, 0.02, -3.20, {s:0.90, rotY:0.4});
  const pPlateM = mat('p_skelPlateM'); pPlateM.diffuseColor = new BABYLON.Color3(0.46,0.43,0.37);
  const pPlate = BABYLON.MeshBuilder.CreateCylinder('p_skelPlate', {diameter:0.22, height:0.010, tessellation:16}, scene);
  pPlate.position.set(4.42, 0.605, -2.55); pPlate.material = pPlateM; pPlate.isPickable = false;
  makeSkeleton('p_skelFish', 'fish', 4.42, 0.618, -2.55, {s:0.70, rotY:1.57});
}

// ─── BASEMENT ──────────────────────────────────────────────────────────────────
