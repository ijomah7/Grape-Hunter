const T=THREE,$=s=>document.getElementById(s),scene=new T.Scene,cam=new T.PerspectiveCamera(60,1,.07,150),renderer=new T.WebGLRenderer({antialias:true})
document.body.append(renderer.domElement)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(1.4,devicePixelRatio));renderer.setSize(innerWidth,innerHeight)}
onresize()
scene.background=new T.Color(0xffedbc);scene.fog=new T.FogExp2(0x98bdaa,.034)
scene.add(new T.HemisphereLight(0xfff6df,0x8aa9a6,1.45))
const sun=new T.DirectionalLight(0xffdc97,3);sun.position.set(-16,27,-20);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-35,right:35,top:35,bottom:-35,far:100});sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;scene.add(sun)
const V=T.Vector3,pi=Math.PI,{sin,cos,min,max,hypot}=Math
let seed=91
const rand=()=> (seed=seed*16807%2147483647)/2147483647
function actor(name,x,z,size=1){
 let g=new T.Group;g.position.set(x,0,z);g.scale.setScalar(size);scene.add(g)
 for(let [key,parts] of Object.entries(models[name])){
 let pos=[],colors=[],pivot=key.startsWith('arm')?1.5:key.startsWith('leg')?.68:0
 for(let [hex,v,idx] of parts){let c=new T.Color('#'+hex)
 for(let i of idx.reverse()){pos.push(v[i*3],v[i*3+1]-pivot,-v[i*3+2]);colors.push(c.r,c.g,c.b)}}
 let geo=new T.BufferGeometry;geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.scale(1,1,1);geo.computeVertexNormals()
 let m=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}));m.position.y=pivot;m.name=key;m.castShadow=true;g.add(m)}
 return g
}
const hero=actor('Loogan',0,19),p=hero.position,blocks=[],vines=[],batches={},dummy=new T.Object3D
const shapes=[new T.BoxGeometry(2,2,2),new T.IcosahedronGeometry(1,0),new T.CylinderGeometry(.71,1,2,9),new T.ConeGeometry(1,2,5)]
function put(k,c,x,y,z,w,h,d,rz=0,ry=0){dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(0,ry,rz);dummy.updateMatrix();(batches[k]??=[]).push([dummy.matrix.clone(),new T.Color(c)])}
function wall(x,z,w,h,d){blocks.push({x,z,w,h,d})}
put(0,0x526535,0,-.22,0,80,.2,80)
for(let i=0;i<6200;i++){
 let x=rand()*64-32,z=rand()*64-32,path=Math.abs(x-2*sin(z*.32))<3
 if(i%3===0)put(1,path?0xa18959:rand()<.5?0x5c7536:0x465f36,x,-.05,z,.4+rand(),.07,.9)
 if(!path)put(3,rand()<.5?0x9ba941:0x497d39,x,.09,z,.06,.1+rand()*.28,.08,rand()-.5)
}
for(let i=0;i<280;i++){
 let x=rand()*86-43,z=rand()*86-43
 if(Math.abs(x)<8&&Math.abs(z)<26||Math.abs(x)<22&&Math.abs(z)<22&&rand()<.84)continue
 let r=.35+rand()*.65,h=6+rand()*10
 put(2,0x50382a,x,h/2,z,r,h/2,r);wall(x,z,r*.77,h,r*.77)
 for(let j=0;j<7;j++){
 let a=j*2.4,u=cos(a),v=sin(a)
 put(1,0x49362a,x+u*r,.38,z+v*r,r*1.5,.44,.35,0,-a)
 put(1,j%2?0x245a40:0x37723e,x+u*2,h+rand()*2,z+v*2,3.7,2,3.5)
 put(1,j%2?0x318048:0x62922f,x+u*1.6,.55,z+v*1.6,1.23,.16,.36,.52,-a)
 if(j<3)put(2,0x39592d,x+u*2,h*.69,z+v*2,.05,h*.32,.05)
 }}
