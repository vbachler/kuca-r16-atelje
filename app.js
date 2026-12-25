import {Reflector} from 'three/addons/objects/Reflector.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const $=id=>document.getElementById(id),info=$('info'),scene=new T.Scene(),camera=new T.PerspectiveCamera(71,1,.035,220),r=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'}),el=r.domElement
document.body.append(el)
function size(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();r.setPixelRatio(Math.min(1.3,devicePixelRatio));r.setSize(innerWidth,innerHeight)}
size();onresize=size
scene.background=new T.Color(0xb9d8e9);scene.fog=new T.FogExp2(0xd0dfeb,.010)
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=.86
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.shadowMap.autoUpdate=false
const sun=new T.DirectionalLight(0xffebce,3.05)
sun.position.set(1.7,20,16);sun.target.position.set(2,1,1)
sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:.1,far:65});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.012;sun.shadow.bias=-.00015
scene.add(sun,sun.target,new T.HemisphereLight(0xfffaff,0xd7bda0,1.42))
const mirrors=new Reflector(mergeGeometries([-.312,.312].map(x=>new T.CircleGeometry(.2765,96).translate(x,0,0))),{color:0xe9e6df,textureWidth:1024,textureHeight:768,clipBias:.0001,multisample:0})
mirrors.rotation.y=Math.PI/2;mirrors.position.set(.3608,5.459,-1.355);scene.add(mirrors)
const lamps=[],emitters=new Map()
$('lum').oninput=e=>{r.toneMappingExposure=+e.target.value;dirty=true}
$('on').onclick=()=>{let on=$('on').classList.toggle('active');lamps.forEach(o=>o.visible=on);emitters.forEach((v,m)=>m.emissiveIntensity=on?v:0);dirty=true}
for(const [x,y,z,p] of [[7.71,8.48,-2.86,.88],[1.42,8.64,-4.5,1.88],[4.4,8.72,-4.64,1.33],[8.46,8.62,-4.74,1.43],[2.65,7.92,-1.62,.68],[1.82,6.12,-5.93,1.4],[5.43,6.14,-6.12,1.2],[8.46,6.1,-6,1.14],[5.35,6.04,-3.56,.94],[1.56,6.1,-3.41,.58],[2.28,6.04,-1.34,1.4],[8.33,3.4,-6.2,1.3],[8.46,3.35,-3.85,1.05],[5.16,3.4,-2.16,.85],[6.22,3.4,-3.5,.75],[8.33,3.43,-1.62,1.15],[.91,2.46,1.594,.65],[1.70,3.35,-2.18,1.5],[1.88,2.8,-6.17,.95],[4.64,2.64,-6.06,.53],[5.41,3.33,-6.17,1.85],[6.58,2.52,-6.1,.22]]){let lamp=new T.PointLight(0xffe6c6,p,4,1.8);lamp.position.set(x,y,z);lamps.push(lamp);scene.add(lamp)}
const choices={"Indukcija": [5.92, 2.89, -5.15, 4.62, 2.14, -6.06], "Kuhinja": [3.12, 2.6950000000000003, -6.04, 6.37, 2.385, -6.07], "Boravak": [3.43, 2.665, -4.02, 1.83, 2.215, -1.86], "Stol": [3.65, 2.725, -4.55, 1.7, 2.275, -6.2], "Prema vrtu": [2.9, 2.7, -4.83, 2.9, 2.41, 0.2], "Šank": [6.1, 2.755, -7.36, 2.48, 2.225, -5.71], "Terasa": [2.23, 2.7, 4.76, 2.4, 2.64, 0.38], "Zimski vrt": [2.87, 2.585, -0.98, 2.686, 2.173, 1.8], "Otok": [3.16, 2.705, -4.59, 5.4, 2.275, -6.16], "Kauč": [3.85, 2.5149999999999997, -1.61, 1.1, 1.915, -2.75], "Prijelaz": [3.55, 2.685, -5.39, 1.73, 2.105, -3.21], "Garaža": [9, 1.71, 12.63, 2.4, 2.95, 1.2], "Mlin": [-2.95, 1.1, 18.02, 2.4, 2.95, 1.2], "Monstera": [2.69, 2.65, -6.7, 0.7, 2.18, -7.25], "Belfast": [5.69, 2.65, -6.47, 6.51, 1.98, -6.815], "Lampa": [2.89, 2.49, 1.11, 0.89, 2.05, 1.19], "Fikus": [2.59, 2.58, -1.49, 0.67, 2.03, -0.52], "Diptih": [3.95, 2.61, -2.97, 4.92, 2.61, -4.07], "Panorama": [1.55, 2.49, -2.43, 4.4, 2.51, -2.135], "Limuni": [3.1, 2.62, -5.51, 3.49, 2.59, -7.76], "Klupa": [2.17, 2.67, 4.74, 0.51, 1.63, 3.51], "Vjetrobran": [8.434, 2.693, -7.625, 8.3, 2.355, -4.58], "Ulaz": [7.71, 2.545, -3.35, 8.32, 2.385, -5.1], "Hodnik": [7.48, 2.625, -3.75, 5.7, 2.346, -2.97], "Smočnica": [8.13, 2.875, -2.843, 8.24, 1.4849999999999999, -1.51], "WC": [5.304, 2.551, -3.88, 5.14, 2.16, -1.774], "Umivaonik": [5.02, 2.575, -1.55, 5.57, 2.295, -2.48], "Zalihe": [7.588, 2.5549999999999997, -2.127, 9.303, 2.175, -1.555], "Cipele": [8.951, 2.565, -5.51, 7.215, 2.355, -6.17], "Stube": [3.34, 2.475, -0.812, 6.33, 2.865, -0.79], "Thonet": [3.69, 2.5149999999999997, -4.816, 1.78, 1.975, -6.14], "Pletivo": [2.98, 2.241, -5.057, 2.398, 1.675, -5.593], "Klizna stijena": [2.86, 2.565, -3.8, 2.47, 2.3600000000000003, 1.03], "Limun": [3.084, 2.605, 0.636, 1.744, 2.145, 1.722], "Maslina": [2.48, 2.527, -0.29, 3.874, 2.15, 1.613], "Prema boravku": [2.88, 2.6550000000000002, 1.98, 2.23, 2.2199999999999998, -1.97], "Prag": [7.725, 2.62, -3.54, 7.81, 1.24, -2.56], "Glavna soba": [3.76, 5.385, -4.92, 1.35, 4.675, -6.27], "Manja soba": [5.66, 5.365, -4.52, 5.44, 4.785, -7.36], "Soba s balkonom": [8.58, 5.385, -4.066, 8.37, 4.725, -7.07], "Radni kut": [4.39, 5.225, -5.51, 6.32, 4.815, -7.35], "Hodnik na katu": [3.26, 5.385, -3.53, 7.87, 5.055, -3.6], "Podest": [6.63, 5.345, -3.83, 3.48, 5.125, -3.39], "Balkon": [7.46, 5.3549999999999995, -2.32, 8.66, 4.785, -1.17], "Izlaz na balkon": [8.82, 5.3549999999999995, -4.48, 7.89, 5.125, -2.1], "Niz stube": [6.53, 5.3149999999999995, -3.63, 6.41, 3.635, -1.21], "Garderoba": [1.66, 5.3549999999999995, -3.91, 1.48, 4.945, -1.43], "Pranje rublja": [2.177, 5.2299999999999995, -0.581, 2.291, 5.109, -2.218], "Kupaonica": [3.688, 5.375, -1.738, 1.386, 5.046, -1.244], "Tuš i WC": [2.029, 5.362, -1.642, 4.38, 5.122, -1.413], "Umivaonici": [1.775, 5.654999999999999, -1.195, 0.46, 5.027, -1.343], "Potkrovlje": [8.9, 8.165000000000001, -3.54, 3.6, 7.645, -5.04], "Kino": [4.59, 7.755, -6.6, 4.62, 8.055, -2.99], "Kauč za kino": [3.14, 8.095, -3.82, 4.61, 7.234999999999999, -6.36], "Gramofon": [4.28, 7.615, -4.61, 5.19, 7.075, -3.24], "Police": [5.21, 8.131, -3.795, 7.136, 7.739, -5.18], "Računalo": [8.07, 8.275, -3.41, 8.49, 7.365, -5.47], "Pod kosinom": [4.61, 8.040000000000001, -5.065, 6.68, 7.366, -6.97], "Keramika": [2.68, 8.075000000000001, -5.02, 0.65, 7.5649999999999995, -4.82], "Kolo": [2.17, 8.112, -3.54, 1.84, 7.515, -5.72], "Otvor stuba": [5.97, 8.165000000000001, -4.14, 6.49, 6.845, -1.79], "Crna ploča": [7.68, 8.01, -4.42, 7.62, 7.955, -2.69], "Bez platna": [4.59, 7.755, -6.6, 4.62, 8.055, -2.99], "Stolac": [9.42, 7.8999999999999995, -3.868, 8.49, 7.234999999999999, -5.28], "Puzavica": [9.35, 8.265, -3.825, 7.28, 8.565, -4.14], "Tikovina": [6.26, 7.965, -3.57, 6.18, 5.7749999999999995, -1.53], "Sa stubišta": [5.18, 5.345, -3.21, 5.49, 4.995, -1.11], "Stalaža": [5.85, 7.93, -4.52, 2.12, 7.701, -5.16], "Niša": [4.54, 7.99, -4.125, 3.139, 7.635, -5.122], "Sušilo": [1.635, 8.015, -4.375, 1.678, 7.375, -6.55], "Iz ateljea": [2.54, 8.033, -6.27, 1.72, 7.385, -4.42]}
let yaw=0,pitch=0,walk=0,offset=0,dirty=true,keys={},trees=[],ground=[]
const pos=camera.position,buttons=[]
const moving19=[]
let closed19=0,goal19=0
function shift19(t){closed19=t;for(const [o,x,d] of moving19)o.position.x=x+t*d;dirty=true;if(t===goal19)r.shadowMap.needsUpdate=true}
function set19(t){goal19=t;$('slider19').textContent=t?'Otvori stijenu':'Zatvori stijenu'}
$('slider19').onclick=()=>{stop();set19(1-goal19)}
const screenParts=[];let raised=0,desired=0
$('attic').onclick=()=>visit20('Potkrovlje')
$('screen').onclick=()=>{desired=1-desired;$('screen').textContent=desired?'Spusti platno':'Podigni platno'}
function project21(dt){
 if(raised===desired)return
 raised=desired>raised?Math.min(1,raised+dt*.54):Math.max(0,raised-dt*.54)
 for(const [o,y,scale] of screenParts){o.position.y=y+(9.215-y)*raised;o.scale.y=scale*(o.name.includes('Uteg')?1:1-.999*raised)}
 dirty=true;if(raised===desired)r.shadowMap.needsUpdate=true
}
let atticRoute=false,level20=0,trip=0,progress20=0
function levelTo(k){
 level20=k;$('upper').hidden=k!==1;$('loft').hidden=k!==2;$('toAttic').hidden=!k;$('stairs').hidden=k===2
 $('attic').classList.toggle('active',k===2);$('toAttic').textContent=trip?'Ⅱ Stani':k===2?'↓ Na kat':'↑ Na tavan';$('lower').hidden=!!k;$('up').classList.toggle('active',k===1);$('down').classList.toggle('active',!k)
 $('stairs').textContent=trip?'Ⅱ Stani':k?'↓ Siđi':'↑ Popni se'
}
function visit20(key){jump(Object.keys(choices).indexOf(key))}
$('up').onclick=()=>visit20('Glavna soba')
$('down').onclick=()=>visit20('Klizna stijena')
function jump(i){stop();setScreen22(Object.keys(choices)[i]);let [x,y,z,a,b,c]=Object.values(choices)[i];levelTo(y>7?2:y>4?1:0);pos.set(x,y,z);yaw=Math.atan2(a-x,c-z);pitch=Math.atan2(b-y,Math.hypot(a-x,c-z));offset=0;dirty=true;buttons[i].className='active'}
function stop(){if(trip){trip=0;levelTo(level20)}walk=0;$('go').textContent='▶ Prošetaj';buttons.forEach(b=>b.className='')}
Object.keys(choices).forEach((name,i)=>{const a=document.createElement('button');buttons.push(a);a.textContent=name;a.onclick=()=>jump(i);$(choices[name][1]>7?'loftViews':choices[name][1]>4?'upper':'views').append(a)})
$('go').onclick=()=>{if(walk)return stop();set19(0);jump(4);walk=1;$('go').textContent='Ⅱ Zaustavi'}
$('tree').onclick=()=>{const v=$('tree').classList.toggle('active');trees.forEach(o=>o.visible=v);dirty=r.shadowMap.needsUpdate=true}
onkeydown=e=>{if($('album').open)return;let k=e.key.toLowerCase();if(level20 && /^[0-9]$/.test(k))return document.getElementById(level20===2?'loftViews':'upper').children[(Number(k)+9)%10]?.click();if(k==='0')return jump(9);if(+k>0&&+k<=9)return jump(+k-1);keys[k]=true;if(walk)stop()}
onkeyup=e=>keys[e.key.toLowerCase()]=false;onblur=()=>keys={}
document.querySelectorAll('[data-k]').forEach(a=>{a.onpointerdown=e=>{stop();a.setPointerCapture(e.pointerId);keys[a.dataset.k]=true};a.onlostpointercapture=()=>keys[a.dataset.k]=false})
el.onpointerdown=e=>{stop();el.setPointerCapture(e.pointerId)}
el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId)){yaw-=e.movementX*.004;pitch=T.MathUtils.clamp(pitch-e.movementY*.004,-1.5,1.5);dirty=true}}
const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0),0,20)
function stairHeight(x,y){
 if(x<5.85)return 1.135+Math.max(0,x-4.08)*.603
 if(y<1.26)return Math.min(2.84,2.202+Math.atan2(y-1.26,x-5.85)*.354+.555)
 return Math.min(3.886,2.757+(y-1.26)*.644)
}
function floor(x,z){
 const y=-z
 if(level20 && x>4.81 && x<6.78 && y>.3 && y<2.921 && (atticRoute||level20===2||x<5.78)){
  atticRoute=true
  if(y<1.26)return 5.176
  if(x<5.81){if(y>2.65&&level20!==1)levelTo(1);return 5.176-(y-1.26)*.78}
  if(y>2.62&&level20!==2)levelTo(2)
  return 5.176+(y-1.26)*.897
 }
 if(y>=2.921)atticRoute=false
 if(level20===2)return 6.661
 if((x>=4.08&&x<6.78&&y>.3&&y<1.26&&(!level20||x>5.85))||(x>5.85&&x<6.78&&y>=1.26&&y<3.01)){
 let height=stairHeight(x,y)
 if(height<2.38&&level20)levelTo(0)
 if(height>3.64&&!level20)levelTo(1)
 return height
 }
 if(level20)return 3.886
if(x>0&&x<9.94&&z>=-8.06&&z<0||x>0&&x<5.6&&z>=0&&z<5)return 1.115
 ray.ray.origin.set(x,1.47,z);return ray.intersectObjects(ground,false)[0]?.point.y??.05}
