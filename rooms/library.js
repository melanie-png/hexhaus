function buildLibrary(){
  const W=16, D=14, H=5.0;
  const wallM = pbr('lib_wallM', TEX.plaster_d, TEX.plaster_n, 3, 2, new BABYLON.Color3(0.26,0.22,0.28));
  const floorM = pbr('lib_floorM', TEX.wood_d, TEX.wood_n, 4, 4, new BABYLON.Color3(0.3,0.22,0.14));
  const ceilM = pbr('lib_ceilM', TEX.beam_d, TEX.beam_n, 4, 3, new BABYLON.Color3(0.14,0.09,0.05));
  const woodM = pbr('lib_woodM', TEX.darkwood_d, TEX.darkwood_n, 3, 2, new BABYLON.Color3(0.28,0.2,0.1));
  const walnutM = pbr('lib_walnutM', TEX.darkwood_d, TEX.darkwood_n, 2, 2, new BABYLON.Color3(0.22,0.14,0.08));
  const oakM = pbr('lib_oakM', TEX.wood_d, TEX.wood_n, 2, 2, new BABYLON.Color3(0.35,0.24,0.14));

  const floor=BABYLON.MeshBuilder.CreateGround('lib_floor',{width:W,height:D,subdivisions:4},scene); floor.material=floorM; floor.receiveShadows=true;
  const ceil=BABYLON.MeshBuilder.CreatePlane('lib_ceil',{width:W,height:D},scene); ceil.position.y=H; ceil.rotation.x=Math.PI/2; ceilM.backFaceCulling=false; ceil.material=ceilM;
  function libWall(n,w,h,pos,ry){ const m=BABYLON.MeshBuilder.CreatePlane(n,{width:w,height:h},scene); m.position.copyFrom(pos); m.rotation.y=ry; const wm=wallM.clone(n+'_m'); wm.backFaceCulling=false; m.material=wm; }
  libWall('lib_wB',W,H,new BABYLON.Vector3(0,H/2,-D/2),0); libWall('lib_wL',D,H,new BABYLON.Vector3(-W/2,H/2,0),Math.PI/2); libWall('lib_wR',D,H,new BABYLON.Vector3(W/2,H/2,0),-Math.PI/2);
  doorwayWall('lib_wF',W,H,0,D/2,Math.PI,wallM,[{dx:0,dz:D/2,dw:2.0,dh:2.9}]);
  // The library is on the same floor as the landing, so the way back is a door,
  // not a flight of steps. The steps were the only route out, which is why the
  // landing became unreachable from here once you noticed they were wrong.
  buildDoor('door_landing', 0, D/2, Math.PI, 1.92, 2.85);
  makeWindow('win_libR1', W/2, 3.2, 3.5, -Math.PI/2);
  makeWindow('win_libB1', 4.8, 3.3, -D/2, 0);

  // ── house elements ──
  makeWeb('el_lib_web1',-7.6,4.35,6.4,0,1.05);
  makeWeb('el_lib_web2',7.5,4.35,-6.5,0,1.05);
  makeDust('el_lib_dust',4.8,2.7,-6.0);
  makeSheet('el_lib_sheet',-6.5,5.8,0.7,true);
  makeDollhouse('el_lib_doll',6.30,6.42,Math.PI);   // big, open-fronted, facing into the room
  makeBrokenBird('el_lib_bird',7.30,3.40,-2.30);      // under the right-hand window, where it fell
  // Moonlight spilling in over the right-hand window and pooling on the boards.
  // Static and short-range: it lights the corner, not the room.
  const birdLight=new BABYLON.PointLight('lib_birdL',new BABYLON.Vector3(7.55,1.15,3.45),scene);
  birdLight.diffuse=new BABYLON.Color3(0.44,0.52,0.70); birdLight.intensity=0.80; birdLight.range=4.0;
  [-6,-3,0,3,6].forEach(bx=>{ const b=BABYLON.MeshBuilder.CreateBox('lib_beam'+bx,{width:0.3,height:0.28,depth:D},scene); b.position.set(bx,H-0.16,0); const bm=mat('lib_bm'+bx); bm.diffuseColor=new BABYLON.Color3(0.16,0.08,0.04); b.material=bm; });

  // ── Renovated Display Cases with Skulls (believable framed open glass cases) ──
  // Original mesh names retained: lib_dc0..4, lib_dg0..4, lib_skull0..4
  const glassM=mat('lib_glassM'); glassM.diffuseColor=new BABYLON.Color3(0.08,0.12,0.15); glassM.alpha=0.25; glassM.specularColor=new BABYLON.Color3(0.8,0.8,0.8);
  const skullM=mat('lib_skullM'); skullM.diffuseColor=new BABYLON.Color3(0.65,0.60,0.50); skullM.specularColor=new BABYLON.Color3(0.05,0.05,0.05);
  const brassM=mat('lib_brassM'); brassM.diffuseColor=new BABYLON.Color3(0.65,0.50,0.20); brassM.specularColor=new BABYLON.Color3(0.8,0.7,0.3);
  const dcXs=[-6.5, -1.5, 0, 1.5, 6.5];
  glassM.backFaceCulling=false;

  for(let dc=0;dc<5;dc++){ const dx=dcXs[dc];
    // Open framed cabinet structure
    const caseBox=BABYLON.MeshBuilder.CreateBox('lib_dc'+dc,{width:0.95,height:1.9,depth:0.035},scene);
    caseBox.position.set(dx,0.95,-D/2+0.07); caseBox.material=walnutM;
    for(const side of [-1,1]){
      const edge=BABYLON.MeshBuilder.CreateBox('lib_caseSide'+dc+'_'+side,{width:0.05,height:1.9,depth:0.44},scene);
      edge.position.set(dx+side*0.45,0.95,-D/2+0.28);edge.material=walnutM;edge.isPickable=false;
    }
    for(const yy of [0.045,1.94]){
      const edge=BABYLON.MeshBuilder.CreateBox('lib_caseCap'+dc+'_'+yy,{width:1.0,height:0.08,depth:0.46},scene);
      edge.position.set(dx,yy,-D/2+0.28);edge.material=walnutM;edge.isPickable=false;
    }
    
    // Internal shelf
    const intShelf=BABYLON.MeshBuilder.CreateBox('lib_dcshelf'+dc,{width:0.87,height:0.04,depth:0.36},scene);
    intShelf.position.set(dx,0.90,-D/2+0.25); intShelf.material=walnutM; intShelf.isPickable=false;

    // Front clear glass panel
    const glass=BABYLON.MeshBuilder.CreatePlane('lib_dg'+dc,{width:0.85,height:1.8},scene);
    glass.position.set(dx,0.95,-D/2+0.46); glass.material=glassM;

    // Brass corner trim
    for(const sx of [-0.44, 0.44]){
      const trim=BABYLON.MeshBuilder.CreateBox('lib_dctrim'+dc+'_'+(sx<0?'L':'R'),{width:0.04,height:1.88,depth:0.04},scene);
      trim.position.set(dx+sx,0.95,-D/2+0.46); trim.material=brassM; trim.isPickable=false;
    }

    // Skull resting visibly inside on shelf
    const skull=BABYLON.MeshBuilder.CreateSphere('lib_skull'+dc,{diameter:0.22,segments:8},scene);
    skull.position.set(dx,1.05,-D/2+0.32); skull.scaling.set(0.9,1.15,1.05); skull.material=skullM;
    const socketM=mat('lib_socketM'+dc);socketM.diffuseColor=new BABYLON.Color3(0.035,0.025,0.018);
    for(const side of [-1,1]){const eye=BABYLON.MeshBuilder.CreateSphere('lib_skullEye'+dc+'_'+side,{diameter:0.047,segments:8},scene);eye.position.set(dx+side*0.042,1.07,-D/2+0.426);eye.scaling.z=0.28;eye.material=socketM;eye.isPickable=false;}
    const jaw=BABYLON.MeshBuilder.CreateSphere('lib_skullJaw'+dc,{diameter:0.12,segments:8},scene);jaw.position.set(dx,0.96,-D/2+0.35);jaw.scaling.set(1,0.5,0.8);jaw.material=skullM;jaw.isPickable=false;

  }

  // ── Tall Walnut Bookcases (Back wall flanking central portrait & West wall north end) ──
  const shelfPalette=[[0.28,0.08,0.06],[0.10,0.12,0.22],[0.08,0.18,0.10],[0.32,0.22,0.08],[0.20,0.10,0.18],[0.12,0.15,0.14],[0.22,0.14,0.08]];
  
  // Seven shared leather textures, with rubbed gilding and spine labels, not flat bright blocks.
  const bookHex=['#6a3e34','#374350','#3f503a','#75604a','#594354','#36504b','#67503a'];
  const shelfBookM=bookHex.map((colour,i)=>{
    const tex=new BABYLON.DynamicTexture('lib_bookLeatherTex'+i,{width:128,height:256},scene,false),c=tex.getContext();
    c.fillStyle=colour;c.fillRect(0,0,128,256);
    c.strokeStyle='#ad9160';c.lineWidth=3;c.strokeRect(8,9,112,238);
    for(const y of [33,39,207,213]){c.beginPath();c.moveTo(0,y);c.lineTo(128,y);c.stroke();}
    c.fillStyle='#b09c71';c.fillRect(27,67,74,45);c.fillStyle='#493a2b';
    for(let row=0;row<3;row++)c.fillRect(34,77+row*9,53-row*7,2);
    c.fillStyle='rgba(206,188,144,0.09)';for(let k=0;k<140;k++)c.fillRect((k*37+i*11)%128,(k*79+i*19)%256,2,3);
    tex.update();const m=mat('lib_bookLeather'+i);m.diffuseTexture=tex;m.diffuseColor=new BABYLON.Color3(0.88,0.80,0.69);m.specularColor=new BABYLON.Color3(0.04,0.035,0.025);return m;
  });

  function buildBookcase(prefix, x, y, z, width, height, depth, rotY, isWest=false){
    const node=new BABYLON.TransformNode(prefix+'_node',scene);
    node.position.set(x,y,z); node.rotation.y=rotY;
    
    // Carcass frame
    const back=BABYLON.MeshBuilder.CreateBox(prefix+'_back',{width:width,height:height,depth:0.05},scene);
    back.parent=node; back.position.set(0,height/2,0); back.material=walnutM; back.isPickable=false;
    const sideL=BABYLON.MeshBuilder.CreateBox(prefix+'_sideL',{width:0.06,height:height,depth:depth},scene);
    sideL.parent=node; sideL.position.set(-width/2+0.03,height/2,depth/2); sideL.material=walnutM; sideL.isPickable=false;
    const sideR=BABYLON.MeshBuilder.CreateBox(prefix+'_sideR',{width:0.06,height:height,depth:depth},scene);
    sideR.parent=node; sideR.position.set(width/2-0.03,height/2,depth/2); sideR.material=walnutM; sideR.isPickable=false;
    const topCap=BABYLON.MeshBuilder.CreateBox(prefix+'_topCap',{width:width+0.1,height:0.1,depth:depth+0.08},scene);
    topCap.parent=node; topCap.position.set(0,height+0.05,depth/2); topCap.material=walnutM; topCap.isPickable=false;

    const numShelves=5;
    for(let r=0;r<numShelves;r++){
      const sy=0.2+r*(height-0.3)/numShelves;
      const sh=BABYLON.MeshBuilder.CreateBox(prefix+'_sh'+r,{width:width-0.08,height:0.04,depth:depth-0.04},scene);
      sh.parent=node; sh.position.set(0,sy,depth/2); sh.material=walnutM; sh.isPickable=false;

      // Fill shelf with books
      let bx=-width/2+0.12;
      while(bx<width/2-0.12){
        const bw=Math.min(0.12+(Math.abs(r*5+Math.round(bx*20))%4)*0.018,width/2-0.12-bx);if(bw<0.055)break;
        const bh=0.44+(Math.abs(r*3+Math.round(bx*17))%5)*0.04;
        const bd=depth*0.65;
        const book=BABYLON.MeshBuilder.CreateBox(prefix+'_book_'+r+'_'+Math.round((bx+5)*100),{width:bw,height:bh,depth:bd},scene);
        book.parent=node; book.position.set(bx+bw/2, sy+bh/2+0.02, depth/2);
        book.material=shelfBookM[(r+Math.round((bx+5)*10))%shelfPalette.length];
        interactables.set(book.name,'bookshelf');
        bx+=bw+0.012;
      }
    }
  }

  // Back wall left bookcase (flanking portrait on west side)
  buildBookcase('lib_bcL', -4.0, 0, -D/2+0.25, 2.2, 4.2, 0.45, 0);
  // Back wall right bookcase (flanking portrait on east side, before window at x=4.8)
  buildBookcase('lib_bcR', 2.8, 0, -D/2+0.25, 2.0, 4.2, 0.45, 0);
  // West wall north end bookcase (away from secret shelf at x=-7.74, z=-4.6)
  buildBookcase('lib_bcW', -W/2+0.25, 0, -1.2, 2.2, 4.2, 0.45, Math.PI/2, true);

  // ── Renovated Oak Study Desk & Accessories ──
  // Positioned at x=2.7, z=-2.0 while keeping center x=0, z=0 unobstructed
  const deskX=2.7, deskZ=-2.0, deskH=0.76;
  const deskTop=BABYLON.MeshBuilder.CreateBox('lib_deskTop',{width:2.1,height:0.06,depth:1.1},scene);
  deskTop.position.set(deskX,deskH,deskZ); deskTop.material=oakM; deskTop.isPickable=false;
  
  // Leather writing inlay
  const leatherM=mat('lib_deskLeatherM'); leatherM.diffuseColor=new BABYLON.Color3(0.12,0.08,0.06); leatherM.specularPower=12;
  const deskInlay=BABYLON.MeshBuilder.CreateBox('lib_deskInlay',{width:1.2,height:0.005,depth:0.7},scene);
  deskInlay.position.set(deskX,deskH+0.031,deskZ); deskInlay.material=leatherM; deskInlay.isPickable=false;

  // Desk pedestals & drawers
  [-0.75, 0.75].forEach((ox, pIdx)=>{
    const ped=BABYLON.MeshBuilder.CreateBox('lib_deskPed'+pIdx,{width:0.52,height:deskH-0.03,depth:0.95},scene);
    ped.position.set(deskX+ox,(deskH-0.03)/2,deskZ); ped.material=oakM; ped.isPickable=false;
    // Drawer pulls
    for(let dr=0;dr<3;dr++){
      const pull=BABYLON.MeshBuilder.CreateSphere('lib_deskPull'+pIdx+'_'+dr,{diameter:0.04,segments:6},scene);
      pull.position.set(deskX+ox, 0.18+dr*0.2, deskZ+0.49); pull.material=brassM; pull.isPickable=false;
    }
  });

  // Desk Accessories: Lamp/Candle, Inkwell, Quill, Open Book, Papers
  // Brass desk lamp with warm glow
  const lampBase=BABYLON.MeshBuilder.CreateCylinder('lib_lampBase',{diameter:0.16,height:0.03,tessellation:12},scene);
  lampBase.position.set(deskX-0.75,deskH+0.045,deskZ-0.25); lampBase.material=brassM; lampBase.isPickable=false;
  const lampStem=BABYLON.MeshBuilder.CreateCylinder('lib_lampStem',{diameter:0.025,height:0.35,tessellation:8},scene);
  lampStem.position.set(deskX-0.75,deskH+0.22,deskZ-0.25); lampStem.material=brassM; lampStem.isPickable=false;
  const lampShade=BABYLON.MeshBuilder.CreateCylinder('lib_lampShade',{diameterTop:0.1,diameterBottom:0.22,height:0.14,tessellation:12},scene);
  lampShade.position.set(deskX-0.75,deskH+0.38,deskZ-0.25);
  const shadeM=mat('lib_shadeM'); shadeM.diffuseColor=new BABYLON.Color3(0.12,0.28,0.18); shadeM.emissiveColor=new BABYLON.Color3(0.08,0.18,0.10);
  lampShade.material=shadeM; lampShade.isPickable=false;

  // Warm Desk Light (point light on desk)
  const deskLight=new BABYLON.PointLight('lib_deskL',new BABYLON.Vector3(deskX-0.75,deskH+0.32,deskZ-0.25),scene);
  deskLight.diffuse=new BABYLON.Color3(0.9,0.65,0.35); deskLight.intensity=1.70; deskLight.range=7.0;

  // Inkwell & Quill
  const inkM=mat('lib_inkM'); inkM.diffuseColor=new BABYLON.Color3(0.05,0.05,0.06); inkM.specularPower=32;
  const inkwell=BABYLON.MeshBuilder.CreateCylinder('lib_inkwell',{diameter:0.08,height:0.08,tessellation:10},scene);
  inkwell.position.set(deskX+0.65,deskH+0.07,deskZ-0.2); inkwell.material=inkM; inkwell.isPickable=false;
  const quillM=mat('lib_quillM'); quillM.diffuseColor=new BABYLON.Color3(0.9,0.88,0.80);
  const quill=BABYLON.MeshBuilder.CreateCylinder('lib_quill',{diameterTop:0.002,diameterBottom:0.02,height:0.32,tessellation:6},scene);
  quill.position.set(deskX+0.63,deskH+0.18,deskZ-0.18); quill.rotation.z=-0.35; quill.material=quillM; quill.isPickable=false;

  const feather=BABYLON.MeshBuilder.CreateSphere('lib_quillFeather',{diameter:0.11,segments:10},scene);feather.scaling.set(0.48,1.8,0.18);feather.position.set(deskX+0.59,deskH+0.30,deskZ-0.18);feather.rotation.z=-0.35;feather.material=quillM;feather.isPickable=false;
  // Open Book & Papers on desk
  const paperM=mat('lib_paperM'); paperM.diffuseColor=new BABYLON.Color3(0.82,0.76,0.65);paperM.backFaceCulling=false;
  const paper1=BABYLON.MeshBuilder.CreatePlane('lib_paper1',{width:0.22,height:0.30},scene);
  paper1.position.set(deskX+0.25,deskH+0.035,deskZ+0.08); paper1.rotation.x=Math.PI/2; paper1.rotation.y=0.15; paper1.material=paperM; paper1.isPickable=false;
  const paper2=BABYLON.MeshBuilder.CreatePlane('lib_paper2',{width:0.22,height:0.30},scene);
  paper2.position.set(deskX+0.32,deskH+0.036,deskZ+0.05); paper2.rotation.x=Math.PI/2; paper2.rotation.y=-0.22; paper2.material=paperM; paper2.isPickable=false;

  const openBookL=BABYLON.MeshBuilder.CreateBox('lib_openBookL',{width:0.18,height:0.015,depth:0.26},scene);
  openBookL.position.set(deskX-0.09,deskH+0.04,deskZ); openBookL.rotation.z=0.08; openBookL.material=paperM; openBookL.isPickable=false;
  const openBookR=BABYLON.MeshBuilder.CreateBox('lib_openBookR',{width:0.18,height:0.015,depth:0.26},scene);
  openBookR.position.set(deskX+0.09,deskH+0.04,deskZ); openBookR.rotation.z=-0.08; openBookR.material=paperM; openBookR.isPickable=false;

  // ── Renovated Burgundy Leather Wingback Chair ──
  // Preserving core mesh names lib_chair and lib_chairBack
  const burgundyM=mat('lib_burgundyM'); burgundyM.diffuseColor=new BABYLON.Color3(0.28,0.05,0.08); burgundyM.specularPower=12;
  const chairX=W/2-2, chairZ=-2.0; // x=6.0, z=-2.0

  const chairBase=BABYLON.MeshBuilder.CreateBox('lib_chair',{width:0.85,height:0.38,depth:0.85},scene);
  chairBase.position.set(chairX,0.38,chairZ); chairBase.material=burgundyM;
  const chairCushion=BABYLON.MeshBuilder.CreateBox('lib_chairCushion',{width:0.80,height:0.12,depth:0.80},scene);
  chairCushion.position.set(chairX,0.52,chairZ); chairCushion.material=burgundyM; chairCushion.isPickable=false;

  const chairBack=BABYLON.MeshBuilder.CreateBox('lib_chairBack',{width:0.85,height:1.1,depth:0.16},scene);
  chairBack.position.set(chairX,1.10,chairZ-0.36); chairBack.rotation.x=-0.08; chairBack.material=burgundyM;

  for(let r=0;r<3;r++)for(let c=0;c<3;c++){const stud=BABYLON.MeshBuilder.CreateSphere('lib_chairButton'+r+'_'+c,{diameter:0.035,segments:6},scene);stud.position.set(chairX-0.24+c*0.24,0.87+r*0.24,chairZ-0.25);stud.material=burgundyM;stud.isPickable=false;}
  // Wings & Armrests
  for(const sd of [-1,1]){
    const wing=BABYLON.MeshBuilder.CreateBox('lib_chairWing'+(sd<0?'L':'R'),{width:0.12,height:0.65,depth:0.32},scene);
    wing.position.set(chairX+sd*0.40,1.30,chairZ-0.24); wing.rotation.y=sd*0.25; wing.material=burgundyM; wing.isPickable=false;
    const arm=BABYLON.MeshBuilder.CreateBox('lib_chairArm'+(sd<0?'L':'R'),{width:0.14,height:0.25,depth:0.75},scene);
    arm.position.set(chairX+sd*0.42,0.68,chairZ-0.02); arm.material=burgundyM; arm.isPickable=false;
  }
  // Turned wooden legs
  [[-0.35,-0.35],[0.35,-0.35],[-0.35,0.35],[0.35,0.35]].forEach(([lx,lz],i)=>{
    const leg=BABYLON.MeshBuilder.CreateCylinder('lib_chairLeg'+i,{diameterTop:0.06,diameterBottom:0.03,height:0.20,tessellation:8},scene);
    leg.position.set(chairX+lx,0.10,chairZ+lz); leg.material=woodM; leg.isPickable=false;
  });

  // ── the rug, moved out into the middle of the floor and darkened ───────────
  // Retaining mesh name lib_rug and material lib_rugM
  const RUGW = 6.4, RUGD = 7.8;
  let rugTex=null;
  if(typeof BABYLON.DynamicTexture !== 'undefined'){
    // canvas matches the rug's proportions so the border is even on all four sides
    const TW = 512, TH = 624;
    const dt=new BABYLON.DynamicTexture('lib_rugTex',{width:TW,height:TH},scene,false);
    const ctx=dt.getContext();
    const cx = TW/2, cy = TH/2;
    // near-black burgundy ground, mottled so it is not a flat slab
    ctx.fillStyle='#330d12'; ctx.fillRect(0,0,TW,TH);
    for(let i=0;i<2600;i++){
      const px=Math.random()*TW, py=Math.random()*TH;
      const v=Math.random();
      ctx.fillStyle = v>0.6 ? 'rgba(92,28,26,0.30)' : 'rgba(0,0,0,0.35)';
      ctx.fillRect(px,py,2,2);
    }
    // border: a dull gold band, an inner dark line, and a guard stripe
    const m=26;
    ctx.strokeStyle='#8f6d2b'; ctx.lineWidth=14; ctx.strokeRect(m,m,TW-m*2,TH-m*2);
    ctx.strokeStyle='#a8853a'; ctx.lineWidth=3; ctx.strokeRect(m+13,m+13,TW-(m+13)*2,TH-(m+13)*2);
    ctx.strokeStyle='#2b0a0d'; ctx.lineWidth=8; ctx.strokeRect(m+24,m+24,TW-(m+24)*2,TH-(m+24)*2);
    // corner motifs
    const cm=[[m+44,m+44],[TW-m-44,m+44],[m+44,TH-m-44],[TW-m-44,TH-m-44]];
    ctx.strokeStyle='#9b7a30'; ctx.lineWidth=3;
    cm.forEach(c=>{
      ctx.beginPath(); ctx.arc(c[0],c[1],20,0,Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.arc(c[0],c[1],9,0,Math.PI*2); ctx.stroke();
    });
    // field: a long central medallion, diamond inside it
    ctx.strokeStyle='#8f6d2b'; ctx.lineWidth=4;
    ctx.beginPath();
    ctx.moveTo(cx,cy-TH*0.30); ctx.lineTo(cx+TW*0.30,cy); ctx.lineTo(cx,cy+TH*0.30); ctx.lineTo(cx-TW*0.30,cy); ctx.closePath();
    ctx.stroke();
    ctx.strokeStyle='#4a1a1e'; ctx.lineWidth=2;
    ctx.beginPath();
    ctx.moveTo(cx,cy-TH*0.20); ctx.lineTo(cx+TW*0.20,cy); ctx.lineTo(cx,cy+TH*0.20); ctx.lineTo(cx-TW*0.20,cy); ctx.closePath();
    ctx.stroke();
    ctx.strokeStyle='#a8853a'; ctx.lineWidth=3;
    ctx.beginPath(); ctx.ellipse(cx,cy,TW*0.10,TH*0.085,0,0,Math.PI*2); ctx.stroke();
    ctx.fillStyle='#3a1114'; ctx.beginPath(); ctx.ellipse(cx,cy,TW*0.10,TH*0.085,0,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='#5a3f18'; ctx.lineWidth=2;
    for(let i=-3;i<=3;i++){
      const off=i*TH*0.075;
      ctx.beginPath(); ctx.moveTo(cx-TW*0.13, cy+off); ctx.lineTo(cx+TW*0.13, cy+off); ctx.stroke();
    }
    // a worn patch where feet have crossed it for a hundred years
    const wear=ctx.createRadialGradient(cx,cy+TH*0.12,10,cx,cy+TH*0.12,TW*0.34);
    wear.addColorStop(0,'rgba(0,0,0,0.26)'); wear.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=wear; ctx.fillRect(0,0,TW,TH);
    dt.update(); rugTex=dt;
  }
  const rugM=mat('lib_rugM');
  if(rugTex) rugM.diffuseTexture=rugTex;
  else rugM.diffuseColor=new BABYLON.Color3(0.16,0.03,0.03);
  // the texture also drives the emissive, the way the library portrait does it, so the
  // border and medallion stay legible on a rug this dark without lighting the floor with it
  if(rugTex){ rugM.emissiveTexture=rugTex; rugM.emissiveColor=new BABYLON.Color3(0.46,0.40,0.36); }
  else rugM.emissiveColor=new BABYLON.Color3(0.22,0.10,0.09);
  rugM.specularColor=new BABYLON.Color3(0.02,0.02,0.02);

  const rug=BABYLON.MeshBuilder.CreateGround('lib_rug',{width:RUGW,height:RUGD,subdivisions:2},scene);
  rug.position.set(0,0.012,0); rug.material=rugM;

  // ── THE MOUNTED OWL ─────────────────────────────────────────────────────────
  // It was two spheres with glowing eyes, and clicking it opened the Family
  // Portrait card from the entrance hall. Now it is a mounted bird on a plaque:
  // folded wings, a tail, a pale facial disc, hooked beak, glass eyes that take
  // the light in the room and keep it. It has its own card.
  const owlTex = new BABYLON.DynamicTexture('lib_owlTex', {width:128, height:128}, scene, false);
  const oc = owlTex.getContext();
  oc.fillStyle = '#5c4a33'; oc.fillRect(0, 0, 128, 128);
  let ors = 7717;
  const ornd = () => { ors = (ors * 1103515245 + 12345) & 0x7fffffff; return ors / 0x7fffffff; };
  for (let f = 0; f < 260; f++) {
    const fx = ornd() * 128, fy = ornd() * 128, fl = 5 + ornd() * 13;
    oc.strokeStyle = ornd() > 0.45 ? 'rgba(186,160,118,0.60)' : 'rgba(32,24,17,0.55)';
    oc.lineWidth = 1 + ornd() * 1.6;
    oc.beginPath(); oc.moveTo(fx, fy); oc.lineTo(fx + (ornd() - 0.5) * 3, fy + fl); oc.stroke();
  }
  for (let d = 0; d < 40; d++) {
    oc.fillStyle = 'rgba(196,170,126,' + (0.12 + ornd() * 0.20) + ')';
    oc.beginPath(); oc.ellipse(ornd() * 128, ornd() * 128, 3 + ornd() * 7, 2 + ornd() * 5, 0, 0, Math.PI * 2); oc.fill();
  }
  owlTex.update();
  const owlM = mat('lib_owlM'); owlM.diffuseTexture = owlTex; owlM.emissiveTexture = owlTex;
  owlM.emissiveColor = new BABYLON.Color3(0.40, 0.36, 0.30);
  const owlPaleM = mat('lib_owlPaleM');
  owlPaleM.diffuseColor = new BABYLON.Color3(0.52, 0.45, 0.35);
  owlPaleM.emissiveColor = new BABYLON.Color3(0.19, 0.16, 0.13);
  owlPaleM.backFaceCulling = false;

  const OX = -7.58, OY = 3.28, OZ = 2;   // OX is the bird, the plaque is behind it
  const owlMesh = (n, b, dx, dy, dz, m) => { b.position.set(OX + dx, OY + dy, OZ + dz); b.material = m; return b; };

  // plaque on the wall, with a darker inset
  const owlWoodM = mat('lib_owlWoodM');
  owlWoodM.diffuseColor = new BABYLON.Color3(0.20, 0.13, 0.07);
  owlWoodM.emissiveColor = new BABYLON.Color3(0.10, 0.07, 0.04);
  const owlPlaque = BABYLON.MeshBuilder.CreateBox('lib_owlPlaque', {width:0.035, height:0.46, depth:0.34}, scene);
  owlPlaque.position.set(-7.975, OY + 0.13, OZ); owlPlaque.material = owlWoodM;
  const owlPlaqueIn = BABYLON.MeshBuilder.CreateBox('lib_owlPlaqueIn', {width:0.02, height:0.38, depth:0.26}, scene);
  owlPlaqueIn.position.set(-7.952, OY + 0.13, OZ); owlPlaqueIn.material = owlWoodM; owlPlaqueIn.isPickable = false;
  // the branch it stands on
  const owlBranch = BABYLON.MeshBuilder.CreateCylinder('lib_owlBranch', {diameter:0.048, height:0.42, tessellation:10}, scene);
  owlBranch.rotation.x = Math.PI / 2;
  owlMesh('lib_owlBranch', owlBranch, -0.03, -0.015, 0, owlWoodM);

  // body, breast, folded wings
  const owlBody = BABYLON.MeshBuilder.CreateSphere('lib_owl', {diameter:0.24, segments:14}, scene);
  owlBody.scaling.set(0.86, 1.28, 0.80);
  owlMesh('lib_owl', owlBody, 0, 0.155, 0, owlM);
  const owlBreast = BABYLON.MeshBuilder.CreateSphere('lib_owlBreast', {diameter:0.19, segments:12}, scene);
  owlBreast.scaling.set(0.74, 1.06, 0.58);
  owlMesh('lib_owlBreast', owlBreast, 0.052, 0.145, 0, owlPaleM);
  for (const sd of [-1, 1]) {
    const wing = BABYLON.MeshBuilder.CreateSphere('lib_owlWing' + (sd < 0 ? 'L' : 'R'), {diameter:0.21, segments:12}, scene);
    wing.scaling.set(0.40, 1.10, 0.32);
    owlMesh('lib_owlWing', wing, 0.005, 0.155, sd * 0.082, owlM);
  }
  // tail, hanging back and down
  const owlTail = BABYLON.MeshBuilder.CreateCylinder('lib_owlTail', {diameterTop:0.10, diameterBottom:0.02, height:0.24, tessellation:8}, scene);
  owlTail.rotation.z = 0.55;
  owlMesh('lib_owlTail', owlTail, -0.075, 0.005, 0, owlM);

  // head, facial disc, beak, tufts
  const owlHead = BABYLON.MeshBuilder.CreateSphere('lib_owlH', {diameter:0.165, segments:14}, scene);
  owlHead.scaling.set(0.95, 0.98, 1.0);
  owlMesh('lib_owlH', owlHead, 0, 0.368, 0, owlM);
  for (const sd of [-1, 1]) {
    const disc = BABYLON.MeshBuilder.CreateDisc('lib_owlDisc' + (sd < 0 ? 'L' : 'R'), {radius:0.052, tessellation:20}, scene);
    disc.rotation.y = Math.PI / 2;
    owlMesh('lib_owlDisc', disc, 0.052, 0.368, sd * 0.032, owlPaleM);
    const eye = BABYLON.MeshBuilder.CreateSphere('lib_owlE', {diameter:0.042, segments:12}, scene);
    eye.material = emitM('lib_owlEm' + sd, 0.72, 0.56, 0.20, 0.85);
    owlMesh('lib_owlE', eye, 0.062, 0.372, sd * 0.032, eye.material);
    const pupil = BABYLON.MeshBuilder.CreateSphere('lib_owlPupil' + (sd < 0 ? 'L' : 'R'), {diameter:0.020, segments:10}, scene);
    pupil.material = mat('lib_owlPupilM' + sd); pupil.material.diffuseColor = new BABYLON.Color3(0.02, 0.02, 0.02);
    pupil.material.emissiveColor = new BABYLON.Color3(0.01, 0.01, 0.01);
    owlMesh('lib_owlPupil', pupil, 0.076, 0.372, sd * 0.032, pupil.material);
    const tuft = BABYLON.MeshBuilder.CreateCylinder('lib_owlTuft' + (sd < 0 ? 'L' : 'R'), {diameterTop:0, diameterBottom:0.030, height:0.062, tessellation:8}, scene);
    tuft.rotation.x = -sd * 0.42; tuft.rotation.z = -0.18;
    owlMesh('lib_owlTuft', tuft, -0.005, 0.452, sd * 0.055, owlM);
  }
  const owlBeak = BABYLON.MeshBuilder.CreateCylinder('lib_owlBeak', {diameterTop:0, diameterBottom:0.032, height:0.048, tessellation:8}, scene);
  owlBeak.rotation.z = -Math.PI / 2 - 0.25;
  owlMesh('lib_owlBeak', owlBeak, 0.058, 0.336, 0, owlPaleM);

  // talons closed on the branch
  for (const sd of [-1, 1]) {
    const foot = BABYLON.MeshBuilder.CreateSphere('lib_owlFoot' + (sd < 0 ? 'L' : 'R'), {diameter:0.034, segments:8}, scene);
    foot.scaling.set(1, 0.75, 0.85);
    owlMesh('lib_owlFoot', foot, 0.005, 0.006, sd * 0.040, owlPaleM);
    for (let t2 = -1; t2 <= 1; t2++) {
      const toe = BABYLON.MeshBuilder.CreateCylinder('lib_owlToe', {diameterTop:0.006, diameterBottom:0.008, height:0.036, tessellation:6}, scene);
      toe.rotation.z = -Math.PI / 2 + 0.55;
      owlMesh('lib_owlToe', toe, 0.024, -0.004, sd * 0.040 + t2 * 0.011, owlPaleM);
    }
  }

  // a small warm light so the plumage reads high up in a dark corner
  const owlL = new BABYLON.PointLight('lib_owlL', new BABYLON.Vector3(-6.55, OY + 0.72, OZ), scene);
  owlL.diffuse = new BABYLON.Color3(0.92, 0.76, 0.48); owlL.intensity = 0.30; owlL.range = 3.4;

  // every part of the bird opens the same card
  scene.meshes.forEach(m => { if (m.name.indexOf('lib_owl') === 0) interactables.set(m.name, 'owl'); });

  // Broom on wall
  const broomM=mat('lib_broomM'); broomM.diffuseColor=new BABYLON.Color3(0.2,0.14,0.06);
  const broomHandle=BABYLON.MeshBuilder.CreateCylinder('lib_broomHandle',{diameterTop:0.03,diameterBottom:0.04,height:2.0,tessellation:8},scene); broomHandle.position.set(W/2-0.3,2.5,-4); broomHandle.rotation.z=Math.PI/2+0.3; broomHandle.material=broomM;
  const broomStraw=BABYLON.MeshBuilder.CreateCylinder('lib_broomStraw',{diameterTop:0.04,diameterBottom:0.12,height:0.4,tessellation:8},scene); broomStraw.position.set(W/2-0.7,2.3,-4); broomStraw.rotation.z=Math.PI/2+0.3; broomStraw.material=broomM;

  // Portrait of the Lady (Helga + cat) — framed, examineable
  const hpX=0, hpY=2.9, hpZ=-D/2+0.28;
  const hpCanvas=BABYLON.MeshBuilder.CreatePlane('lib_helgaP',{width:1.15,height:1.15},scene);
  hpCanvas.position.set(hpX,hpY,hpZ);
  const hpM=mat('lib_helgaM'); const hpT=new BABYLON.Texture(TEX.helga_p,scene);
  hpT.uScale=1; hpT.vScale=1; hpM.diffuseTexture=hpT; hpM.specularColor=new BABYLON.Color3(0.02,0.02,0.02);
  // candlelit source reads black under scene lights — self-lit canvas with a warm tint
  hpM.emissiveTexture=hpT; hpM.emissiveColor=new BABYLON.Color3(0.8,0.72,0.6);
  hpM.backFaceCulling=false; // default plane normal faces the wall — without this the canvas is culled and you see the wall through the frame
  hpCanvas.material=hpM;
  const frameM=mat('lib_frameM'); frameM.diffuseColor=new BABYLON.Color3(0.13,0.09,0.04);
  const fw=1.35, fh=1.35, frt=0.07;
  [[0,fh/2-frt/2,fw,frt],[0,-fh/2+frt/2,fw,frt],[-fw/2+frt/2,0,frt,fh],[fw/2-frt/2,0,frt,fh]].forEach(([ox,oy,w,h])=>{
    const bar=BABYLON.MeshBuilder.CreateBox('lib_helgaF',{width:w,height:h,depth:0.05},scene);
    bar.position.set(hpX+ox,hpY+oy,hpZ-0.02); bar.material=frameM;
  });
  interactables.set('lib_helgaP','helga_portrait');
  interactables.set('lib_helgaF','helga_portrait');

  // ── LONG-CASE CLOCK (front wall, right of the door, stopped at 3:17) ────────
  // This was one 0.8 x 1.2 box hung at head height, so nothing about it read as a
  // clock. A long-case is tall and narrow and built in three parts: plinth, trunk
  // with the pendulum behind glass, and the hood over the dial.
  const CKx=3.0, CKz=6.76, CKback=6.94;
  const libClkM=pbr('libClkM',TEX.darkwood_d,TEX.darkwood_n,1,2,new BABYLON.Color3(0.30,0.20,0.11));
  const libClkTrimM=pbr('libClkTrimM',TEX.darkwood_d,TEX.darkwood_n,2,3,new BABYLON.Color3(0.21,0.13,0.07));
  const libClkDarkM=mat('libClkDarkM'); libClkDarkM.diffuseColor=new BABYLON.Color3(0.07,0.05,0.032);
  const libClkBrassM=mat('libClkBrassM'); libClkBrassM.diffuseColor=new BABYLON.Color3(0.42,0.33,0.16);
  libClkBrassM.specularColor=new BABYLON.Color3(0.62,0.52,0.30); libClkBrassM.specularPower=48;
  libClkBrassM.emissiveColor=new BABYLON.Color3(0.05,0.04,0.018);
  const ckBox=(n,w,h,d,x,y,z,m)=>{const b=BABYLON.MeshBuilder.CreateBox('lib_'+n,{width:w,height:h,depth:d},scene);b.position.set(x,y,z);b.material=m;b.isPickable=false;return b;};

  // plinth and base
  ckBox('ckPlinth',    0.60,0.16, 0.40, CKx,0.080,CKz, libClkTrimM);
  ckBox('ckPlinthCap', 0.64,0.04, 0.44, CKx,0.180,CKz, libClkTrimM);
  ckBox('ckBase',      0.54,0.46, 0.36, CKx,0.430,CKz, libClkM);
  ckBox('ckBasePanel', 0.38,0.30, 0.03, CKx,0.430,CKz-0.185, libClkTrimM);
  ckBox('ckWaistMould',0.58,0.05, 0.40, CKx,0.687,CKz, libClkTrimM);
  // trunk: hollow, or the pendulum would be buried in the wood
  ckBox('ckBack',  0.50,0.98,0.03, CKx,      1.205,CKback-0.015, libClkDarkM);
  ckBox('ckSideL', 0.06,0.98,0.34, CKx-0.22, 1.205,CKz, libClkM);
  ckBox('ckSideR', 0.06,0.98,0.34, CKx+0.22, 1.205,CKz, libClkM);
  ckBox('ckDoorTop',0.44,0.06,0.03, CKx,      1.665,CKz-0.185, libClkTrimM);
  ckBox('ckDoorBot',0.44,0.06,0.03, CKx,      0.745,CKz-0.185, libClkTrimM);
  ckBox('ckDoorL',  0.06,0.92,0.03, CKx-0.19, 1.205,CKz-0.185, libClkTrimM);
  ckBox('ckDoorR',  0.06,0.92,0.03, CKx+0.19, 1.205,CKz-0.185, libClkTrimM);
  const ckDoorGlass=BABYLON.MeshBuilder.CreatePlane('lib_cage',{width:0.26,height:0.80},scene);
  ckDoorGlass.position.set(CKx,1.205,CKz-0.196);
  const ckGlassM=mat('libCkGlassM'); ckGlassM.diffuseColor=new BABYLON.Color3(0.05,0.05,0.06);
  ckGlassM.emissiveColor=new BABYLON.Color3(0.02,0.02,0.025); ckGlassM.specularColor=new BABYLON.Color3(0.3,0.3,0.35);
  ckGlassM.specularPower=96; ckGlassM.alpha=0.20; ckGlassM.backFaceCulling=false;
  ckDoorGlass.material=ckGlassM;
  // pendulum and weights, behind the trunk glass
  const ckPendM=mat('libCkPendM'); ckPendM.diffuseColor=new BABYLON.Color3(0.40,0.32,0.16);
  ckPendM.specularColor=new BABYLON.Color3(0.60,0.50,0.28); ckPendM.specularPower=48;
  ckPendM.emissiveColor=new BABYLON.Color3(0.095,0.075,0.032);   // reads through the glass
  const ckRod=BABYLON.MeshBuilder.CreateCylinder('lib_ckRod',{diameter:0.012,height:0.62,tessellation:6},scene);
  ckRod.position.set(CKx,1.15,6.80); ckRod.material=ckPendM; ckRod.isPickable=false;
  const ckBob=BABYLON.MeshBuilder.CreateCylinder('lib_ckBob',{diameter:0.13,height:0.022,tessellation:14},scene);
  ckBob.rotation.x=Math.PI/2; ckBob.position.set(CKx,0.88,6.80); ckBob.material=ckPendM; ckBob.isPickable=false;
  [[-0.10,1.14],[0.10,1.19]].forEach(([dx,wy],wi)=>{
    const ch=BABYLON.MeshBuilder.CreateCylinder('lib_ckChain'+wi,{diameter:0.006,height:0.30,tessellation:4},scene);
    ch.position.set(CKx+dx,1.42,6.86); ch.material=ckPendM; ch.isPickable=false;
    const wt=BABYLON.MeshBuilder.CreateCylinder('lib_ckWeight'+wi,{diameter:0.055,height:0.17,tessellation:10},scene);
    wt.position.set(CKx+dx,wy,6.86); wt.material=ckPendM; wt.isPickable=false;
  });
  // hood
  ckBox('ckHoodMould',0.60,0.055,0.42, CKx,1.712,CKz, libClkTrimM);
  ckBox('ckHood',     0.56,0.44, 0.40, CKx,1.960,CKz, libClkM);
  ckBox('ckFrameT',0.44,0.055,0.03, CKx,      2.145,CKz-0.215, libClkTrimM);
  ckBox('ckFrameB',0.44,0.055,0.03, CKx,      1.775,CKz-0.215, libClkTrimM);
  ckBox('ckFrameL',0.055,0.42,0.03, CKx-0.195,1.960,CKz-0.215, libClkTrimM);
  ckBox('ckFrameR',0.055,0.42,0.03, CKx+0.195,1.960,CKz-0.215, libClkTrimM);
  // turned columns at the hood corners
  for(const sgn of [-1,1]){
    const col=BABYLON.MeshBuilder.CreateCylinder('lib_ckCol'+sgn,{diameter:0.05,height:0.38,tessellation:12},scene);
    col.position.set(CKx+sgn*0.245,1.960,CKz-0.185); col.material=libClkTrimM; col.isPickable=false;
    const cap=BABYLON.MeshBuilder.CreateCylinder('lib_ckColCap'+sgn,{diameter:0.062,height:0.032,tessellation:12},scene);
    cap.position.set(CKx+sgn*0.245,2.132,CKz-0.185); cap.material=libClkBrassM; cap.isPickable=false;
    const foot=BABYLON.MeshBuilder.CreateCylinder('lib_ckColFoot'+sgn,{diameter:0.062,height:0.032,tessellation:12},scene);
    foot.position.set(CKx+sgn*0.245,1.788,CKz-0.185); foot.material=libClkBrassM; foot.isPickable=false;
  }
  // swan neck pediment
  ckBox('ckTopMould',0.60,0.05,0.44, CKx,2.205,CKz, libClkTrimM);
  for(const sgn of [-1,1]){
    const curve=BABYLON.Curve3.CreateQuadraticBezier(
      new BABYLON.Vector3(CKx+sgn*0.275,2.225,CKz),
      new BABYLON.Vector3(CKx+sgn*0.250,2.395,CKz),
      new BABYLON.Vector3(CKx+sgn*0.050,2.365,CKz),14);
    const horn=BABYLON.MeshBuilder.CreateTube('lib_ckHorn'+sgn,{path:curve.getPoints(),radius:0.017,tessellation:8,cap:BABYLON.Mesh.CAP_ALL},scene);
    horn.material=libClkTrimM; horn.isPickable=false;
    const stem=BABYLON.MeshBuilder.CreateCylinder('lib_ckFinStem'+sgn,{diameter:0.014,height:0.06,tessellation:6},scene);
    stem.position.set(CKx+sgn*0.275,2.238,CKz); stem.material=libClkBrassM; stem.isPickable=false;
    const fin=BABYLON.MeshBuilder.CreateSphere('lib_ckFinial'+sgn,{diameter:0.055,segments:10},scene);
    fin.position.set(CKx+sgn*0.275,2.288,CKz); fin.material=libClkBrassM; fin.isPickable=false;
  }
  ckBox('ckPedBlock',0.10,0.075,0.11, CKx,2.375,CKz, libClkTrimM);
  const ckFinial=BABYLON.MeshBuilder.CreateSphere('lib_ckFinialC',{diameter:0.075,segments:10},scene);
  ckFinial.position.set(CKx,2.445,CKz); ckFinial.material=libClkBrassM; ckFinial.isPickable=false;
  // painted dial — Roman hours, hands stopped at 3:17, and her name on the arc
  const ckDialTex=new BABYLON.DynamicTexture('lib_ckDialTex',{width:256,height:256},scene,false);
  const cd=ckDialTex.getContext();
  cd.fillStyle='#ddd0b0'; cd.fillRect(0,0,256,256);
  cd.strokeStyle='#3a2410'; cd.lineWidth=6; cd.beginPath(); cd.arc(128,128,120,0,Math.PI*2); cd.stroke();
  cd.strokeStyle='#7a5a30'; cd.lineWidth=3; cd.beginPath(); cd.arc(128,128,110,0,Math.PI*2); cd.stroke();
  for(let b=0;b<26;b++){ cd.fillStyle='rgba(120,90,50,'+(0.04+Math.random()*0.05)+')'; cd.beginPath(); cd.arc(20+Math.random()*216,20+Math.random()*216,8+Math.random()*20,0,Math.PI*2); cd.fill(); }
  cd.fillStyle='#241505'; cd.font='bold 22px Georgia'; cd.textAlign='center'; cd.textBaseline='middle';
  const roman=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];
  for(let r=0;r<12;r++){ const a=r/12*Math.PI*2-Math.PI/2; cd.fillText(roman[r],128+Math.cos(a)*86,128+Math.sin(a)*86); }
  cd.font='9px Georgia'; cd.fillStyle='#4a3018'; cd.fillText('H. HEX',128,128-46);
  cd.strokeStyle='#3a2410';
  for(let t=0;t<60;t++){ const a=t/60*Math.PI*2-Math.PI/2; const r2=(t%5===0)?96:101;
    cd.lineWidth=(t%5===0)?2.5:1.2; cd.beginPath(); cd.moveTo(128+Math.cos(a)*104,128+Math.sin(a)*104); cd.lineTo(128+Math.cos(a)*r2,128+Math.sin(a)*r2); cd.stroke();
  }
  // small seconds dial at the bottom of the face
  cd.strokeStyle='#3a2410'; cd.lineWidth=2; cd.beginPath(); cd.arc(128,178,22,0,Math.PI*2); cd.stroke();
  cd.lineWidth=1.6; cd.beginPath(); cd.moveTo(128,178); cd.lineTo(128+Math.cos(-0.6)*16,178+Math.sin(-0.6)*16); cd.stroke();
  const hA=(3+17/60)/12*Math.PI*2-Math.PI/2, mA=(17/60)*Math.PI*2-Math.PI/2;
  cd.strokeStyle='#1a0e04'; cd.lineCap='round';
  cd.lineWidth=7; cd.beginPath(); cd.moveTo(128,128); cd.lineTo(128+Math.cos(hA)*56,128+Math.sin(hA)*56); cd.stroke();
  cd.lineWidth=4; cd.beginPath(); cd.moveTo(128,128); cd.lineTo(128+Math.cos(mA)*88,128+Math.sin(mA)*88); cd.stroke();
  cd.fillStyle='#1a0e04'; cd.beginPath(); cd.arc(128,128,7,0,Math.PI*2); cd.fill();
  ckDialTex.update();
  const ckDial=BABYLON.MeshBuilder.CreateDisc('lib_ckDial',{radius:0.155,tessellation:40},scene);
  // CreateDisc fronts on -z, which is the way the room is, so no rotation here
  ckDial.position.set(CKx,1.960,CKz-0.222);
  const ckDialM=mat('libCkDialM'); ckDialM.diffuseTexture=ckDialTex; ckDialM.emissiveTexture=ckDialTex;
  ckDialM.emissiveColor=new BABYLON.Color3(0.36,0.32,0.24); ckDial.material=ckDialM;
  const ckDialGlass=BABYLON.MeshBuilder.CreatePlane('lib_ckDialGlass',{width:0.30,height:0.30},scene);
  ckDialGlass.position.set(CKx,1.960,CKz-0.232); ckDialGlass.material=ckGlassM; ckDialGlass.isPickable=false;
  // A single tick every seventeen seconds from a clock whose hands have not
  // moved, and a pendulum that twitches once when you click it. Both die with
  // the room: the interval is cleared on dispose, the twitch observer too.
  const ckTickTimer=setInterval(()=>{
    if(!scene||scene.isDisposed) return;
    if(state.activeModal) return;
    if(window.SFX&&SFX.tick) SFX.tick();
  },17000);
  scene.onDisposeObservable.add(()=>clearInterval(ckTickTimer));
  window._ckTwitch=()=>{
    if(!scene||scene.isDisposed) return;
    const rod=scene.getMeshByName('lib_ckRod'), bob=scene.getMeshByName('lib_ckBob');
    if(!rod||!bob) return;
    const bx=bob.position.x, rz=rod.rotation.z;
    let tt=0;
    const obs=scene.onBeforeRenderObservable.add(()=>{
      tt+=Math.min(scene.getEngine().getDeltaTime()/1000,0.1);
      const damp=Math.max(0,1-tt/1.6);
      rod.rotation.z=rz+Math.sin(tt*13)*0.055*damp;
      bob.position.x=bx+Math.sin(tt*13)*0.030*damp;
      if(tt>1.6){ rod.rotation.z=rz; bob.position.x=bx; scene.onBeforeRenderObservable.remove(obs); }
    });
  };

  // Floating magic wisps
  const wisps=[];
  for(let w=0;w<5;w++){ const wp=BABYLON.MeshBuilder.CreateSphere('lib_wisp'+w,{diameter:0.09,segments:6},scene); wp.isPickable=false; wp.position.set((Math.random()-0.5)*W*0.6, 2+Math.random()*2, (Math.random()-0.5)*D*0.6); wp.material=emitM('lib_wm'+w,0.3,0.8,0.5,0.5); wp.material.alpha=0.22; wisps.push(wp); }

  // Lights
  const ambient=new BABYLON.HemisphericLight('lib_amb',new BABYLON.Vector3(0,1,0),scene);
  ambient.intensity=0.95; ambient.diffuse=new BABYLON.Color3(0.35,0.42,0.5); ambient.groundColor=new BABYLON.Color3(0.16,0.09,0.08);
  const winLight=new BABYLON.PointLight('lib_wL',new BABYLON.Vector3(0,3,-D/2+1),scene);
  winLight.diffuse=new BABYLON.Color3(0.25,0.35,0.55); winLight.intensity=0.55; winLight.range=12;
  const helgaLight=new BABYLON.PointLight('lib_helgaL',new BABYLON.Vector3(hpX,hpY-0.1,hpZ+1.6),scene);
  helgaLight.diffuse=new BABYLON.Color3(0.85,0.72,0.55); helgaLight.intensity=1.3; helgaLight.range=6;
  const candleLight=new BABYLON.PointLight('lib_cL',new BABYLON.Vector3(W/2-2,1.5,-2),scene);
  candleLight.diffuse=new BABYLON.Color3(0.7,0.5,0.2); candleLight.intensity=1.7; candleLight.range=10;
  // ── the map of the underworld, hung on the east wall ───────────────────────
  // One sheet, 3.2m across, painted as a hand-inked chart: nine circles narrowing
  // to a frozen middle, four rivers running out of it, signed in the corner.
  const MAPX=W/2-0.11, MAPY=2.16, MAPZ=-0.55, MAPW=3.20, MAPH=2.06;
  const underTex=new BABYLON.DynamicTexture('lib_underTex',{width:1400,height:900},scene,false);
  {
    const c=underTex.getContext(), CW=1400, CH=900;
    let sd=4711; const rnd=()=>{sd=(sd*1664525+1013904223)%4294967296;return sd/4294967296;};
    const ink=(a)=>`rgba(50,33,20,${a})`;
    // paper
    c.fillStyle='#d6c197'; c.fillRect(0,0,CW,CH);
    for(let i=0;i<170;i++){
      const x=rnd()*CW,y=rnd()*CH,r=30+rnd()*250,g=c.createRadialGradient(x,y,0,x,y,r);
      const col=rnd()<0.5?'118,90,50':'170,146,100';
      g.addColorStop(0,`rgba(${col},${0.04+rnd()*0.08})`); g.addColorStop(1,`rgba(${col},0)`);
      c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,6.2832); c.fill();
    }
    for(let i=0;i<900;i++){ c.fillStyle=`rgba(92,68,38,${0.03+rnd()*0.10})`; c.fillRect(rnd()*CW,rnd()*CH,1+rnd()*2,1); }
    // burnt edges
    const vg=c.createRadialGradient(CW/2,CH/2,CH*0.32,CW/2,CH/2,CH*0.86);
    vg.addColorStop(0,'rgba(96,66,34,0)'); vg.addColorStop(1,'rgba(78,52,26,0.55)');
    c.fillStyle=vg; c.fillRect(0,0,CW,CH);
    const T=(str,x,y,size,o)=>{ o=o||{};
      c.save(); c.translate(x,y); c.rotate(o.rot||0);
      c.font=`${o.style||''} ${size}px Georgia, "Times New Roman", serif`;
      c.fillStyle=ink(o.alpha===undefined?0.9:o.alpha); c.textBaseline='middle'; c.textAlign='left';
      const ls=o.ls||0, ch=[...str];
      let w=0; const ws=ch.map(k=>{const m=c.measureText(k).width; w+=m+ls; return m;});
      w-=ls; let px=o.align==='center'?-w/2:o.align==='right'?-w:0;
      ch.forEach((k,i)=>{ c.fillText(k,px,0); px+=ws[i]+ls; });
      c.restore();
    };
    const wob=(x,y,amp)=>({x:x+(rnd()-0.5)*amp, y:y+(rnd()-0.5)*amp});
    const circlePath=(cx,cy,r,amp)=>{ const p=new Path2D(), n=64;
      for(let i=0;i<=n;i++){ const a=i/n*6.2832, q=wob(cx+Math.cos(a)*r,cy+Math.sin(a)*r,amp);
        i?p.lineTo(q.x,q.y):p.moveTo(q.x,q.y); } p.closePath(); return p; };
    // border
    c.strokeStyle=ink(0.85); c.lineWidth=5; c.strokeRect(26,26,CW-52,CH-52);
    c.lineWidth=1.6; c.strokeRect(42,42,CW-84,CH-84);
    // title cartouche
    c.fillStyle='rgba(214,193,151,0.92)'; c.fillRect(390,52,620,86);
    c.strokeStyle=ink(0.8); c.lineWidth=2.4; c.strokeRect(390,52,620,86);
    c.lineWidth=1; c.strokeRect(398,60,604,70);
    T('THE UNDERWORLD',700,86,42,{align:'center',ls:15,alpha:0.92,style:'bold'});
    T('a true chart of the nine circles, and the roads between them',700,120,19,{align:'center',ls:1.4,alpha:0.62,style:'italic'});
    // the circles
    const CX=690, CY=500, RAD=[318,282,248,214,182,152,124,98,74,52];
    for(let i=0;i<RAD.length;i++){
      const p=circlePath(CX,CY,RAD[i],i===0?7:4);
      c.strokeStyle=ink(i===0?0.85:0.7); c.lineWidth=i===0?3.4:2.2; c.stroke(p);
      if(i<RAD.length-1 && i%2===0){                        // light wash inside every other band
        c.save(); c.clip(p);
        c.fillStyle='rgba(120,92,52,0.055)'; c.fillRect(0,0,CW,CH);
        c.strokeStyle=ink(0.13); c.lineWidth=1;
        for(let k=-CH;k<CW;k+=9){ c.beginPath(); c.moveTo(k,CY+RAD[0]); c.lineTo(k+300,CY-RAD[0]); c.stroke(); }
        c.restore();
      }
    }
    // the frozen centre
    c.save(); c.beginPath(); c.arc(CX,CY,RAD[9]-2,0,6.2832);
    c.fillStyle='rgba(150,170,175,0.30)'; c.fill();
    c.strokeStyle=ink(0.5); c.lineWidth=1; c.stroke(); c.restore();
    c.strokeStyle=ink(0.55); c.lineWidth=1.3;                     // a small winged thing in the ice
    for(const sx of [-1,1]){ c.beginPath(); c.moveTo(CX,CY-6); c.quadraticCurveTo(CX+sx*22,CY-26,CX+sx*30,CY+2); c.stroke(); }
    c.beginPath(); c.moveTo(CX,CY-14); c.lineTo(CX,CY+16); c.stroke();
    // the four rivers out of the middle
    const river=(pts,label,alpha,rot)=>{
      c.strokeStyle=ink(alpha); c.lineWidth=2.4; c.beginPath();
      pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.stroke();
      c.lineWidth=1; c.strokeStyle=ink(alpha*0.55); c.beginPath();
      pts.forEach((q,i)=>{ const o=i?1:-1; i?c.lineTo(q[0]+o*5,q[1]):c.moveTo(q[0]+o*5,q[1]); }); c.stroke();
      const m=pts[Math.floor(pts.length*0.55)];
      T(label,m[0]+(rot>0?10:-10),m[1],17,{align:rot>0?'left':'right',rot:rot,ls:3,alpha:alpha,style:'italic'});
    };
    river([[CX,CY-52],[CX-16,440],[CX+14,380],[CX-10,318],[CX+8,250],[CX-6,196]],'ACHERON',0.72,0);
    river([[CX-52,CY],[CX-120,516],[CX-186,494],[CX-244,522],[CX-300,502]],'STYX',0.72,0);
    river([[CX-40,CY+38],[CX-110,560],[CX-180,584],[CX-250,572]],'PHLEGETHON',0.62,-0.06);
    river([[CX+40,CY+38],[CX+116,556],[CX+196,588],[CX+268,600]],'COCYTUS',0.55,0.06);
    // numbered discs down the left of the rings
    const NUMS=['I','II','III','IV','V','VI','VII','VIII','IX'];
    NUMS.forEach((n,i)=>{
      const r=(RAD[i]+RAD[i+1])/2, x=CX-r*0.97, y=CY;
      c.beginPath(); c.arc(x,y,15,0,6.2832); c.fillStyle='rgba(214,193,151,0.95)'; c.fill();
      c.strokeStyle=ink(0.75); c.lineWidth=1.6; c.stroke();
      T(n,x,y+1,n.length>2?13:16,{align:'center',alpha:0.9});
    });
    // the gate, top
    c.strokeStyle=ink(0.85); c.lineWidth=2.6;
    c.beginPath(); c.moveTo(CX-26,CY-RAD[0]-30); c.lineTo(CX-26,CY-RAD[0]-4); c.lineTo(CX+26,CY-RAD[0]-4); c.lineTo(CX+26,CY-RAD[0]-30); c.stroke();
    c.beginPath(); c.moveTo(CX-34,CY-RAD[0]-30); c.lineTo(CX+34,CY-RAD[0]-30); c.stroke();
    c.lineWidth=1.2; for(let i=1;i<5;i++){ c.beginPath(); c.moveTo(CX-26+i*10.4,CY-RAD[0]-28); c.lineTo(CX-26+i*10.4,CY-RAD[0]-6); c.stroke(); }
    T('THE GATE',CX,CY-RAD[0]-46,17,{align:'center',ls:5,alpha:0.75});
    // mountains round the rim
    c.strokeStyle=ink(0.5); c.lineWidth=1.4;
    for(let a=0.35;a<6.0;a+=0.13){ const r=RAD[0]+22+rnd()*16, x=CX+Math.cos(a)*r, y=CY+Math.sin(a)*r;
      const h=9+rnd()*10, w=10+rnd()*8;
      c.beginPath(); c.moveTo(x-w,y+h/2); c.lineTo(x,y-h/2); c.lineTo(x+w,y+h/2); c.stroke(); }
    // right column: the legend
    const LX=1052, LY=196, LW=290;
    c.fillStyle='rgba(214,193,151,0.9)'; c.fillRect(LX,LY,LW,330);
    c.strokeStyle=ink(0.7); c.lineWidth=2; c.strokeRect(LX,LY,LW,330); c.lineWidth=1; c.strokeRect(LX+6,LY+6,LW-12,318);
    T('THE NINE CIRCLES',LX+LW/2,LY+34,19,{align:'center',ls:3,alpha:0.88,style:'bold'});
    c.beginPath(); c.moveTo(LX+28,LY+52); c.lineTo(LX+LW-28,LY+52); c.strokeStyle=ink(0.5); c.lineWidth=1; c.stroke();
    ['LIMBO','THE CARNAL','THE GLUTTONS','THE HOARDERS','THE WRATHFUL','THE HERETICS','THE VIOLENT','THE FRAUDS','THE TRAITORS']
      .forEach((n,i)=>{
        const y=LY+76+i*29;
        T(NUMS[i],LX+30,y,15,{align:'center',alpha:0.85});
        T(n,LX+58,y,16,{ls:1.6,alpha:0.72,style:'italic'});
      });
    // compass rose
    const RX=1196, RY=760;
    c.strokeStyle=ink(0.6); c.lineWidth=1.4; c.beginPath(); c.arc(RX,RY,64,0,6.2832); c.stroke();
    c.beginPath(); c.arc(RX,RY,50,0,6.2832); c.lineWidth=0.8; c.stroke();
    for(let i=0;i<8;i++){ const a=i*Math.PI/4, l=i%2?40:58;
      c.beginPath(); c.moveTo(RX,RY); c.lineTo(RX+Math.sin(a)*l,RY-Math.cos(a)*l); c.stroke();
      if(i%2===0){ c.save(); c.translate(RX,RY); c.rotate(a);
        c.beginPath(); c.moveTo(0,-58); c.lineTo(7,-14); c.lineTo(0,0); c.closePath();
        c.fillStyle=ink(0.16); c.fill(); c.restore(); } }
    T('N',RX,RY-74,16,{align:'center',ls:1,alpha:0.8});
    // signed, bottom left
    const NX=76, NY=704;
    c.fillStyle='rgba(214,193,151,0.86)'; c.fillRect(NX,NY,268,142);
    c.strokeStyle=ink(0.55); c.lineWidth=1.2; c.strokeRect(NX,NY,268,142);
    T('Here is the gate, and here',NX+134,NY+38,15,{align:'center',alpha:0.6,style:'italic'});
    T('the way down. Nine circles,',NX+134,NY+60,15,{align:'center',alpha:0.6,style:'italic'});
    T('and the last one is ice.',NX+134,NY+82,15,{align:'center',alpha:0.6,style:'italic'});
    T('H. HEX',NX+134,NY+118,20,{align:'center',ls:5,alpha:0.8,style:'bold'});
    underTex.update();
  }
  const underM=mat('lib_underM');
  underM.diffuseTexture=underTex; underM.emissiveTexture=underTex;
  underM.emissiveColor=new BABYLON.Color3(0.86,0.80,0.68);
  underM.specularColor=new BABYLON.Color3(0.03,0.03,0.02);
  const mapPlane=BABYLON.MeshBuilder.CreatePlane('lib_underMap',{width:MAPW,height:MAPH},scene);
  mapPlane.position.set(MAPX,MAPY,MAPZ); mapPlane.rotation.y=Math.PI/2; mapPlane.material=underM;
  const mapWoodM=mat('lib_mapWoodM'); mapWoodM.diffuseColor=new BABYLON.Color3(0.17,0.11,0.06);
  mapWoodM.emissiveColor=new BABYLON.Color3(0.07,0.045,0.025);
  const fr=(n,w,h,dx,dy)=>{ const m=BABYLON.MeshBuilder.CreateBox(n,{width:0.09,height:h,depth:w},scene);
    m.position.set(MAPX+0.02,MAPY+dy,MAPZ+dx); m.material=mapWoodM; return m; };
  fr('lib_mapFrT',MAPW+0.24,0.13,0,MAPH/2+0.065);
  fr('lib_mapFrB',MAPW+0.24,0.13,0,-MAPH/2-0.065);
  const frV=(n,dz)=>{ const m=BABYLON.MeshBuilder.CreateBox(n,{width:0.09,height:MAPH+0.26,depth:0.13},scene);
    m.position.set(MAPX+0.02,MAPY,MAPZ+dz); m.material=mapWoodM; return m; };
  frV('lib_mapFrL',-MAPW/2-0.065); frV('lib_mapFrR',MAPW/2+0.065);
  const mapBrassM=mat('lib_mapBrassM'); mapBrassM.diffuseColor=new BABYLON.Color3(0.52,0.40,0.18);
  mapBrassM.emissiveColor=new BABYLON.Color3(0.16,0.12,0.05);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sy],i)=>{
    const st=BABYLON.MeshBuilder.CreateSphere('lib_mapStud'+i,{diameter:0.075,segments:8},scene);
    st.position.set(MAPX-0.02,MAPY+sy*(MAPH/2+0.065),MAPZ+sx*(MAPW/2+0.065));
    st.material=mapBrassM; st.scaling.x=0.5; st.isPickable=false;
  });
  const mapLight=new BABYLON.PointLight('lib_mapL',new BABYLON.Vector3(MAPX-1.5,MAPY+0.5,MAPZ),scene);
  mapLight.diffuse=new BABYLON.Color3(0.95,0.80,0.55); mapLight.intensity=0.85; mapLight.range=7;
  interactables.set('lib_underMap','underworld');
  ['lib_mapFrT','lib_mapFrB','lib_mapFrL','lib_mapFrR'].forEach(n=>interactables.set(n,'underworld'));


  // ── the books that never land ──────────────────────────────────────────────
  // Nine of them circling the room for as long as you are in it. Each one is two
  // boards hinged on the spine with fanned sheets between, so the covers open and
  // close like wings the whole time they are up.
  const flyPageM=mat('lib_flyPageM');
  flyPageM.diffuseColor=new BABYLON.Color3(0.86,0.80,0.66); flyPageM.specularColor=new BABYLON.Color3(0.06,0.05,0.04);
  const flyRnd=(()=>{let s=20261213;return()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296;};})();
  const flyBooks=[];
  for(let i=0;i<9;i++){
    const root=new BABYLON.TransformNode('lib_flyBook'+i,scene);
    const S=0.24+flyRnd()*0.07, HW=0.085+flyRnd()*0.02, TH=0.026+flyRnd()*0.012;
    const covM=shelfBookM[i%7];
    const spine=BABYLON.MeshBuilder.CreateBox('lib_flyBook'+i+'_spine',{width:0.02,height:S,depth:TH*1.5},scene);
    spine.position.set(0,0,-TH+TH*0.75); spine.material=covM; spine.parent=root; spine.isPickable=false;
    const halves=[];
    [-1,1].forEach(side=>{
      const hinge=new BABYLON.TransformNode('lib_flyBook'+i+'_h'+(side<0?'L':'R'),scene); hinge.parent=root;
      const cov=BABYLON.MeshBuilder.CreateBox('lib_flyBook'+i+'_c'+(side<0?'L':'R'),{width:HW,height:S,depth:0.007},scene);
      cov.position.set(side*HW/2,0,-TH); cov.material=covM; cov.parent=hinge; cov.isPickable=false;
      for(let s=0;s<2;s++){
        const pg=BABYLON.MeshBuilder.CreateBox('lib_flyBook'+i+'_p'+(side<0?'L':'R')+s,{width:HW*0.92,height:S*0.91,depth:TH*0.55},scene);
        pg.position.set(side*HW*0.48,0,-TH+0.013+s*0.009);
        pg.rotation.y=-side*0.05*(s+1);
        pg.material=flyPageM; pg.parent=hinge; pg.isPickable=false;
      }
      halves.push({hinge,side});
    });
    flyBooks.push({root,halves,
      rx:2.6+flyRnd()*2.6, rz:2.2+flyRnd()*2.0, cy:1.5+flyRnd()*1.6,
      sp:(0.14+flyRnd()*0.16)*(flyRnd()<0.5?-1:1), ph:flyRnd()*Math.PI*2,
      bank:0.2+flyRnd()*0.45, tumble:0.15+flyRnd()*0.35, flap:1.5+flyRnd()*1.3});
  }
  let ft=0;
  function flk(base,amp,sp,off){ return base+amp*(Math.sin(ft*sp+off)*0.5+Math.sin(ft*sp*2.3+off*1.7)*0.3+Math.sin(ft*sp*0.41+off*0.9)*0.2); }
  scene.registerBeforeRender(()=>{
    ft+=engine.getDeltaTime()*0.001;
    candleLight.intensity=flk(0.8,0.15,2.1,0);
    flyBooks.forEach(b=>{
      const t=ft*b.sp+b.ph;
      b.root.position.set(b.rx*Math.cos(t), b.cy+0.42*Math.sin(t*2+b.ph), b.rz*Math.sin(t));
      b.root.rotation.y=Math.atan2(-b.rx*Math.sin(t), b.rz*Math.cos(t));
      b.root.rotation.z=b.bank*Math.sin(t*1.7+b.ph);
      b.root.rotation.x=b.tumble*Math.sin(t*1.3+b.ph*1.7);
      const open=0.12+0.46+0.46*Math.sin(ft*b.flap+b.ph);
      b.halves.forEach(h=>{ h.hinge.rotation.y=-h.side*open; });
    });
    wisps.forEach((w,i)=>{ w.position.y+=Math.sin(ft*0.5+i*2)*0.003; w.material.emissiveColor=new BABYLON.Color3(flk(0.2,0.1,0.7+i,0),flk(0.5,0.15,0.5+i,1),flk(0.3,0.1,0.6+i,2)); });
  });

  interactables.set('lib_dc0','bookshelf'); interactables.set('lib_dc1','bookshelf');
  // the owl is mapped to its own card where the bird is built
  // the case itself is a target too, not only the dial and the trunk glass
  ['lib_ckBase','lib_ckHood','lib_ckSideL','lib_ckSideR','lib_ckPlinth'].forEach(n=>{
    const m=scene.getMeshByName(n); if(m){ m.isPickable=true; interactables.set(n,'clock'); }
  });
  interactables.set('lib_cage','clock'); interactables.set('lib_ckDial','clock');
  interactables.set('lib_broomHandle','broom'); interactables.set('lib_broomStraw','broom');

  // the entrance hall is a floor up — the stairs carry the name

  // ── SECRET PASSAGE — the whispering shelf ──────────────────────────────────
  // A bookshelf against the west wall hides a stairwell down to the basement.
  // Carrying the spellbook makes it swing open (openPassage below, core.js routes it).
  const SPx=-W/2+0.26, SPz=-4.6, SPw=2.2, SPh=2.7, SPd=0.34;
  const hingeZ=SPz-SPw/2;                                       // hinge at the south edge
  const pivot=new BABYLON.TransformNode('lib_shelfPivot',scene); pivot.position.set(SPx,0,hingeZ);
  const shWood=mat('lib_shWoodM'); shWood.diffuseColor=new BABYLON.Color3(0.16,0.09,0.05);
  const parts=[];
  const shelfPart=(name,opts,px,py,pz)=>{
    const m=BABYLON.MeshBuilder.CreateBox(name,opts,scene);
    // px/pz are offsets from the hinge; convert to world before parenting
    m.position.set(SPx+px,py,hingeZ+pz); m.material=shWood; parts.push(m); return m;
  };
  // carcass (relative to pivot: back at x=0, opening faces +x into the room)
  shelfPart('lib_ssBack',{width:SPd,height:SPh,depth:SPw},0,SPh/2,SPw/2);
  for(let r=0;r<4;r++) shelfPart('lib_ssBoard'+r,{width:SPd-0.06,height:0.05,depth:SPw-0.06},0.02,0.35+r*0.72,SPw/2);
  shelfPart('lib_ssTop',{width:SPd+0.04,height:0.08,depth:SPw+0.04},0,SPh+0.04,SPw/2);
  // named books — each a different dark colour, one gap where a book is missing
  const bookCols=[[0.25,0.08,0.06],[0.13,0.1,0.2],[0.1,0.17,0.1],[0.28,0.2,0.09],[0.18,0.12,0.16],[0.09,0.14,0.13]];
  for(let r=0;r<4;r++){ let z=0.12;
    while(z<SPw-0.12){ const bw=0.09+((r*7+Math.round(z*10))%3)*0.03, bh=0.5+((r*5+Math.round(z*13))%3)*0.06;
      if(!((r===2)&&(z>1.2)&&(z<1.7))){ // the gap where one book is missing
        const b=shelfPart('lib_ssBook'+r+'_'+Math.round(z*100),{width:0.22,height:bh,depth:bw},0.28,0.38+r*0.72+bh/2,z+bw/2);
        const bm=mat('lib_ssbm'+r+'_'+Math.round(z*100)); bm.diffuseColor=new BABYLON.Color3(...bookCols[(r+Math.round(z*10))%6]); b.material=bm;
      }
      z+=bw+0.02;
    }
  }
  parts.forEach(m=>{ m.setParent(pivot); interactables.set(m.name,'secretshelf'); });
  // the dark stairwell behind the shelf — visible once it swings open
  const holeM=mat('lib_holeM'); holeM.diffuseColor=new BABYLON.Color3(0.005,0.006,0.008); holeM.emissiveColor=new BABYLON.Color3(0.0,0.004,0.003); holeM.backFaceCulling=false;
  const hole=BABYLON.MeshBuilder.CreatePlane('passage_hole',{width:1.8,height:2.5},scene);
  hole.position.set(-W/2+0.03,1.3,SPz); hole.rotation.y=Math.PI/2; hole.material=holeM;
  interactables.set('passage_hole','passage_hole');
  const jambM=mat('lib_jambM'); jambM.diffuseColor=new BABYLON.Color3(0.2,0.19,0.17);
  [[-0.95,0],[0.95,0]].forEach(([jz],i)=>{ const j=BABYLON.MeshBuilder.CreateBox('lib_jamb'+i,{width:0.28,height:2.6,depth:0.16},scene); j.position.set(-W/2+0.14,1.32,SPz+jz); j.material=jambM; });
  for(let s=0;s<2;s++){ const st=BABYLON.MeshBuilder.CreateBox('lib_pstep'+s,{width:0.24,height:0.14,depth:1.7},scene); st.position.set(-W/2+0.32-s*0.12,0.52-s*0.2,SPz); st.material=jambM; }
  // passage glow — only once the shelf is open (builds open on revisit, too)
  let passageLight=null;
  const addPassageGlow=()=>{
    if(passageLight) return;
    passageLight=new BABYLON.PointLight('lib_pl',new BABYLON.Vector3(-W/2+0.6,1.0,SPz),scene);
    passageLight.diffuse=new BABYLON.Color3(0.15,0.45,0.3); passageLight.intensity=0.7; passageLight.range=7;
  };
  if(state.passageOpen){ pivot.rotation.y=1.05; addPassageGlow(); }

  // Called by core.js when the spellbook is carried and the shelf is clicked.
  window.openPassage=function(){
    if(state.passageOpen) return false;
    state.passageOpen=true;
    showToast('📓 The spellbook hums. The shelf swings open.');
    addPassageGlow();
    let t0=null;
    const anim=(ts)=>{
      const node=scene&&scene.getTransformNodeByName('lib_shelfPivot');
      if(!node){ return; }
      t0??=ts; const k=Math.min(1,(ts-t0)/1400); const e=1-Math.pow(1-k,3);
      node.rotation.y=1.05*e;
      if(k<1) requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
    return true;
  };

  // ── the book of names, open on the desk ─────────────────────────────────────
  const bnCoverM = mat('lib_bnCoverM'); bnCoverM.diffuseColor = new BABYLON.Color3(0.14,0.09,0.06);
  const bnPageM  = mat('lib_bnPageM');  bnPageM.diffuseColor  = new BABYLON.Color3(0.66,0.61,0.49);
  const bnCover = BABYLON.MeshBuilder.CreateBox('lib_namesCover', {width:0.46, height:0.05, depth:0.34}, scene);
  bnCover.position.set(2.70, 0.795, -2.00); bnCover.rotation.y = -0.24; bnCover.material = bnCoverM;
  for (const bsgn of [-1, 1]) {
    const pg = BABYLON.MeshBuilder.CreateBox('lib_namesPage' + bsgn, {width:0.21, height:0.02, depth:0.32}, scene);
    pg.position.set(2.70 + bsgn * 0.105, 0.822, -2.00); pg.rotation.y = -0.24; pg.rotation.z = bsgn * 0.10;
    pg.material = bnPageM;
    interactables.set('lib_namesPage' + bsgn, 'book_of_names');
  }
  interactables.set('lib_namesCover','book_of_names');
  // one of her cards, laid down on the desk and left face up
  makeTarotCard('lib_tarot', 3.16, 0.792, -1.74, 0.20, 'moon');

  // the switch by the door
  makeRoomSwitch('library', 1.70, 1.38, D/2 - 0.06, Math.PI);
}

// ─── BATHROOM ──────────────────────────────────────────────────────────────────