for(let z of [-20,-7,7]){
 for(let s of [-1,1]){
 let x=s*4.8;wall(x,z,1,7,1)
 for(let j=0;j<10;j++)put(0,j%2?0x797966:0x696a5d,x,j*.7+.35,z,j%4?.87:1.05,.342,j%4?.87:1.05,0,rand()*.08)
 put(0,0x355636,x,7.1,z,1.2,.2,1.2)
 put(0,0x642e67,x,5,z+1,.56,1.42,.05)
 put(0,0xffbd4e,x,5,z+1.08,.29,.29,.05,pi/4)
 for(let j=0;j<6;j++)put(0,0x777363,x-s*(j*.58+.38),6.95+sin(j*.29)*1.8,z,.42,.65,.85,-s*(1.2-j*.19))
 }
 vines.push(z);put(2,0x9ca54c,0,5.4,z,.085,3.18,.085)
 for(let j=0;j<8;j++)put(1,0x669836,j%2?.16:-.16,2.4+j*.42,z,.33,.095,.14,j%2?.6:-.6)
}
for(let i=0;i<32;i++){let x=(i%2?1:-1)*(7+rand()*14),z=rand()*42-21;put(0,0x777263,x,.69,z,1,.7,.68);put(0,0x517337,x,1.4,z,1,.09,.7);wall(x,z,1,1.49,.7)}
for(let s of [-1,1])for(let j=0;j<4;j++){let x=s*(6+j*3);put(2,0x64635d,x,4,-26,2,4,2);put(3,0x344448,x,10,-26,2.5,3,2.5);wall(x,-26,2,8,2)}
for(let [k,list] of Object.entries(batches)){
 let m=new T.InstancedMesh(shapes[k],new T.MeshStandardMaterial(),list.length)
 list.forEach(([a,b],i)=>{m.setMatrixAt(i,a);m.setColorAt(i,b)});m.castShadow=k!=3;m.receiveShadow=true;scene.add(m)}
const fruit=[],foes=[],berry=new T.IcosahedronGeometry(.145,1)
const cluster=new T.BufferGeometry,pts=[]
for(let j=0;j<10;j++){let a=berry.attributes.position;for(let i=0;i<a.count;i++)pts.push(a.getX(i)+cos(j*2.4)*.19*(1-j/12),a.getY(i)+.35-j*.077,a.getZ(i)+sin(j*2.4)*.19*(1-j/12))}
cluster.setAttribute('position',new T.Float32BufferAttribute(pts,3));cluster.computeVertexNormals()
for(let i=0;i<39;i++){
 let g=new T.Group,rare=i>=36,hidden=i>=29&&!rare
 let mat=new T.MeshStandardMaterial({color:rare?0xffc338:0xb344ff,emissive:rare?0xff8400:0x6200ab})
 g.add(new T.Mesh(cluster,mat))
 let leaf=new T.Mesh(berry,new T.MeshStandardMaterial({color:0x96db42}));leaf.position.set(.12,.56,0);leaf.scale.set(1.6,.5,1);g.add(leaf)
 g.position.set(rare?(i-37)*2:i<18?sin(i*1.6)*1.9:cos(i*2.4)*8,1,rare?-16:i<18?16-i*1.78:sin(i*2.4)*15)
 scene.add(g);fruit.push({g,rare,hidden})}
for(let [n,x,z] of [['Fox',3,11],['Raccoon',-4,4],['Boar',5,1],['Hyena',-6,-8],['Hyena',6,-9],['Snake',-2,-13],['Eagle',0,-3],['Shadow',0,-21]]){
 let g=actor(n,x,z,n=='Shadow'?1.65:1);foes.push({g,n,hp:n=='Shadow'?6:1,cd:0,dx:0,dz:0})}