const route21=new T.CatmullRomCurve3([[5.24,3.76],[5.29,3.06],[5.29,1.66],[5.31,1.03],[5.64,.8],[6.02,.823],[6.31,1.06],[6.31,2.13],[6.31,3.47],[6.14,4.145],[5.57,4.54]].map(([x,y])=>new T.Vector3(x,0,-y)))
let activeRoute
$('toAttic').onclick=()=>{if(trip)return stop();stop();offset=0;activeRoute=route21;trip=level20===2?-1:1;progress20=trip>0?0:1;levelTo(level20)}
const route20=new T.CatmullRomCurve3([[3.28,.808],[4.24,.81],[5.41,.81],[5.94,.76],[6.26,.91],[6.36,1.37],[6.36,2.41],[6.34,3.21],[6.04,3.49],[5.26,3.51]].map(([x,y])=>new T.Vector3(x,0,-y)))
$('stairs').onclick=()=>{if(trip)return stop();stop();offset=0;activeRoute=route20;trip=level20?-1:1;progress20=trip>0?0:1;$('stairs').textContent='Ⅱ Stani'}
function climb20(dt){
 progress20=Math.max(0,Math.min(1,progress20+dt*trip/9))
 const u=progress20,p=activeRoute.getPointAt(u),a=activeRoute.getTangentAt(u).multiplyScalar(trip)
 pos.copy(p);if(activeRoute===route21)atticRoute=true;pos.y=floor(p.x,p.z)+(activeRoute===route21?1.46:1.58);yaw=Math.atan2(a.x,a.z);pitch=trip>0?.08:-.46;dirty=true
 if((trip>0&&u===1)||(trip<0&&u===0))stop()
}
let last=0
function frame(t){let dt=Math.min(.09,(t-last)/1000);last=t
project21(dt);if(closed19!==goal19)shift19(goal19>closed19?Math.min(goal19,closed19+dt*.65):Math.max(goal19,closed19-dt*.65))
let v=dt*(keys.shift?4.5:1.55),f=(!!(keys.w||keys.arrowup)-!!(keys.s||keys.arrowdown))*v,h=(!!(keys.d||keys.arrowright)-!!(keys.a||keys.arrowleft))*v,u=(!!keys.e-!!keys.q)*v
if(trip)climb20(dt);if(walk){pos.z+=dt*.94;dirty=true;if(pos.z>=4.07)stop()}
if(f||h||u){stop();pos.x+=Math.sin(yaw)*f-Math.cos(yaw)*h;pos.z+=Math.cos(yaw)*f+Math.sin(yaw)*h;offset+=u;pos.y=T.MathUtils.lerp(pos.y,floor(pos.x,pos.z)+1.58+offset,1-Math.exp(-dt*12));dirty=true}
if(dirty){mirrors.visible=pos.y>3.9&&pos.y<6.56&&pos.x<4.8&&pos.z>-3.2&&pos.z<0;camera.rotation.set(pitch,Math.PI+yaw,0,'YXZ');let a=(225.79-yaw*180/Math.PI)%360;a=(a+360)%360;$('az').textContent=['S','SI','I','JI','J','JZ','Z','SZ'][Math.round(a/45)%8]+' '+Math.round(a)%360+'°';r.render(scene,camera);dirty=false}
requestAnimationFrame(frame)}
onresize=()=>{size();dirty=true}
const facades=new Set(),pal={Zob:0xccab83,Glina:0xab725b,Oker:0xb9915f}
function paint(k){
 facades.forEach(m=>m.color.setHex(pal[k]))
 document.querySelectorAll('[data-tone]').forEach(b=>b.classList.toggle('active',b.dataset.tone===k))
 dirty=true
}
document.querySelectorAll('[data-tone]').forEach(b=>b.onclick=()=>paint(b.dataset.tone))
async function load(){
let data=new Uint8Array(window.total),at=0

let next=0,done=0
async function worker(){
 while(next<window.parts){
 const i=next++,off=i*6291456
 for(let retry=0;;retry++){
 try{
 const res=await fetch('data/'+i+'.bin',{cache:retry?'reload':'default'})
 if(!res.ok)throw Error(res.status)
 const bytes=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 if(bytes.byteLength!==Math.min(6291456,data.length-off))throw Error('Nepotpun model')
 data.set(new Uint8Array(bytes),off)
 info.textContent='Učitavam imanje · '+Math.floor(100*++done/window.parts)+' %'
 break
 }catch(e){if(retry===3)throw e;await new Promise(r=>setTimeout(r,700*(retry+1)))}
 }
 }
}
await Promise.all(Array.from({length:5},worker))
at=data.length
info.textContent='Pripremam materijale i sjene…'
$('glb24').onclick=async()=>{
 try {
 if(!window.showSaveFilePicker) return alert('Za spremanje modela otvori šetnju u Chromeu ili Edgeu.')
 const f=await window.showSaveFilePicker({suggestedName:'Mediteran25.glb',types:[{description:'3D model',accept:{'model/gltf-binary':['.glb']}}]})
 const w=await f.createWritable();$('glb24').disabled=true
 for(let i=0;i<data.length;i+=4194304)await w.write(data.subarray(i,i+4194304))
 await w.close();$('glb24').textContent='GLB spremljen'
 }catch(e){if(e.name!=='AbortError')alert(e.message)}finally{$('glb24').disabled=false}
}
const gl=await new GLTFLoader().parseAsync(data.buffer,'');scene.add(gl.scene)
gl.scene.traverse(o=>{if(o.isLight)o.visible=false;if(o.name.includes('Film21'))screenParts.push([o,o.position.y,o.scale.y]);if(o.name.startsWith('Vrt19Klizi'))moving19.push([o,o.position.x,o.name.startsWith('Vrt19KliziA')?1.027:1.99]);if(o.name.match(/^Park(Lipa|Listanje)/))trees.push(o);if(!o.isMesh)return
const m=o.material
if(m.name==='Paleta18')facades.add(m)
if(m.name==='glass'||m.name==='bath glass'||m.name.includes('Vjetrobran staklo'))m.depthWrite=false;
if(m.name.includes('Optimyst')){m.depthWrite=false;m.transparent=true}
if(m.name.startsWith('E_prozirno')){m.opacity=.045;m.depthWrite=false}
if(m.emissiveIntensity&&m.emissive?.getHex()&&!emitters.has(m)){m.emissiveIntensity=Math.min(.85,m.emissiveIntensity);emitters.set(m,m.emissiveIntensity)}
o.receiveShadow=true;o.castShadow=!o.material.transparent
if(/^(Vrt_Trava|Park37_Vrt_(Put|Trava)|Azuro_|Kamen_143|Terrace_)/.test(o.name))ground.push(o)})
lamps.forEach(o=>o.visible=$('on').classList.contains('active'));paint(document.querySelector('[data-tone].active').dataset.tone);visit20('Potkrovlje');r.shadowMap.needsUpdate=true;frame(0);info.remove()}
load().catch(e=>{info.textContent='Učitavanje nije uspjelo · '+e;console.error(e)})







