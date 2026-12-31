(function(){
'use strict';
const D=window.PortfolioData,$=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const external=(url,label)=>'<a class="panel-action" href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(label)+' ↗</a>';
// Four architectural exhibit niches.
const shelves=['Patents','Papers','LeetCode','Hackathon'];
const objectArt=GalleryArt.artifact;
$('#exhibit-tabs').innerHTML=shelves.map((s,i)=>'<button class="bookcase" data-exhibit="'+i+'" aria-pressed="false"><span class="gallery-arch">'+objectArt(i)+'</span><span class="plaque">'+s+'</span></button>').join('');
function selectExhibit(i){
 $$('.bookcase').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 let body='',art=objectArt(i);
 if(i===0)body='<h3>Fraudulent transaction detection</h3><p>My patent application was published on 12 December 2025.</p><button class="panel-action image-open" data-patent data-image="assets/patent-journal.png" data-caption="Official Journal of the Patent Office, issue 50/2025">View publication pages ↗</button>';
 if(i===1)body='<h3>Leveraging Machine and Deep Learning to Uncover Fraud in Financial Transactions</h3><p>I co-authored this paper for IEEE AISTS 2025.</p>'+external('https://ieeexplore.ieee.org/document/11233148','Read paper');
 if(i===2)body='<h3>LeetCode</h3><p>I practice coding and problem solving here.</p>'+external('https://leetcode.com/u/Krisha_shahh/','Open profile');
 if(i===3){
  body='<h3>IDEA 2.0 Hackathon</h3><p>I led Team Checkmates to win the all-women category and ₹1 lakh.</p>'+external(D.projects[0].url,'UniResolve');
  const pics=[['award-team.png','Team Checkmates with the award'],['award-stage.png','Award ceremony'],['award-trophy.png','Trophy presentation'],['award-finalists.png','Top ten teams'],['award-news.png','Winners announcement']];
  art='<div class="photo-grid">'+pics.map(p=>'<button data-image="assets/'+p[0]+'" data-caption="'+esc(p[1])+'"><img loading="lazy" src="assets/'+p[0]+'" alt="'+esc(p[1])+'"></button>').join('')+'</div>';
 }
 $('#exhibit-panel').innerHTML='<div class="niche-inner niche-layout"><div>'+body+'</div><div class="niche-art">'+art+'</div></div>';
}
$('#exhibit-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-exhibit]');if(b)selectExhibit(Number(b.dataset.exhibit))});selectExhibit(0);
const dialog=$('#image-dialog');
const patentPages=[
 ['assets/patent-journal.png','Official Journal of the Patent Office, issue 50/2025'],
 ['assets/patent-application-page.png','Patent application publication 202521114764 A']
];
let patentPage=-1;
function showImage(src,caption){
 $('#dialog-image').src=src;$('#dialog-image').alt=caption;$('#dialog-caption').textContent=caption;
}
function showPatentPage(i){
 patentPage=Math.max(0,Math.min(patentPages.length-1,i));
 showImage(...patentPages[patentPage]);
 $('#patent-page-count').textContent='Page '+(patentPage+1)+' of '+patentPages.length;
 $('#patent-prev').disabled=patentPage===0;
 $('#patent-next').disabled=patentPage===patentPages.length-1;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-image]');if(!b)return;
 const patent=b.hasAttribute('data-patent');$('#patent-pages').hidden=!patent;patentPage=-1;
 if(patent)showPatentPage(0);else showImage(b.dataset.image,b.dataset.caption);
 dialog.showModal();
});
$('#patent-prev').addEventListener('click',()=>showPatentPage(patentPage-1));
$('#patent-next').addEventListener('click',()=>showPatentPage(patentPage+1));
dialog.addEventListener('keydown',e=>{
 if(patentPage<0)return;
 if(e.key==='ArrowLeft'){e.preventDefault();showPatentPage(patentPage-1)}
 if(e.key==='ArrowRight'){e.preventDefault();showPatentPage(patentPage+1)}
});
dialog.addEventListener('close',()=>{patentPage=-1});
$('#close-image').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
// Original engraved project plates.
const poster=GalleryArt.poster;
const bugArt='<svg viewBox="0 0 20 20" aria-hidden="true"><path fill="#ffe1a0" d="M6 2h2v3h4V2h2v4h2v3h3v2h-3v3h3v2h-4v2H5v-2H1v-2h3v-3H1V9h3V6h2z"/><path fill="#805334" d="M9 7h2v9H9z"/></svg>';
$('#project-grid').innerHTML=D.projects.map((p,i)=>'<article class="project-card" id="project-'+p.id+'"><div class="poster">'+poster(i)+'</div><div class="project-body"><h3><a class="project-link" href="'+esc(p.url)+'">'+esc(p.name)+'</a></h3><p>'+esc(p.summary)+'</p><div class="project-links"><span class="panel-action">GitHub repository ↗</span></div><p class="project-detail">'+esc(p.detail)+'</p></div></article>').join('');
// Keep two independent bugs active while the gallery is visible.
let caught=0,inView=false;
const posters=$$('.project-card .poster'),slots=[{button:null,life:0,wait:0},{button:null,life:0,wait:0}];
const bugRadius=27;
function clearSlot(s){
 clearTimeout(s.life);clearTimeout(s.wait);s.life=0;s.wait=0;
 if(s.button){s.button.remove();s.button=null}
}
function scheduleBug(s,delay){
 clearTimeout(s.wait);s.wait=0;
 if(inView&&!document.hidden)s.wait=setTimeout(()=>spawnBug(s),delay);
}
function spawnBug(s){
 clearSlot(s);
 const other=slots.find(x=>x!==s)?.button;
 const visible=posters.map((el,i)=>({el,i,r:el.getBoundingClientRect()})).filter(o=>
  o.r.width>bugRadius*2&&Math.min(o.r.bottom-4,innerHeight-30)-Math.max(o.r.top+4,80)>bugRadius*2);
 if(!visible.length){scheduleBug(s,800);return}
 const otherPoster=other?.parentElement;
 const preferred=visible.filter(o=>o.el!==otherPoster);
 const choices=preferred.length?preferred:visible;
 for(let attempt=0;attempt<12;attempt++){
  const {el,i,r}=choices[Math.floor(Math.random()*choices.length)];
  const lo=Math.max(bugRadius,80-r.top+bugRadius),hi=Math.min(r.height-bugRadius,innerHeight-30-r.top-bugRadius);
  if(hi<lo)continue;
  const x=bugRadius+Math.random()*(r.width-2*bugRadius),y=lo+Math.random()*(hi-lo);
  if(other&&other.parentElement===el&&Math.hypot(x-parseFloat(other.style.left),y-parseFloat(other.style.top))<65)continue;
  const b=document.createElement('button');b.type='button';b.className='poster-bug live';
  b.setAttribute('aria-label','Collect bug on '+D.projects[i].name);
  b.style.left=x+'px';b.style.top=y+'px';b.innerHTML=bugArt;
  b.addEventListener('click',e=>{
   e.stopPropagation();if(s.button!==b)return;
   caught++;$('#bug-count').textContent='Bugs found · '+caught;
   clearSlot(s);scheduleBug(s,650);
  });
  el.appendChild(b);s.button=b;
  s.life=setTimeout(()=>{clearSlot(s);scheduleBug(s,800)},5000);
  return;
 }
 scheduleBug(s,800);
}
function syncBugs(){slots.forEach(s=>{clearSlot(s);scheduleBug(s,2500)})}
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;syncBugs()},{threshold:.08}).observe($('#projects'));
document.addEventListener('visibilitychange',syncBugs);
let scrollFrame=0;
window.addEventListener('scroll',()=>{
 if(scrollFrame||!inView)return;
 scrollFrame=requestAnimationFrame(()=>{
  scrollFrame=0;
  slots.forEach(s=>{if(s.button){const r=s.button.getBoundingClientRect();if(r.bottom<80||r.top>innerHeight-30){clearSlot(s);scheduleBug(s,250)}}});
 });
},{passive:true});
// Résumé skills, grouped around Krisha.
const categories=[
 {name:'AI & Machine Learning',items:['Machine Learning','Deep Learning','NLP','Computer Vision','Generative AI','LLMs','RAG','Agentic AI','Reinforcement Learning'],exploring:['Reinforcement Learning']},
 {name:'Languages',items:['Python','Java','SQL']},
 {name:'Databases & Platforms',items:['MongoDB','PostgreSQL','Neo4j','Apache Cassandra']},
 {name:'Frameworks & Libraries',items:['Scikit-learn','Pandas','NumPy','Matplotlib','Hugging Face','FastAPI','Flask']},
 {name:'AI & Developer Tools',items:['LLM APIs','Git','GitHub','Docker','AWS']}
];
const positions=[[19,17],[19,50],[19,83],[81,30],[81,70]];
let activeCategory=-1;
$('#map-categories').innerHTML=categories.map((c,i)=>'<button class="map-category" data-category="'+i+'" style="--x:'+positions[i][0]+'%;--y:'+positions[i][1]+'%" aria-pressed="false"><strong>'+esc(c.name)+'</strong><span>'+esc(c.items.slice(0,3).join(' · '))+(c.items.length>3?' +'+(c.items.length-3):'')+'</span></button>').join('');
function drawMap(){
 $('.map-wires').innerHTML=positions.map((p,i)=>{
  const left=p[0]<50,x=left?345:655,y=p[1]*5.2,center=left?420:580;
  return '<path d="M'+center+' 260 C'+(left?380:620)+' 260 '+(left?380:620)+' '+y+' '+x+' '+y+'" class="'+(i===activeCategory?'selected-wire':'')+'"/>';
 }).join('');
}
const skillDialog=$('#graph-detail');
function renderSkills(){
 $$('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.category)===activeCategory)));
 drawMap();
}
$$('[data-category]').forEach(b=>b.addEventListener('click',()=>{
 activeCategory=Number(b.dataset.category);
 const c=categories[activeCategory];
 $('#skill-dialog-title').textContent=c.name;
 $('.skill-chips').innerHTML=c.items.map(s=>'<span>'+esc(s)+(c.exploring&&c.exploring.includes(s)?' · Exploring':'')+'</span>').join('');
 renderSkills();skillDialog.showModal();
}));
$('.skill-close').addEventListener('click',()=>skillDialog.close());
skillDialog.addEventListener('click',e=>{if(e.target===skillDialog)skillDialog.close()});
skillDialog.addEventListener('close',()=>{activeCategory=-1;renderSkills()});
$('#graph-reset').addEventListener('click',()=>{activeCategory=-1;renderSkills()});
renderSkills();
const certs=[
 ['AWS Certified AI Practitioner','Amazon Web Services','https://www.credly.com/badges/a6bdccf5-1d31-4fab-bdd0-b1d94bbebfc6/public_url','#34536a','#648583'],
 ['McKinsey Forward Learner','McKinsey & Company','https://www.credly.com/badges/6175e350-b9e2-4558-9ce3-5da9d9a05188/public_url','#55465e','#997579']
];
$('#folder-grid').innerHTML=certs.map(c=>'<a class="folder cert-link" href="'+esc(c[2])+'"><div class="cert-poster" style="--cert-a:'+c[3]+';--cert-b:'+c[4]+'"><div class="diploma"><small>'+esc(c[1])+'</small><strong>'+esc(c[0])+'</strong><span class="seal"></span></div></div><div class="folder-label">'+esc(c[0])+'</div></a>').join('');

const nav=$('#navigation'), menu=$('.menu-toggle');
const bar=$('.topbar');function updateBar(){bar.classList.toggle('scrolled',window.scrollY>Math.max(30,$('.hero').clientHeight-70))}window.addEventListener('scroll',updateBar,{passive:true});updateBar();
menu.addEventListener('click',()=>{const on=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(on))});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const panel=$('#whisker-panel'),cat=$('#cat-button'),log=$('#chat-log');
let tourIndex=-1, online=false, busy=false;
const chatHistory=[];
function remember(q,a){chatHistory.push({role:"user",content:q},{role:"assistant",content:a});if(chatHistory.length>12)chatHistory.splice(0,chatHistory.length-12)}
function openCat(){const greeting=$('#cat-greeting');if(greeting)greeting.hidden=true;panel.hidden=false;cat.setAttribute('aria-expanded','true');if(!log.children.length)say('Oh. A visitor. I’m Whisker, the museum cat. I can guide you through the portfolio.')}
function closeCat(){panel.hidden=true;cat.setAttribute('aria-expanded','false');stopTour()}
function say(text,user,href,sections=[]){
 const b=document.createElement('div');b.className='bubble'+(user?' user':'');b.textContent=text;
 if(!user&&Array.isArray(sections)&&sections.length){
  b.classList.add('structured');
  sections.slice(0,3).forEach(section=>{
   if(!section||typeof section.title!=='string'||!Array.isArray(section.items))return;
   const items=section.items.filter(item=>typeof item==='string'&&item.trim()).slice(0,4);if(!items.length)return;
   const group=document.createElement('div');group.className='answer-section';
   const title=document.createElement('strong');title.textContent=section.title;group.appendChild(title);
   const list=document.createElement('ul');items.forEach(item=>{const li=document.createElement('li');li.textContent=item;list.appendChild(li)});
   group.appendChild(list);b.appendChild(group);
  });
 }
 if(href){const a=document.createElement('a');a.href=href;a.textContent=' Explore ↗';if(href.startsWith('http')){a.target='_blank';a.rel='noopener'}b.appendChild(a)}
 log.appendChild(b);log.scrollTop=log.scrollHeight;
}
cat.addEventListener('click',()=>panel.hidden?openCat():closeCat());
$('#shore-cat').addEventListener('click',()=>panel.hidden?openCat():closeCat());
new IntersectionObserver(([entry])=>document.body.classList.toggle('shore-visible',entry.isIntersecting),{threshold:.25}).observe($('.hero'));$('#close-chat').addEventListener('click',closeCat);
const stops=[
 ['#home','Welcome to the shore. I was about to nap here.'],
 ['#museum','I’ll show you the four exhibits. Select one to explore it.'],
 ['#projects','I’ll leave you to explore the projects. Each opens its repository.'],
 ['#skills','I can show you the skills grouped on this map. Select a category.'],
 ['#certifications','I’ve marked the credentials for you. Each opens its verification page.'],
 ['#contact','I’ll leave you with the contact links. That’s the tour. Nap time for me.']
];
function goTour(i){tourIndex=i;$('#tour-controls').hidden=false;$('#tour-progress').textContent='Tour '+(i+1)+' / '+stops.length;$('#tour-prev').disabled=i===0;$('#tour-next').textContent=i===stops.length-1?'Finish':'Next →';$(stops[i][0]).scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});say(stops[i][1])}
function startTour(){openCat();goTour(0)}
function stopTour(){tourIndex=-1;$('#tour-controls').hidden=true}
$('#tour-button').addEventListener('click',startTour);
$('#tour-prev').addEventListener('click',()=>{if(tourIndex>0)goTour(tourIndex-1)});
$('#tour-next').addEventListener('click',()=>{if(tourIndex===stops.length-1)stopTour();else if(tourIndex>=0)goTour(tourIndex+1)});
$('#tour-stop').addEventListener('click',()=>{stopTour();say('Tour ended. Feel free to wander.')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden&&!dialog.open){closeCat();(document.body.classList.contains('shore-visible')?$('#shore-cat'):cat).focus()}});
function isGreeting(q){return /^(hi|hey|hello|hiya|good morning|good evening)[\s,!.]*(whisker)?[\s,!.]*$/i.test(q.trim())}
function localAnswer(q){
 const s=q.toLowerCase();
 if(isGreeting(q))return ['Hello! I’m Whisker. Ask me about Krisha’s projects, research or skills.',null];
 const aliases=[[/uniresolve|hackathon|union bank|complaint|award/,'uniresolve'],[/niti|saathi|gig worker|informal worker/,'niti'],[/wealthwise|retirement|pension/,'wealthwise'],[/credit card|fraud detection|fraud project/,'fraud']];
 for(const [re,id] of aliases)if(re.test(s)){const p=D.projects.find(x=>x.id===id);return [p.name+' · Portfolio note — “'+p.summary+' '+p.detail+'”',p.url]}
 const matches=[
 [/patent|invention/,D.facts[1]],[/paper|publication|ieee|research/,D.facts[2]],[/leetcode|coding problem/,D.facts[4]],[/certif|credential|mckinsey|aws/,D.facts[5]],[/email|contact|linkedin|reach|phone/,D.facts[6]],[/skill|tech stack|language|python|machine learning/,D.facts[7]],[/education|college|about|who is|krisha|degree/,D.facts[0]]
 ];
 for(const [re,f] of matches)if(re.test(s))return ['Portfolio note — “'+f.text+'”',f.href];
 if(/project|portfolio|work/.test(s))return ['The featured projects are UniResolve, Niti Saathi, WealthWise and Credit Card Fraud Detection. Open the project collection to explore them.','#projects'];
 return ['I can guide you through projects, research, skills, awards or contact details. Try asking about UniResolve or the IEEE paper.','#museum'];
}
if(location.protocol==='http:'||location.protocol==='https:')fetch('/api/status').then(r=>r.ok?r.json():null).then(s=>{online=!!(s&&s.ai);$('#chat-mode').textContent=online?'AI chat':'Portfolio Q&A'}).catch(()=>{});
$('#chat-form').addEventListener('submit',async e=>{
 e.preventDefault();const input=$('#chat-input'),q=input.value.trim();if(!q||busy)return;input.value='';say(q,true);busy=true;
 if(isGreeting(q)){const [answer,source]=localAnswer(q);say(answer,false,source);remember(q,answer);busy=false;return}
 if(online){
  const pending=document.createElement('div');pending.className='bubble thinking';pending.textContent='Whisker is thinking…';log.appendChild(pending);log.scrollTop=log.scrollHeight;
  try{
   const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,history:chatHistory}),signal:AbortSignal.timeout(28000)});
   if(!r.ok){let code='connection';try{const detail=await r.json();if(['config','origin','rate','credentials','quota','model','configuration','timeout','provider','connection'].includes(detail.error))code=detail.error}catch{}throw new Error(code)}
   const out=await r.json();pending.remove();
   const source=typeof out.source==='string'&&(/^(#[a-z]+|https:\/\/(github\.com|ieeexplore\.ieee\.org|leetcode\.com)\/)/.test(out.source))?out.source:null;
   const sections=Array.isArray(out.sections)?out.sections:[];
   say(out.answer,false,source,sections);
   const context=[out.answer,...sections.map(s=>s.title+': '+s.items.join('; '))].join('\n');
   remember(q,context);busy=false;return;
  }catch(err){
   pending.remove();
   const code=err.name==='TimeoutError'?'timeout':(['config','origin','rate','credentials','quota','model','configuration','timeout','provider','connection'].includes(err.message)?err.message:'connection');
   const messages={rate:'Chat is busy. Please try again in a minute.',quota:'The AI quota is currently exhausted.',credentials:'The AI connection needs a valid API key.',config:'Live AI is not configured.',model:'The selected AI model is unavailable.',configuration:'The AI request configuration needs attention.',origin:'This site address was rejected.',timeout:'The AI response took too long.',provider:'The AI service is temporarily unavailable.',connection:'The live chat connection failed.'};
   say(messages[code]+' ( '+code+' )');
  }
 }
 const answer=localAnswer(q);say(answer[0],false,answer[1]);remember(q,answer[0]);busy=false;
});
})();