let running=false,ended=false,keys={},yaw=0,pitch=.26,vy=0,ground=true,swing=null,slide=0,dash=0,cool=0,boost=0,vision=0,superT=0,immune=0,slam=0,time=0,total=0,bag=0,health=100,energy=100,speed=0,phase=0,message='',until=0,mode='GUEST',sx=0,sz=-1
const level=()=>min(6,1+Math.floor(total/3)),say=s=>{message=s;until=time+2}
function start(){if(ended)return location.reload();if(!time)hero.rotation.y=0;running=true;$('menu').hidden=true;$('hud').hidden=false;renderer.domElement.requestPointerLock?.()?.catch(()=>{})}
$('guest').onclick=start
$('wallet').onclick=async()=>{try{let w=window.phantom?.solana;if(!w?.isPhantom)throw Error();let res=await w.connect();mode=res.publicKey.toString().slice(0,6)+'…';w.on('disconnect',()=>mode='GUEST');start()}catch{$('error').textContent='Connection unavailable. Use Phantom on HTTPS or localhost, or play as guest.'}}
function pause(s){running=false;keys={};document.exitPointerLock?.();$('menu').hidden=false;$('hud').hidden=true;$('title').textContent=s;$('wallet').hidden=true;$('guest').textContent=ended?'New run':'Resume';$('error').textContent=''}
onblur=()=>{if(running)pause('Paused')}
onmousemove=e=>{if(running&&(document.pointerLockElement||e.buttons)){yaw-=e.movementX*.003;pitch=max(-.09,min(.95,pitch+e.movementY*.003))}}
onkeyup=e=>keys[e.code]=false
onkeydown=e=>{
 let k=e.code;if(!running||e.repeat)return
 keys[k]=true;e.preventDefault()
 let l=level()
 if(k=='KeyP')pause('Paused')
 if(k=='Space'){
 if(swing!==null){swing=null;vy=6;dash=.31}
 else if(ground){vy=8;ground=false;slide=0}
 else if(l>=2){let v=vines.find(z=>hypot(p.x,p.z-z)<3.4);if(v!=null){swing=v;vy=0;phase=-1;sx=-sin(yaw);sz=-cos(yaw)}}}
 if(k.startsWith('Control')&&ground&&speed>6&&energy>10){slide=.64;energy-=10}
 if(k=='KeyQ'&&l>=3&&cool<=0){dash=.27;cool=2;sx=-sin(yaw);sz=-cos(yaw)}
 if(k=='KeyV'&&l>=5)vision=9
 if(k=='KeyR'&&bag){bag--;boost=8;health=min(100,health+12);say('Grape Power • double damage')}
 if(k=='KeyE'){
 let f=fruit.filter(f=>f.g.visible&&!f.taken&&f.g.position.distanceTo(p)<2.35).sort((a,b)=>a.g.position.distanceTo(p)-b.g.position.distanceTo(p))[0]
 if(f){if(f.rare&&l<6)return say('Reach level 6 to claim gold')
 f.taken=true;f.g.visible=false;bag++;total++
 if(f.rare){superT=14;health=100;say('Super Grapo • 14 seconds')}
 else if(l!=level())say(['','','Vine Swing','Jungle Dash','Ground Smash','Grape Vision','Super Grapo'][level()]+' unlocked')}}
 if(k=='KeyF'&&l>=4&&slam<=0){
 slam=1.15
 for(let f of foes)if(f.hp>0&&f.g.position.distanceTo(p)<(superT>0?6:4)){
 if(f.n=='Shadow'&&l<6){say('Collect 15 bunches first');continue}
 f.hp-=superT>0?3:boost>0?2:1
 if(f.hp<=0){f.g.visible=false;if(f.n=='Shadow'){ended=true;pause('Gate reclaimed');$('story').textContent='Loogan survived with '+bag+' bunches. The Shadow Gorilla has fallen.'}}
 else say('Shadow Gorilla • '+f.hp+' / 6')}}
}
const ring=new T.Mesh(new T.RingGeometry(.93,1,48),new T.MeshBasicMaterial({color:0xffbc42,side:T.DoubleSide}));ring.rotation.x=-pi/2;scene.add(ring)
function animate(g,a,amount){
 for(let m of g.children){
 let sign=m.name.endsWith('-1')?-1:1
 if(m.name.startsWith('wing'))m.rotation.z=sin(time*10)*sign*.62
 else if(m.name.startsWith('arm'))m.rotation.x=swing!==null&&g===hero?3:slam>.86&&g===hero?1.6:-sign*a*amount
 else if(m.name.startsWith('leg'))m.rotation.x=sign*a*amount}}