// Album R16
const albumData=[["Tavan", "Tavan", "Potkrovlje", "Pogled od balkona prema ateljeu i policama uz dimnjak.", [[8.9, 3.54, 7.03], [3.6, 5.04, 6.51], 19]], ["Tavan", "Kino", "Kino", "Platno se podiže u stropnu kasetu ispred stubišne ograde.", [[4.59, 6.6, 6.62], [4.62, 2.99, 6.92], 22]], ["Tavan", "Sofa", "Kauč za kino", "Kutak za film i glazbu pod kosinom krova.", [[3.14, 3.82, 6.96], [4.61, 6.36, 6.1], 22]], ["Tavan", "Gramofon", "Gramofon", "Crni iveral, ploča od tikovine, gramofon, uvučeno kompaktno pojačalo i otvorene pregrade za vinile.", [[4.28, 4.61, 6.48], [5.19, 3.24, 5.94], 32]], ["Tavan", "Dimnjak", "Police", "Bijelo obojeni knauf prati dimnjak, s hrastovom oblogom unutar niša.", [[5.21, 3.795, 6.996], [7.136, 5.18, 6.604], 21]], ["Tavan", "Radna", "Računalo", "Stol između dimnjaka i balkona, uz police i dva ladičara.", [[8.07, 3.41, 7.14], [8.49, 5.47, 6.23], 19]], ["Tavan", "Ormar", "Pod kosinom", "Ormar prati nagib krova iza dimnjaka.", [[4.61, 5.065, 6.905], [6.68, 6.97, 6.231], 17]], ["Tavan", "Keramika", "Keramika", "Radna ploha uz prirodno svjetlo na strani stare kuće.", [[2.68, 5.02, 6.94], [0.65, 4.82, 6.43], 18]], ["Tavan", "Atelier", "Kolo", "Kolo i police za sušenje na perivoj podlozi.", [[2.17, 3.54, 6.977], [1.84, 5.72, 6.38], 18]], ["Tavan", "StubeT", "Otvor stuba", "Drvena vratanca otvorena su prema potkrovlju.", [[5.97, 4.14, 7.03], [6.49, 1.79, 5.71], 18]], ["Tavan", "Ploca", "Crna ploča", "Okvir od bagrema s rasvjetom iznad radijatora.", [[7.68, 4.42, 6.875], [7.62, 2.69, 6.82], 19]], ["Tavan", "Otvoreno", "Bez platna", "Pogled na stubište i vrata s podignutim platnom.", [[4.59, 6.6, 6.62], [4.62, 2.99, 6.92], 22]], ["Tavan", "Stolac", "Stolac", "Maslinasta tkanina, grafitna školjka i niski tkani tepih.", [[9.42, 3.868, 6.765], [8.49, 5.28, 6.1], 26]], ["Tavan", "Penjacica", "Puzavica", "Potos na gredi između stola i crne ploče.", [[9.35, 3.825, 7.13], [7.28, 4.14, 7.43], 19]], ["Tavan", "Tik", "Tikovina", "Tamna gazišta i svijetla čela na stubištu prema tavanu.", [[6.26, 3.57, 6.83], [6.18, 1.53, 4.64], 19]], ["Tavan", "Podest24", "Sa stubišta", "Pogled s prvog kata prema međupodestu.", [[5.18, 3.21, 4.21], [5.49, 1.11, 3.86], 20]], ["Tavan", "Pregrada25", "Stalaža", "Pogled iz sredine tavana prema ateljeu.", [[5.85, 4.52, 6.795], [2.12, 5.16, 6.566], 25]], ["Tavan", "Nisa25", "Niša", "Dvostrana pregrada s izloženom keramikom.", [[4.54, 4.125, 6.855], [3.139, 5.122, 6.5], 29]], ["Tavan", "Susilo25", "Sušilo", "Daske za sušenje i zatvorena pohrana pod kosinom.", [[1.635, 4.375, 6.88], [1.678, 6.55, 6.24], 24]], ["Tavan", "Kut25", "Iz ateljea", "Pogled od sušila prema prozoru i stolu.", [[2.54, 6.27, 6.898], [1.72, 4.42, 6.25], 19]], ["Prvi kat", "Soba1", "Glavna soba", "Uzglavlje, visilice i klupa uz podnožje kreveta.", [[3.76, 4.92, 4.25], [1.35, 6.27, 3.54], 20]], ["Prvi kat", "Soba2", "Soba s plavim prekrivačem", "Ležaj uz zid i radni kut uz prozor.", [[5.66, 4.52, 4.23], [5.44, 7.36, 3.65], 19]], ["Prvi kat", "Soba3", "Soba s balkonom", "Topla terakota povezuje prekrivač s grafikom na zidu.", [[8.58, 4.066, 4.25], [8.37, 7.07, 3.59], 20]], ["Prvi kat", "Pisaci", "Radni kut", "Radna ploha, police i ladice u manjoj sobi.", [[4.39, 5.51, 4.09], [6.32, 7.35, 3.68], 21]], ["Prvi kat", "HodnikKat", "Hodnik", "Pogled od kupaonice prema sobi s balkonom.", [[3.26, 3.53, 4.25], [7.87, 3.6, 3.92], 18]], ["Prvi kat", "Podest", "Podest", "Pogled prema kupaonici i ulazima u sobe.", [[6.63, 3.83, 4.21], [3.48, 3.39, 3.99], 17]], ["Prvi kat", "Balkon", "Balkon", "Klupa s jastucima, niski stol i paravan od jasmina.", [[7.46, 2.32, 4.22], [8.66, 1.17, 3.65], 16]], ["Prvi kat", "PremaBalkonu", "Izlaz na balkon", "Panti sobnih vrata premješteni su na drugi dovratnik. Izlaz na balkon ostaje slobodan.", [[8.82, 4.48, 4.22], [7.89, 2.1, 3.99], 17]], ["Prvi kat", "Dolje", "Niz stube", "Zavoj prema dnevnom boravku i drveni rukohvat.", [[6.53, 3.63, 4.18], [6.41, 1.21, 2.5], 17]], ["Prvi kat", "Garderoba", "Garderoba", "Prolaz između ormara prema kupaonici.", [[1.66, 3.91, 4.22], [1.48, 1.43, 3.81], 17]], ["Prvi kat", "Pranje", "Pranje rublja", "Perilica i sušilica jedna iznad druge, uz police i košare.", [[2.177, 0.581, 4.095], [2.291, 2.218, 3.974], 15]], ["Prvi kat", "Kupaonica", "Kupaonica", "Kada uz prozor i dva umivaonika na zajedničkom ormariću.", [[3.688, 1.738, 4.24], [1.386, 1.244, 3.911], 16]], ["Prvi kat", "Tus", "Tuš i WC", "Staklena stijena tuša i ugradbeni vodokotlić.", [[2.029, 1.642, 4.227], [4.38, 1.413, 3.987], 17]], ["Prvi kat", "Umivaonici", "Umivaonici", "Zidne slavine s brončanom završnom obradom i okrugla ogledala.", [[1.775, 1.195, 4.52], [0.46, 1.343, 3.892], 16]], ["Zimski vrt", "VrtPogled", "Pogled iz boravka", "Oba krila klize prema staroj kući. Kad su složena uz fiksno polje, ostaje 199 cm prolaza.", [[2.86, 3.8, 1.43], [2.47, -1.03, 1.225], 22]], ["Zimski vrt", "Zatvoreno", "Zatvorena stijena", "Fiksno polje široko je 110 cm. Dva pomična krila širine 107,4 cm preklapaju se s idućim poljem po 4,4 cm.", [[2.86, 3.8, 1.43], [2.47, -1.03, 1.225], 22]], ["Zimski vrt", "Bilje", "Limun i maslina", "Krošnje uokviruju pogled prema lipi. Sredina ostaje slobodna za izlazak na terasu.", [[2.87, 0.98, 1.45], [2.686, -1.8, 1.038], 21]], ["Zimski vrt", "Limun", "Limun", "Limun u svijetloj posudi uz sjedalo i podnu svjetiljku.", [[3.084, -0.636, 1.47], [1.744, -1.722, 1.01], 27]], ["Zimski vrt", "Maslina", "Maslina", "Maslina s uskim srebrnozelenim listovima u posudi od terakote.", [[2.48, 0.29, 1.392], [3.874, -1.613, 1.015], 24]], ["Zimski vrt", "Povratak", "Prema boravku", "Pogled iz zimskog vrta na otvoreni prolaz i složena krila.", [[2.88, -1.98, 1.52], [2.23, 1.97, 1.085], 18]], ["Smočnica", "Smocnica", "Smočnica od zida do zida", "Kratka umjetna trava pokriva pod do rubova prostorije, uključujući prostor ispod polica i škrinje.", [[8.13, 2.843, 1.74], [8.24, 1.51, 0.35], 16]], ["Smočnica", "Ostava25", "Smočnica", "Police i škrinja uz prolaz.", [[7.94, 3.062, 1.5], [8.25, 1.15, 1.071], 17]], ["Mediteran", "Dvoriste", "Dvorište", "Kuća uz mlin", [[-5.914, -8.25, 1.54], [3.7, 0.3, 2.66], 27]], ["Mediteran", "Kuca", "Balkoni", "Kuća uz mlin", [[14.46, -5.83, 2.13], [5.8, 1.728, 2.996], 23]], ["Mediteran", "Terasa", "Terasa", "Kuća uz mlin", [[0.9, -4.23, 1.49], [4.36, -2.16, 1.18], 19]], ["Mediteran", "Stol", "Blagovaonica", "Kuća uz mlin", [[5.87, 7.29, 1.47], [1.977, 6.11, 1.09], 24]], ["Mediteran", "Zob", "Kuhinja", "Kuća uz mlin", [[3.12, 6.04, 1.56], [6.37, 6.07, 1.25], 24]], ["Mediteran", "Kauc", "Dnevni boravak", "Kuća uz mlin", [[3.85, 1.61, 1.38], [1.1, 2.75, 0.78], 22]], ["Mediteran", "Ulaz", "Ulaz", "Kuća uz mlin", [[8.434, 7.625, 1.558], [8.3, 4.58, 1.22], 18]], ["Mediteran", "WC", "Mali WC", "Kuća uz mlin", [[5.304, 3.88, 1.416], [5.14, 1.774, 1.025], 19]], ["Mediteran", "KupaonicaT", "Umivaonik pod kosinom", "Tavanska kupaonica", [[1.99, 1.53, 6.81], [0.81, 2.16, 6.48], 16]], ["Mediteran", "KupT", "WC pod kosinom", "Tavanska kupaonica", [[3.23, 1.57, 6.64], [4.49, 2.28, 5.97], 17]], ["Mediteran", "Lipa", "Pod lipom", "Kuća uz mlin", [[1.128, -5.45, 1.47], [3.8, 0.31, 2.43], 21]], ["Mediteran", "Procelje", "Ulazno pročelje", "Kuća uz mlin", [[11.87, 14.861, 2.45], [5.76, 5.61, 3.25], 23]], ["Mediteran", "Pregrada", "Vjetrobran", "Kuća uz mlin", [[7.71, 3.35, 1.41], [8.32, 5.1, 1.25], 18]], ["Mediteran", "Stube", "Stubište", "Kuća uz mlin", [[3.34, 0.812, 1.34], [6.33, 0.79, 1.73], 19]], ["Mediteran", "Spremiste", "Spremište", "Kuća uz mlin", [[5.48, 3.923, 1.425], [6.455, 2.973, 1.204], 16]], ["Mediteran", "Vrata", "Hodnik", "Kuća uz mlin", [[7.8, 3.98, 1.49], [5.22, 2.86, 1.16], 19]], ["Mediteran", "Thonet", "Uz stol", "Kuća uz mlin", [[3.69, 4.816, 1.38], [1.78, 6.14, 0.84], 17]]]
let slide=0
function showPhoto(i){
 slide=(i+albumData.length)%albumData.length
 const [group,id,title,note]=albumData[slide]
 $('counter').textContent=String(slide+1).padStart(2,'0')+' / '+albumData.length+'    ·    '+group
 $('shot').src='renderi/'+id+'.jpg';$('shot').alt=title
 $('caption').textContent=title;$('details').textContent=note
}
$('albumBtn').onclick=()=>{stop();keys={};showPhoto(slide);$('album').showModal()}
$('leave').onclick=()=>$('album').close()
$('next').onclick=()=>showPhoto(slide+1);$('prev').onclick=()=>showPhoto(slide-1)
$('album').onkeydown=e=>{if(e.key=='ArrowLeft')showPhoto(slide-1);if(e.key=='ArrowRight')showPhoto(slide+1)}
$('place').onclick=()=>{
 $('album').close();stop();set19(albumData[slide][1]==='Zatvoreno'?1:0);shift19(goal19)
 setScreen22(albumData[slide][2]);const [[x,y,z],[a,b,c]]=albumData[slide][4]
 levelTo(z>5?2:z>3?1:0);pos.set(x,1.135+z,-y);yaw=Math.atan2(a-x,y-b);pitch=Math.atan2(c-z,Math.hypot(a-x,y-b))
 offset=z-(level20===2?7.105:level20?4.331:1.56);dirty=true
}

window.addEventListener("keydown",ev=>{
 if(ev.code==="KeyH"&&!ev.repeat&&!ev.ctrlKey&&!ev.metaKey&&!ev.altKey&&!document.querySelector("dialog[open]")){
 const panel=document.querySelector("footer");panel.style.display=panel.style.display==="none"?"":"none"
 }
})

function setScreen22(key){
 if((key==='Bez platna'&&desired===0)||(key==='Kino'&&desired===1))$('screen').click()
}
