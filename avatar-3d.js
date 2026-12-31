/* A small, locally rendered 3D shore character. No external assets or libraries. */
(function () {
'use strict';
const host=document.querySelector('.shore-companions');
if(!host)return;
const fallback=host.querySelector('.krisha-portrait');
const canvas=document.createElement('canvas');
canvas.className='krisha-model';
canvas.setAttribute('role','img');
canvas.setAttribute('aria-label','Krisha, a 3D illustrated character standing on the shore');
const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
if(!gl)return;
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
 gl_Position=vec4(q.x*projection.x,(q.y-1.70)*projection.y,-q.z*.23,1.);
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
const skin=0xc68661,light=0xd99570,shade=0xa55f48,hair=0x30202a,hair2=0x3e2931,hair3=0x53363a;
const top=0xf1d5a4,edge=0xd7ae7d,shorts=0x397d80,hem=0x285d64,gold=0xe6b963;
// Hair falls behind the shoulders, with a narrower silhouette around the face.
oval(0,2.49,-.22,.41,.73,.25,hair);
for(const side of [-1,1]){
 for(let k=0;k<3;k++){
  const x=side*(.27+k*.043),z=-.16-k*.045;
  strand([[x,2.98,z],[x+side*.055,2.68,z-.02],[x,2.40,z-.03],[x+side*.065,2.13,z-.03],[x+side*.018,1.85+k*.05,z]], [.05,.072,.07,.06,.006],k%2?hair2:hair);
 }
}
// Legs, ankles and sandals.
for(const side of [-1,1]){
 const x=side*.20,forward=side===1?-.045:.045;
 strand([[x,1.40,0],[x+side*.025,1.12,forward],[x+side*.025,.82,forward+.01],[x+side*.03,.49,forward-.015],[x+side*.035,.15,forward]], [.17,.17,.12,.115,.071],skin);
 oval(x+side*.035,.095,forward+.09,.102,.075,.205,light);
 oval(x+side*.035,.045,forward+.09,.119,.038,.226,hem);
 strand([[x-.09,.12,forward+.13],[x,.17,forward+.17],[x+.09,.12,forward+.13]],[.025,.029,.025],gold);
}
// Plain sea-green knee-length shorts.
loft([[1.25,.30,.19,0,0],[1.38,.36,.23,0,0],[1.58,.30,.19,0,0],[1.62,.29,.18,0,0]],shorts);
for(const s of [-1,1]){
 const z=s===1?-.035:.035;
 loft([[.88,.17,.19,s*.22,z],[.94,.18,.20,s*.22,z],[1.14,.19,.22,s*.21,z*.5],[1.38,.18,.215,s*.17,0],[1.49,.15,.19,s*.15,0]],shorts);
}
// Plain linen top, curved at waist and shoulders.
loft([[1.60,.30,.185,0,0],[1.70,.29,.18,0,0],[1.87,.32,.215,0,0],[2.05,.36,.218,0,0],[2.16,.30,.17,0,0],[2.20,.16,.135,0,0]],top);
loft([[2.13,.135,.12,0,0],[2.23,.12,.115,0,0],[2.39,.13,.12,0,0]],skin);
// Arms and hands in a relaxed pose.
for(const s of [-1,1]){
 const wrist=s===1?[.46,1.65,.13]:[-.44,1.51,.06];
 strand([[s*.29,2.13,0],[s*.41,2.02,0],[s*.47,1.79,.015],wrist],[.125,.115,.088,.065],skin);
 // Short linen sleeves sit over the shoulder and upper arm.
 strand([[s*.26,2.13,0],[s*.36,2.08,0],[s*.414,1.98,0]],[.10,.145,.12],top);
 oval(wrist[0],wrist[1]-.09,wrist[2]+.025,.071,.128,.061,light,s*.13);
 strand([[wrist[0]-s*.053,wrist[1]-.05,wrist[2]+.05],[wrist[0]-s*.065,wrist[1]-.12,wrist[2]+.075]],[.025,.019],skin);
}
// Sculpted head with rounded cheeks and a tapered jaw.
loft([[2.34,.07,.11,0,.04],[2.38,.19,.19,0,.035],[2.47,.27,.245,0,.025],[2.61,.345,.29,0,.015],[2.79,.365,.30,0,0],[2.96,.345,.29,0,-.005],[3.10,.25,.22,0,-.01],[3.16,.06,.06,0,-.015]],light);
for(const s of [-1,1]){
 oval(s*.355,2.65,0,.077,.123,.066,skin,s*.08);
 oval(s*.395,2.63,.032,.025,.059,.027,shade);
 oval(s*.394,2.535,.025,.028,.035,.028,gold);
}
// Hair cap and swept side part.
const cap=[];
for(let i=0;i<=30;i++){
 const row=[];
 for(let j=0;j<48;j++){
  const a=j/48*2*Math.PI,front=Math.cos(a),side=Math.sin(a);
  const bottom=2.70+.25*Math.max(front,0)-.12*Math.max(-front,0)+.035*side*Math.max(front,0);
  const t=i/30,y=lerp(bottom,3.235,t),r=Math.sqrt(Math.max(.0001,1-Math.pow((y-2.80)/.44,2)));
  row.push([.394*r*side,y,-.015+.335*r*front]);
 }cap.push(row);
}mesh(cap,hair);
// A side part sweeps across the crown into loose, asymmetrical waves.
strand([[.17,3.20,.08],[.02,3.19,.19],[-.17,3.10,.25],[-.30,2.98,.22],[-.34,2.83,.17]],
 [.035,.070,.068,.054,.018],hair2,.63);
strand([[.15,3.21,.10],[-.02,3.20,.20],[-.19,3.12,.25],[-.30,3.00,.23]],
 [.006,.012,.011,.003],hair3,.65);
for(let k=0;k<2;k++){
 const x=-.31-k*.045,z=.18-k*.055;
 strand([[-.19-k*.04,3.10,.20-k*.04],[x,2.96,z],[x-.035,2.76,z-.02],
  [x+.015,2.55,z-.02],[x-.035,2.32,z-.015],[x+.025,2.10,z+.025],
  [x+.005,1.89,z+.01],[x+.045,1.68+k*.10,z-.035]],
  [.035,.065,.054,.049,.051,.046,.033,.004],k?hair:hair2,.70);
}
strand([[-.26,3.05,.23],[-.33,2.94,.20],[-.36,2.75,.17],[-.32,2.55,.17],[-.36,2.34,.18],
 [-.31,2.12,.21],[-.33,1.91,.19],[-.29,1.74,.15]],
 [.004,.009,.009,.009,.007,.008,.006,.002],hair3,.7);
// The other side is tucked behind the ear.
strand([[.17,3.20,.12],[.30,3.09,.17],[.37,2.94,.12],[.39,2.76,-.015],[.39,2.53,-.10],[.43,2.30,-.14],[.38,2.09,-.18]],
 [.03,.056,.054,.045,.049,.042,.005],hair2,.8);
strand([[.20,3.19,.14],[.32,3.08,.17],[.38,2.94,.12],[.40,2.79,.01]],
 [.004,.009,.008,.002],hair3,.7);
// Facial features sit on the front surface.
for(const s of [-1,1]){
 const x=s*.148;
 oval(x,2.708,.285,.094,.058,.013,0xf6dfc8,s*.06,s*.22);
 oval(x+s*.005,2.707,.300,.045,.051,.009,0x573627,0,s*.15);
 oval(x+s*.005,2.709,.309,.025,.035,.006,0x211a20);
 oval(x-.008,2.729,.316,.011,.012,.004,0xffead1);
 oval(x+.019,2.691,.314,.005,.006,.003,0xffd49f);
 strand([[x-s*.089,2.72,.294],[x,2.763,.302],[x+s*.087,2.731,.275]],[.006,.011,.007],hair);
 strand([[x-s*.09,2.807,.288],[x,2.833,.29],[x+s*.088,2.814,.26]],[.009,.016,.007],hair2);
}
oval(0,2.630,.303,.038,.041,.033,light);
strand([[-.082,2.538,.275],[-.04,2.525,.295],[0,2.522,.302],[.04,2.526,.295],[.082,2.54,.275]],[.006,.012,.013,.012,.006],0x934b43);
strand([[-.048,2.511,.297],[0,2.504,.305],[.048,2.512,.294]],[.004,.011,.004],0xca7766);
// Toy-like proportions, with a larger head and shorter legs.
for(let i=0;i<pos.length;i+=3){
 const y=pos[i+1], blend=Math.max(0,Math.min(1,(y-2.15)/.19));
 const scale=1+.32*blend;
 pos[i]*=scale;pos[i+2]*=scale;
 pos[i+1]=y<1.25?y*.84:y<2.34?y-.20:2.14+(y-2.34)*1.32;
 const n=norm([nor[i]/scale,nor[i+1]/(y<1.25?.84:y>2.34?1.32:1),nor[i+2]/scale]);
 nor[i]=n[0];nor[i+1]=n[1];nor[i+2]=n[2];
}
const count=idx.length;
if(pos.length/3>65535)return;
gl.useProgram(program);
function buffer(name,arr){
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STATIC_DRAW);
 const a=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,0,0);
}
buffer('position',pos);buffer('normal',nor);buffer('color',col);
const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
const rot=gl.getUniformLocation(program,'rotation'),proj=gl.getUniformLocation(program,'projection'),outline=gl.getUniformLocation(program,'outline');
gl.enable(gl.DEPTH_TEST);
gl.clearColor(0,0,0,0);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let raf=0,visible=true,lastDraw=-Infinity;
function draw(time){
 raf=0;
 if(!visible)return;
 if(!reduced.matches&&time-lastDraw<32){raf=requestAnimationFrame(draw);return}
 lastDraw=time;
 const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
 const w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const t=reduced.matches?0:time*.001;
 const y=-.12+Math.sin(t*.65)*.065,x=.035+Math.sin(t*.42)*.012;
 const cy=Math.cos(y),sy=Math.sin(y),cx=Math.cos(x),sx=Math.sin(x);
 // Column-major rotation around Y followed by a slight camera elevation.
 gl.uniformMatrix3fv(rot,false,new Float32Array([cy,sx*sy,-cx*sy, 0,cx,sx, sy,-sx*cy,cx*cy]));
 const aspect=w/h,halfH=1.76,halfW=halfH*aspect;
 gl.uniform2f(proj,1/halfW,1/halfH);
 // The back faces form a fine ink edge around the lit surfaces.
 gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);gl.uniform1f(outline,.0045);
 gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);
 gl.cullFace(gl.BACK);gl.uniform1f(outline,0);
 gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);
 gl.disable(gl.CULL_FACE);
 if(!reduced.matches)raf=requestAnimationFrame(draw);
}
host.insertBefore(canvas,fallback);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);canvas.remove();fallback.hidden=false});
fallback.hidden=true;
function start(){if(!raf)raf=requestAnimationFrame(draw)}
new ResizeObserver(start).observe(canvas);
if('IntersectionObserver' in window)new IntersectionObserver(entries=>{
 visible=entries[0].isIntersecting;
 if(visible)start();else{cancelAnimationFrame(raf);raf=0}
}).observe(canvas);
reduced.addEventListener('change',start);
start();
})();
