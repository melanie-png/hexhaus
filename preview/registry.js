// ─── ROOM REGISTRY ───────────────────────────────────────────────────────────
const ROOMS = {
  woods:    { name:'The Woods',              build:buildWoods,           camPos:[0,1.7,-34],   camYaw:0 },
  exterior: { name:'The Approach',           build:buildExterior,        camPos:[0,1.7,-9],    camYaw:0 },
  entrance: { name:'The Entrance Hall',    build:buildEntranceHall,    camPos:[0,1.7,0],     camYaw:Math.PI, walk:{x0:-8.3,x1:8.3,z0:-5.3,z1:5.3, block:[{x0:7.0,x1:9.0,z0:1.2,z1:4.8}],candles:11,webs:14} },
  living:   { name:'The Living Room',       build:buildLivingRoom,      camPos:[0,1.7,0],     camYaw:Math.PI, walk:{x0:-7.3,x1:7.3,z0:-5.3,z1:5.3,candles:8,webs:12} },
  kitchen:  { name:'The Kitchen',          build:buildKitchen,         camPos:[0,1.7,0],     camYaw:Math.PI, walk:{x0:-6.3,x1:6.3,z0:-5.3,z1:5.3,candles:8,webs:10} },
  landing:  { name:'The Landing',            build:buildLanding,         camPos:[-3.8,1.7,-1.5], camYaw:0, walk:{x0:-5.8,x1:5.8,z0:-3.8,z1:3.8, block:[{x0:-5.05,x1:-2.5,z0:-4.5,z1:-2.1}],candles:5,webs:8} },
  library:  { name:'The Library',           build:buildLibrary,        camPos:[0,1.7,0],     camYaw:Math.PI, walk:{x0:-7.3,x1:7.3,z0:-6.3,z1:6.3,candles:9,webs:12} },
  bedroom:  { name:"Helga's Bedroom",        build:buildBedroom,         camPos:[0,1.7,0],     camYaw:Math.PI, walk:{x0:-2.3,x1:2.3,z0:-2.3,z1:2.3, block:[{x0:-0.85,x1:0.85,z0:-3.0,z1:-1.55},{x0:2.0,x1:3.0,z0:1.3,z1:2.5},{x0:-2.1,x1:-1.1,z0:0.6,z1:1.5}],candles:3,webs:6} },
  bathroom: { name:'The Bathroom',          build:buildBathroom,        camPos:[0,1.7,0],     camYaw:Math.PI, walk:{x0:-2.3,x1:2.3,z0:-1.8,z1:1.8,candles:4,webs:5} },
  pantry:   { name:'The Pantry',            build:buildPantry,          camPos:[0,1.7,0],     camYaw:Math.PI, walk:{x0:-4.3,x1:4.3,z0:-3.3,z1:3.3,candles:5,webs:7} },
  basement: { name:'The Basement',          build:buildBasement,        camPos:[0,1.7,0],     camYaw:Math.PI, walk:{x0:-6.3,x1:6.3,z0:-5.3,z1:5.3, block:[{x0:-0.88,x1:0.88,z0:-3.48,z1:-1.72}],candles:7,webs:10} },
  attic:    { name:'The Attic',             build:buildAttic,           camPos:[0,1.7,1.1],   camYaw:Math.PI, walk:{x0:-4.3,x1:4.3,z0:-3.3,z1:3.3,dim:1,block:[{x0:-1.05,x1:1.05,z0:1.15,z1:3.4}],salt:{x0:-1.15,x1:1.15,z:0.75,hold:1.1},candles:false,webs:8} },
};
