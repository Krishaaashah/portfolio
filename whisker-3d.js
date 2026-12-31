/* Whisker is a locally rendered 3D cat, shared by the shore and chat button. */
(function(){
'use strict';
function build(){
const pos=[],nor=[],col=[],idx=[];
const V=(x,y,z)=>[x,y,z];
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const mul=(a,s)=>a.map(v=>v*s);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>mul(a,1/(Math.hypot(...a)||1));
const lerp=(a,b,t)=>a+(b-a)*t;
function rgb(h){return [((h>>16)&255)/255,((h>>8)&255)/255,(h&255)/255]}
function mesh(rows,color){
 const base=pos.length/3, h=rows.length,w=rows[0].length, c=rgb(color);
 for(let i=0;i<h;i++)for(let j=0;j<w;j++){
  const a=rows[i][j], prev=rows[i][(j+w-1)%w],next=rows[i][(j+1)%w];
  const lo=rows[Math.max(0,i-1)][j],hi=rows[Math.min(h-1,i+1)][j];
  const n=norm(cross(sub(next,prev),sub(hi,lo)));
  pos.push(...a);nor.push(...n);col.push(...c);
 }
 for(let i=0;i<h-1;i++)for(let j=0;j<w;j++){
  const a=base+i*w+j,b=base+i*w+(j+1)%w,d=a+w,e=b+w;
  idx.push(a,b,d,b,e,d);
 }
}
// Horizontal elliptical contours, interpolated with a smooth cubic spline.
function spline(points,t){
 const q=Math.min(points.length-1-1e-7,Math.max(0,t)*(points.length-1));
 const i=Math.floor(q),u=q-i;
 const a=points[Math.max(0,i-1)],b=points[i],c=points[Math.min(i+1,points.length-1)],d=points[Math.min(i+2,points.length-1)];
 return b.map((v,k)=>.5*((2*v)+(-a[k]+c[k])*u+(2*a[k]-5*v+4*c[k]-d[k])*u*u+(-a[k]+3*v-3*c[k]+d[k])*u*u*u));
}
// Ring entries are [height, x radius, depth radius, x center, z center].
function loft(points,color){
 const rows=[];
 for(let i=0;i<=48;i++){
  const [y,rx,rz,x,z]=spline(points,i/48),row=[];
  for(let j=0;j<40;j++){const a=j/40*Math.PI*2;row.push([x+Math.max(.001,rx)*Math.sin(a),y,z+Math.max(.001,rz)*Math.cos(a)])}
  rows.push(row);
 }
 mesh(rows,color);
}
function oval(x,y,z,rx,ry,rz,color,tilt=0,yaw=0){
 const rows=[],ct=Math.cos(tilt),st=Math.sin(tilt),cy=Math.cos(yaw),sy=Math.sin(yaw);
 for(let i=0;i<=18;i++){
  const a=-Math.PI/2+Math.PI*(.0001+.9998*i/18),row=[];
  for(let j=0;j<24;j++){
   const b=j/24*Math.PI*2,xx=rx*Math.cos(a)*Math.sin(b),yy=ry*Math.sin(a),zz=rz*Math.cos(a)*Math.cos(b);
   const tx=xx*ct-yy*st,ty=xx*st+yy*ct;
   row.push([x+tx*cy+zz*sy,y+ty,z-tx*sy+zz*cy]);
  }rows.push(row);
 }mesh(rows,color);
}
// Curved tapered tubes for hair, limbs, brows and fabric details.
function strand(points,radii,color,flatten=1){
 const rows=[];let lastU=null;
 for(let i=0;i<=30;i++){
  const t=i/30,p=spline(points,t),tangent=norm(sub(spline(points,Math.min(1,t+.002)),spline(points,Math.max(0,t-.002))));
  let u=lastU?norm(sub(lastU,mul(tangent,lastU.reduce((s,v,k)=>s+v*tangent[k],0)))):norm(cross(tangent,Math.abs(tangent[2])<.85?[0,0,1]:[0,1,0]));
  let v=norm(cross(tangent,u));lastU=u;
  const q=Math.min(radii.length-1-1e-7,t*(radii.length-1)),k=Math.floor(q),r=lerp(radii[k],radii[Math.min(k+1,radii.length-1)],q-k);
  const row=[];
  for(let j=0;j<12;j++){const a=2*Math.PI*j/12;row.push(add(p,add(mul(u,r*Math.cos(a)),mul(v,r*flatten*Math.sin(a)))))}
  rows.push(row);
 }
 mesh(rows,color);
}

const fur=0x352b44,lightFur=0x4e405b,ear=0xa66d85,muzzle=0x74617b,ink=0x211b2d,iris=0xf6c65f;
const pi=Math.PI;
// Curled tail, behind the body.
strand([[.20,.31,-.22],[.59,.34,-.23],[.91,.56,-.20],[.98,.90,-.14],[.86,1.13,-.08],[.68,1.13,-.03],[.63,1.00,.01]],
 [.13,.14,.13,.12,.11,.095,.035],fur);
oval(-.13,.65,-.05,.47,.65,.40,fur);
oval(.15,.45,-.03,.32,.42,.36,lightFur);
oval(-.13,1.46,.09,.59,.48,.45,fur);
// Tapered ears with inset inner surfaces.
for(const s of [-1,1]){
 const x=-.13+s*.35;
 loft([[1.72,.22,.15,x,.08],[1.88,.20,.14,x+s*.025,.07],[2.09,.11,.09,x+s*.075,.06],[2.24,.005,.008,x+s*.11,.04]],fur);
 loft([[1.83,.12,.045,x,.196],[1.95,.10,.045,x+s*.035,.177],[2.12,.038,.028,x+s*.082,.128],[2.16,.003,.004,x+s*.09,.112]],ear);
}
// Front legs and rounded toes.
for(const s of [-1,1]){
 const x=-.13+s*.22;
 strand([[x,.94,.08],[x+s*.015,.61,.19],[x+s*.012,.29,.25]],[.14,.135,.12],fur);
 oval(x+s*.012,.19,.31,.19,.15,.24,lightFur);
 for(let k=-1;k<=1;k++)oval(x+s*.012+k*.075,.17,.47,.064,.075,.09,fur);
}
// Muzzle, golden eyes, sleepy upper lids and nose.
for(const s of [-1,1]){
 oval(-.13+s*.145,1.29,.445,.19,.135,.14,muzzle);
 const x=-.13+s*.265;
 oval(x,1.51,.456,.165,.128,.073,iris,s*.12,s*.28);
 oval(x,1.505,.519,.041,.103,.023,ink,0,s*.15);
 oval(x-.043,1.56,.530,.026,.025,.012,0xffe5a3);
 strand([[x-s*.16,1.58,.475],[x,1.63,.497],[x+s*.15,1.60,.445]],[.028,.038,.018],fur);
 for(let k=0;k<3;k++){
  const y=1.29+(k-1)*.047;
  strand([[-.13+s*.24,y,.552],[-.13+s*.49,y+(k-1)*.025,.57],[-.13+s*.76,y+(k-1)*.078,.52]],
   [.012,.010,.002],0xb6a0a9);
 }
}
oval(-.13,1.37,.569,.082,.056,.055,ear);
strand([[-.13,1.33,.572],[-.13,1.27,.574],[-.21,1.24,.56]],[.014,.013,.004],ink);
strand([[-.13,1.27,.574],[-.09,1.25,.57],[-.05,1.25,.55]],[.013,.010,.003],ink);
return {pos:new Float32Array(pos),nor:new Float32Array(nor),col:new Float32Array(col),idx:new Uint16Array(idx)};
}
const geometry=build();
function mount(canvas){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
 if(!gl)return false;
const vs=`
attribute vec3 position;
attribute vec3 normal;
attribute vec3 color;
uniform mat3 rotation;
uniform vec2 projection;
uniform mediump float outline;
varying vec3 n;
varying vec3 p;
varying vec3 c;
void main(){
 vec3 q=rotation*(position+normal*outline);
 n=normalize(rotation*normal);
 p=q;
 c=color;
 gl_Position=vec4(q.x*projection.x,(q.y-1.07)*projection.y,-q.z*.23,1.);
}`;
const fs=`
precision mediump float;
uniform mediump float outline;
varying vec3 n;
varying vec3 p;
varying vec3 c;
void main(){
 if(outline>0.){gl_FragColor=vec4(.22,.13,.16,1.);return;}
 vec3 N=normalize(n);
 vec3 key=normalize(vec3(-.55,.9,1.15));
 vec3 fill=normalize(vec3(.9,.25,.6));
 vec3 rim=normalize(vec3(.45,.6,-1.));
 float d=max(dot(N,key),0.);
 // Soft bands of light give the sculpt the reference's cel-shaded finish.
 d=.28*smoothstep(.02,.16,d)+.39*smoothstep(.36,.53,d)+.33*smoothstep(.72,.91,d);
 float f=max(dot(N,fill),0.);
 float r=pow(1.-max(N.z,0.),2.)*max(dot(N,rim),0.);
 float spec=pow(max(dot(N,normalize(key+vec3(0.,0.,1.))),0.),32.);
 vec3 lit=c*(vec3(.34,.31,.32)+vec3(.78,.68,.55)*d+vec3(.19,.22,.26)*f)
       +vec3(1.,.76,.48)*r*.24+vec3(1.,.86,.71)*spec*.09;
 gl_FragColor=vec4(lit,1.);
}`;
function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
let program;
try{
 program=gl.createProgram();
 gl.attachShader(program,shader(gl.VERTEX_SHADER,vs));
 gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fs));
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
}catch(e){return}

gl.useProgram(program);
function buffer(name,arr){
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);
 const a=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,0,0);
}
buffer('position',geometry.pos);buffer('normal',geometry.nor);buffer('color',geometry.col);
const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,geometry.idx,gl.STATIC_DRAW);
const rot=gl.getUniformLocation(program,'rotation'),proj=gl.getUniformLocation(program,'projection'),outline=gl.getUniformLocation(program,'outline');
gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let raf=0,visible=true,last=-Infinity;
function draw(time){
 raf=0;if(!visible)return;
 if(!reduced.matches&&time-last<40){raf=requestAnimationFrame(draw);return}
 last=time;
 const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
 const w=Math.max(1,Math.round(r.width*dpr)),h=Math.max(1,Math.round(r.height*dpr));
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const t=reduced.matches?0:time*.001,y=-.10+Math.sin(t*.8)*.085,x=.035;
 const cy=Math.cos(y),sy=Math.sin(y),cx=Math.cos(x),sx=Math.sin(x);
 gl.uniformMatrix3fv(rot,false,new Float32Array([cy,sx*sy,-cx*sy,0,cx,sx,sy,-sx*cy,cx*cy]));
 const halfH=1.20;gl.uniform2f(proj,1/(halfH*w/h),1/halfH);
 gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);gl.uniform1f(outline,.012);
 gl.drawElements(gl.TRIANGLES,geometry.idx.length,gl.UNSIGNED_SHORT,0);
 gl.cullFace(gl.BACK);gl.uniform1f(outline,0);
 gl.drawElements(gl.TRIANGLES,geometry.idx.length,gl.UNSIGNED_SHORT,0);gl.disable(gl.CULL_FACE);
 if(!reduced.matches)raf=requestAnimationFrame(draw);
}
function start(){if(!raf)raf=requestAnimationFrame(draw)}
new ResizeObserver(start).observe(canvas);
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{
 visible=e.isIntersecting;if(visible)start();else{cancelAnimationFrame(raf);raf=0}
}).observe(canvas);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);canvas.hidden=true;const f=canvas.parentElement.querySelector('.whisker-fallback');if(f)f.hidden=false});
reduced.addEventListener('change',start);start();return true;
}
document.querySelectorAll('.whisker-fallback').forEach(fallback=>{
 const c=document.createElement('canvas');c.className='whisker-model';c.setAttribute('aria-hidden','true');
 fallback.before(c);
 if(mount(c))fallback.hidden=true;else c.remove();
});
})();