function tick(dt){
 time+=dt;slide-=dt;dash-=dt;cool-=dt;boost-=dt;vision-=dt;superT-=dt;immune-=dt;slam-=dt
 yaw+=((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*dt*2.3
 let x=(keys.KeyD?1:0)-(keys.KeyA?1:0),z=(keys.KeyS?1:0)-(keys.KeyW?1:0),len=hypot(x,z)
 let crouch=keys.ControlLeft||keys.ControlRight,run=len&&!crouch&&(keys.ShiftLeft||keys.ShiftRight)&&energy>1
 energy=max(0,min(100,energy+dt*(run?-15:9)))
 speed+=((len?(run?9:crouch?2:4.7):0)-speed)*min(1,dt*14)
 if(len&&slide<=0&&dash<=0&&swing===null){sx=(x*cos(yaw)+z*sin(yaw))/len;sz=(z*cos(yaw)-x*sin(yaw))/len}
 let vel=dash>0?19:slide>0?6+slide*8:speed*(superT>0?1.35:1)
 let old=p.clone()
 if(swing!==null){phase+=dt*2.65;let dist=4.4*sin(phase);p.set(sx*dist,5.4-4.5*cos(phase),swing+sz*dist);if(phase>=1){swing=null;vy=4;dash=.25}}
 else{
 p.x+=sx*vel*dt;p.z+=sz*vel*dt
 p.x=max(-22,min(22,p.x));p.z=max(-24,min(24,p.z))
 let floor=0
 for(let b of blocks)if(Math.abs(p.x-b.x)<b.w+.46&&Math.abs(p.z-b.z)<b.d+.46){
 if(p.y>=b.h-.12||keys.Space&&b.h<2&&p.y>.62){floor=max(floor,b.h)}
 else{if(Math.abs(old.x-b.x)>=b.w+.46)p.x=old.x;else p.z=old.z}}
 vy-=21*dt;p.y+=vy*dt;ground=p.y<=floor;if(ground){vy=0;p.y=floor}}
 hero.rotation.y+=Math.atan2(sin(Math.atan2(-sx,-sz)-hero.rotation.y),cos(Math.atan2(-sx,-sz)-hero.rotation.y))*min(1,dt*16)
 hero.scale.y=slide>0?.46:crouch?.72:1
 hero.rotation.x=run?-.36:0
 animate(hero,sin(time*(run?16:10)),ground?min(1,vel*.12):.65)
 for(let m of hero.children)m.material.emissive.setHex(superT>0?0x751abb:immune>0?0x651111:boost>0?0x542200:0)
 ring.visible=slam>.8;ring.position.copy(p);ring.position.y+=.09;ring.scale.setScalar(max(.01,(1.15-slam)*13))
 let near=false
 for(let f of fruit){f.g.visible=!f.taken&&(!f.hidden||vision>0);f.g.position.y=.92+.12*sin(time*3+f.g.position.z);if(f.g.visible&&f.g.position.distanceTo(p)<2.35)near=true}
 for(let f of foes){
 if(f.hp<=0)continue
 let q=f.g.position,dx=p.x-q.x,dz=p.z-q.z,d=max(.01,hypot(dx,dz)),n=f.n
 f.cd-=dt
 if(n=='Eagle')q.y=3.5+2.8*sin(time*2)
 if(d<8&&n!='Snake'){
 let v=n=='Shadow'?2.7:n=='Boar'?7:n=='Raccoon'?4:2
 if(n=='Boar'&&f.cd<=0){f.dx=dx/d;f.dz=dz/d;f.cd=2}
 if(n=='Boar'&&f.cd<1.25)v=0
 if(n=='Raccoon'&&f.cd>0)v=-4
 if(d>.75||v<0){q.x+=(n=='Boar'?f.dx:dx/d)*v*dt;q.z+=(n=='Boar'?f.dz:dz/d)*v*dt}
 f.g.rotation.y=Math.atan2(-dx,-dz);animate(f.g,sin(time*12),.6)}
 if(d<(n=='Shadow'?1.85:1.18)&&Math.abs(p.y-q.y)<1.35&&immune<=0&&superT<=0){
 immune=1.55
 if(n=='Raccoon'&&bag){bag--;f.cd=2;say('Raccoon stole a bunch')}
 else{health-=n=='Shadow'?22:8;say(n=='Fox'?'Fox snare':n+' hit Loogan');if(n=='Fox')energy=0}
 if(health<=0){ended=true;pause('Fallen');return}}}
 $('label').textContent=mode+' • LV '+level()
 $('hp').value=health;$('st').value=energy;$('score').textContent='Harvest '+total+' / 15   ·   Bag '+bag
 $('tip').textContent=near?'E   Gather grapes':time<until?message:superT>0?'Super Grapo '+Math.ceil(superT)+'s':total<15?'Follow the purple fruit • '+(15-total)+' to go':'Find the northern gate • F to smash'
 cam.fov+=((run?71:60)-cam.fov)*min(1,dt*6);cam.updateProjectionMatrix()
}
const clock=new T.Clock
function frame(){
 requestAnimationFrame(frame);let dt=min(.045,clock.getDelta())
 if(running)tick(dt)
 if(!running&&time===0){hero.rotation.y=pi+.48;cam.position.set(3,1.85,22.8);cam.lookAt(-1.45,1.32,20.4)}
 else{
 let target=p.clone().add(new V(0,1.55,0)),dir=new V(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch)),r=5.25
 for(let i=.3;i<r;i+=.15)if(blocks.some(b=>Math.abs(target.x+i*dir.x-b.x)<b.w+.18&&Math.abs(target.z+i*dir.z-b.z)<b.d+.18&&target.y+i*dir.y<b.h+.15)){r=i-.15;break}
 cam.position.copy(target).addScaledVector(dir,r);cam.lookAt(target)}
 renderer.render(scene,cam)}
frame()