import * as T from './three/build/three.webgpu.js';
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const canvas=document.createElement('canvas');
canvas.setAttribute('aria-hidden','true');
canvas.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:19;width:100%;height:100%';
const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,1,2000);
cam.position.z=800;
const r=new T.WebGPURenderer({canvas,alpha:true,antialias:true});
await r.init();document.body.append(canvas);r.setClearColor(0x000000,0);
const sun=new T.DirectionalLight(0xfff7dc,2.2);sun.position.set(-4,7,8);
scene.add(sun,new T.HemisphereLight(0xfffaff,0xe7b2d8,2));
const group=p=>{let o=new T.Group();p.add(o);return o};
const colors=new Map(),sphere=new T.SphereGeometry(1,18,12);
function oval(p,c,x,y,z,a,b,d,geo=sphere){
 if(!colors.has(c))colors.set(c,new T.MeshStandardMaterial({color:c,roughness:.62}));
 const obj=new T.Mesh(geo,colors.get(c));p.add(obj);obj.position.set(x,y,z);obj.scale.set(a,b,d);return obj
}
const milk=0xfff1d9,honey=0xff932c,ink=0x32182b,pink=0xf35c89;
function paw(){
 const root=group(scene);
 oval(root,milk,0,-4,0,24,20,10);
 oval(root,pink,0,-6,8,12,10,4);
 for(let j of [-1,1]){
  oval(root,pink,6*j,-9,8,9,7,4);
  for(let k=0;k<2;k++){
   const x=j*(8+12*k),y=16-7*k;
   oval(root,milk,x,y,1,9,12,8).rotation.z=-j*(.16+k*.32);
   oval(root,pink,x,y,8,5,7,3).rotation.z=-j*(.16+k*.32)
  }
 }
 return root
}
const badges=[paw(),paw()];
const cat=group(scene),head=group(cat),feet=[],eyes=[];
const tail=group(cat);tail.position.set(-17,-4,-7);
const curl=new T.CatmullRomCurve3([new T.Vector3(),new T.Vector3(-14,1,0),new T.Vector3(-19,14,0),new T.Vector3(-14,20,0)]);
oval(tail,honey,0,0,0,1,1,1,new T.TubeGeometry(curl,15,4,8,false));oval(tail,milk,-14,20,0,4,4,4);
oval(cat,honey,-7,-1,-3,21,14,12);oval(cat,milk,-4,-6,1,16,10,11);
head.position.set(9,7,8);oval(head,honey,0,0,0,18,16,13);
const cone=new T.ConeGeometry(1,1,14);
for(let j of [-1,1]){
 oval(head,honey,j*11,13,-1,7,16,7,cone).rotation.z=-j*.34;
 oval(head,pink,j*11.8,14,3,4,9,3,cone).rotation.z=-j*.34;
 oval(head,milk,j*4,-5,10,7,6,4);
 oval(head,0xff7988,j*12,-3,9,3,1.8,1);
 const eye=group(head);eyes.push(eye);eye.position.set(j*7,1,12);
 oval(eye,ink,0,0,0,2.6,3.6,2.1);oval(eye,0xffffff,.65,1.45,1.8,.94,.94,.5);
 for(let k of [-1,1])oval(head,ink,j*16,-4+k*1.7,10,5,.38,.4).rotation.z=k*j*.17;
 for(let k of [-1,1])feet.push(oval(cat,milk,-5+j*13,-13,k*6,6,5,5))
}
oval(head,ink,0,-3,14,2,1.45,1);
for(let j=-1;j<2;j++)oval(head,0xc55c23,j*4,11,8,1.3,4-Math.abs(j),2);
const pos=new T.Vector2(),target=new T.Vector2(),pointer=new T.Vector2(-999,-999);
let active=false,awake=0,last=0,raf=0,burst=0,rect;
const wake=()=>{awake=performance.now()+1800;if(!raf)raf=requestAnimationFrame(draw)};
function resize(){
 const w=innerWidth,h=innerHeight;
 Object.assign(cam,{left:-w/2,right:w/2,top:h/2,bottom:-h/2});cam.updateProjectionMatrix();
 r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.setSize(w,h,false);
 position()
}
function position(){
 rect=document.querySelector('article figure').getBoundingClientRect();
 badges[0].position.set(rect.right-innerWidth/2-18,innerHeight/2-rect.top,0);
 badges[1].position.set(rect.left-innerWidth/2+5,innerHeight/2-rect.bottom+rect.height*.25,0);wake()
}
function follow(e){
 pointer.set(e.clientX-innerWidth/2,innerHeight/2-e.clientY);
 if(reduced.matches)return;
 const side=e.clientX<innerWidth/2?1:-1;
 target.set(pointer.x+side*51,T.MathUtils.clamp(pointer.y+(e.clientY>innerHeight-70?41:-39),-innerHeight/2+22,innerHeight/2-22));
 if(!active)pos.set(target.x+side*60,target.y-28);active=true;wake()
}
function draw(t){
 raf=0;const dt=Math.min(50,t-last);last=t;
 const dist=pos.distanceTo(target),moving=Math.min(1,dist/45);
 pos.lerp(target,1-Math.exp(-dt/115));cat.visible=active&&!reduced.matches;
 const scale=innerWidth<650?.73:.95;
 cat.scale.set((pointer.x>=pos.x?1:-1)*scale,scale,scale);
 cat.position.set(pos.x,pos.y+moving*Math.abs(Math.sin(t*.018))*4,60);
 cat.rotation.z=T.MathUtils.clamp((target.y-pos.y)/300,-.35,.35)*Math.sign(cat.scale.x);
 head.rotation.y=.19+moving*.22;head.rotation.z=Math.sin(t*.008)*.07;
 tail.rotation.z=.41*Math.sin(t*.011);eyes.forEach(o=>o.scale.y=t%2300<108?.09:1);
 feet.forEach((f,i)=>f.position.y=-13+moving*Math.sin(t*.018+i*2.2)*4);
 badges.forEach((o,i)=>{
  const dx=pointer.x-o.position.x,dy=pointer.y-o.position.y,k=Math.max(0,1-Math.hypot(dx,dy)/170);
  o.rotation.set(-dy*k*.009,dx*k*.009,i?.56:-.44);
  o.scale.setScalar((innerWidth<650?.84:1.29)*(1+k*.24+Math.max(0,1-(t-burst)/450)*k*.35))
 });
 r.render(scene,cam);
 if(t<awake||dist>.4)raf=requestAnimationFrame(draw)
}
addEventListener('resize',resize);addEventListener('scroll',position,{passive:true});
addEventListener('pointermove',follow,{passive:true});
addEventListener('pointerdown',e=>{follow(e);burst=performance.now()},{passive:true});
document.addEventListener('pointerleave',()=>{active=false;wake()});
new ResizeObserver(position).observe(document.querySelector('main'));
document.querySelectorAll('.spark').forEach(n=>n.hidden=true);
resize()
