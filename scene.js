/* The shoreline, surf and wind share a single animation clock. */
(function(){
'use strict';
const canvas=document.querySelector('#beach'),ctx=canvas.getContext('2d'),hero=canvas.parentElement;
const backdrop=document.createElement('canvas'),bg=backdrop.getContext('2d');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const H=720;let W=1200,frame=0,previous=0,dpr=1;
function path(c,points,fill){
 c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=fill;c.fill();
}
function gradient(c,x,y,xx,yy,stops){
 const g=c.createLinearGradient(x,y,xx,yy);stops.forEach(([p,col])=>g.addColorStop(p,col));return g;
}
function resize(){
 const r=hero.getBoundingClientRect();if(!r.width||!r.height)return;
 W=Math.max(320,H*r.width/r.height);dpr=Math.min(devicePixelRatio||1,1.5);
 canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);
 backdrop.width=canvas.width;backdrop.height=canvas.height;
 bg.setTransform(backdrop.width/W,0,0,backdrop.height/H,0,0);
 bg.fillStyle=gradient(bg,0,0,0,345,[[0,'#63384f'],[.4,'#af5960'],[.77,'#e89572'],[1,'#f6bf87']]);bg.fillRect(0,0,W,345);
 const sx=W*.79,sy=147,rad=30;
 let glow=bg.createRadialGradient(sx,sy,4,sx,sy,115);
 glow.addColorStop(0,'#ffdf9ba0');glow.addColorStop(.4,'#ffb97345');glow.addColorStop(1,'#ffb97300');
 bg.fillStyle=glow;bg.fillRect(sx-115,sy-115,230,230);
 bg.beginPath();bg.arc(sx,sy,rad,0,Math.PI*2);bg.fillStyle=gradient(bg,0,sy-rad,0,sy+rad,[[0,'#ffe9b3'],[1,'#ffc381']]);bg.fill();
 // Thin, diffuse cloud banks.
 for(let i=0;i<14;i++){
  const x=((i*173+41)%997)/997*W,y=34+(i*37)%191,w=24+(i*41)%100;
  bg.beginPath();bg.moveTo(x,y);bg.bezierCurveTo(x+w*.3,y-3,x+w*.7,y+2,x+w,y-1);
  bg.strokeStyle=i%2?'#ffd4a82a':'#713b512b';bg.lineWidth=i%3+1;bg.stroke();
 }
 bg.beginPath();bg.moveTo(0,320);bg.quadraticCurveTo(W*.08,285,W*.17,316);bg.quadraticCurveTo(W*.23,301,W*.29,322);bg.lineTo(0,329);bg.fillStyle='#a96d69';bg.fill();
}
function shore(x,t){const u=x/W;return 535-57*u+9*Math.sin(u*5+.4)+5*Math.sin(t*.0011+u*4)}
function crest(x,d,t){
 const u=x/W;
 return 320+(shore(x,t)-320)*d+
  (1+7*d)*Math.sin(u*23+d*9-t*.0012)+(1+2*d)*Math.sin(u*48-d*5+t*.0007);
}
function curveAt(d,t){
 const pts=[];for(let x=0;x<W+9;x+=8)pts.push([x,crest(x,d,t)]);return pts;
}
function line(c,pts,color,width){
 c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke();
}
const fronds=[[-136,20],[-112,-35],[-74,-73],[-18,-92],[43,-75],[94,-39],[124,15],[79,57],[-74,53]];
const frondPoint=(dx,dy,u)=>[dx*u,dy*u-(24+Math.abs(dx)*.16)*Math.sin(Math.PI*u)];
function palm(t){
 const x=W*.935,y=628,scale=Math.min(1,Math.max(.60,W/850));
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 // Curved trunk and alternating bark rings.
 ctx.beginPath();ctx.moveTo(-11,0);ctx.bezierCurveTo(-12,-92,-35,-195,-48,-307);
 ctx.lineTo(-35,-309);ctx.bezierCurveTo(-20,-205,8,-95,12,0);ctx.closePath();
 ctx.fillStyle=gradient(ctx,-50,0,15,0,[[0,'#83503e'],[.42,'#c68d5e'],[.7,'#9e6045'],[1,'#623e3c']]);ctx.fill();
 for(let i=0;i<19;i++){
  const v=i/19,yy=-v*300,xx=-v*39;
  line(ctx,[[xx-9,yy-2],[xx+9,yy-7]],'#69433980',2);
 }
 ctx.translate(-42,-307);ctx.rotate(Math.sin(t*.0012)*.018);
 fronds.forEach(([dx,dy],i)=>{
  const point=u=>frondPoint(dx,dy,u);
  const pts=[];for(let j=0;j<=24;j++)pts.push(point(j/24));
  line(ctx,pts,'#49745b',2);
  for(let j=3;j<23;j++){
   const u=j/24,[px,py]=point(u),len=(1-u)*23+4;
   const sign=dx<0?-1:1;
   ctx.beginPath();ctx.moveTo(px,py);
   ctx.quadraticCurveTo(px+sign*len*.7,py+len*.28,px+sign*len*.5,py+len);
   ctx.quadraticCurveTo(px+sign*len*.15,py+len*.4,px-2,py+1);
   ctx.fillStyle=i%2?'#326c57':'#245849';ctx.fill();
   ctx.beginPath();ctx.moveTo(px,py);ctx.quadraticCurveTo(px+sign*len*.6,py-len*.4,px+sign*len*.6,py-len*.6);
   ctx.quadraticCurveTo(px+sign*len*.1,py-len*.25,px-2,py);ctx.fillStyle='#518468';ctx.fill();
  }
 });
 for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(-7+i*8,8+i%2*5,6,8,0,0,Math.PI*2);ctx.fillStyle=i%2?'#a87c46':'#80593a';ctx.fill()}
 ctx.restore();
}
function shell(x,y,s){
 ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 ctx.beginPath();ctx.moveTo(-12,2);ctx.quadraticCurveTo(-15,-9,0,-13);ctx.quadraticCurveTo(15,-8,12,2);ctx.quadraticCurveTo(0,8,-12,2);
 ctx.fillStyle=gradient(ctx,0,-13,0,6,[[0,'#f5d3ae'],[1,'#bd856e']]);ctx.fill();
 for(let i=-3;i<=3;i++)line(ctx,[[0,4],[i*3,-9+Math.abs(i)]],'#bd8c7680',.9);ctx.restore();
}
function draw(t){
 ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(backdrop,0,0);
 ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
 ctx.fillStyle=gradient(ctx,0,320,0,560,[[0,'#79a6a0'],[.22,'#4a9291'],[.65,'#347f80'],[1,'#5caaa0']]);ctx.fillRect(0,320,W,400);
 line(ctx,[[0,320],[W,320]],'#f4c998',1.5);
 // Broad translucent wave faces with broken, moving crests.
 const count=13,phase=(t*.00025)%1;
 for(let i=0;i<count;i++){
  const d=(i+phase)/count,pts=curveAt(d,t);
  const lower=pts.map(([x,y])=>[x,y+3+d*8]).reverse();
  path(ctx,pts.concat(lower),i%2?'#79b9a638':'#216b7560');
  for(let j=0;j<pts.length-1;j++){
   const [x,y]=pts[j],u=x/W;
   const v=Math.sin(u*31+d*21-t*.0007)+.45*Math.sin(u*65+d*13);
   if(v>.05)line(ctx,[pts[j],pts[j+1]],'rgba(184,220,195,'+( .23+d*.35)+')',.65+d*1.5);
   if(Math.abs(u-.79)<.012+d*.055&&v>-.4)
    line(ctx,[[x,y-1],[x+5,y-1]],'#ffd49aab',1+d*1.2);
  }
 }
 const edge=offset=>{let p=[];for(let x=0;x<W+9;x+=8)p.push([x,shore(x,t)+offset]);return p};
 const bottom=[[W+9,H],[0,H]];
 path(ctx,edge(-5).concat(bottom),'#c99c79');
 path(ctx,edge(3).concat(bottom),'#dbb18a');
 path(ctx,edge(17).concat(bottom),gradient(ctx,0,490,0,H,[[0,'#e3bd93'],[.45,'#ebc99f'],[1,'#f1d6af']]));
 line(ctx,edge(-4),'#d6e6c9',3);line(ctx,edge(1),'#f4dfb2',1.5);
 // Deterministic sand flecks stay fixed as the surf moves.
 for(let i=0;i<Math.min(1500,W*1.1);i++){
  const x=((i*137.508)%997)/997*W,y=490+((i*71.37)%229);
  if(y>shore(x,t)+22){ctx.fillStyle=i%3?'#ad825539':'#fff1ca70';ctx.fillRect(x,y,1.6,1)}
 }
 shell(W*.54,652,1);shell(W*.59,671,.65);shell(W*.91,671,.75);
 // Five-pointed starfish.
 ctx.save();ctx.translate(W*.49,651);ctx.scale(1,.72);
 let star=[];for(let i=0;i<10;i++){let a=-Math.PI/2+i*Math.PI/5,r=i%2?5:14;star.push([Math.cos(a)*r,Math.sin(a)*r])}
 path(ctx,star,'#b96e51');ctx.restore();
 palm(t);
 // Leaflets detach from points on the actual moving fronds.
 const treeScale=Math.min(1,Math.max(.60,W/850));
 for(let i=0;i<4;i++){
  const elapsed=(t+i*2450)%11000,duration=6200;
  if(elapsed>=duration)continue;
  const p=elapsed/duration,launch=t-elapsed;
  const [dx,dy]=fronds[[0,2,5,8][i]], [fx,fy]=frondPoint(dx,dy,.76+i*.045);
  const angle=Math.sin(launch*.0012)*.018;
  const sx=W*.935+treeScale*(-42+fx*Math.cos(angle)-fy*Math.sin(angle));
  const sy=628+treeScale*(-307+fx*Math.sin(angle)+fy*Math.cos(angle));
  const x=sx+(i%2?1:-1)*45*p+Math.sin(p*8+i)*15*p;
  const y=sy+(650-sy)*Math.pow(p,1.65);
  ctx.save();ctx.translate(x,y);ctx.rotate(i+p*7);ctx.globalAlpha=Math.min(1,(1-p)*9);
  ctx.beginPath();ctx.moveTo(-10,0);ctx.quadraticCurveTo(-1,-4,12,0);ctx.quadraticCurveTo(1,3,-10,0);
  ctx.fillStyle=i%2?'#547c5a':'#78905c';ctx.fill();ctx.restore();
 }
}
function loop(t){if(t-previous>32){draw(t);previous=t}frame=requestAnimationFrame(loop)}
function start(){cancelAnimationFrame(frame);resize();draw(0);if(!motion.matches&&!document.hidden)frame=requestAnimationFrame(loop)}
new ResizeObserver(start).observe(hero);motion.addEventListener('change',start);document.addEventListener('visibilitychange',start);start();
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function poly(c,pts,color){path(c,pts,color)}
})();
