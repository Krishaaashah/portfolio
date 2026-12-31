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
 if(i===0)body='<h3>Fraudulent transaction detection</h3><p>Published patent application · 12 December 2025</p><button class="panel-action image-open" data-image="assets/patent-journal.png" data-caption="Official Journal of the Patent Office, issue 50/2025">View journal cover ↗</button>';
 if(i===1)body='<h3>Leveraging Machine and Deep Learning to Uncover Fraud in Financial Transactions</h3><p>IEEE AISTS 2025 · Co-authored research paper</p>'+external('https://ieeexplore.ieee.org/document/11233148','Read paper');
 if(i===2)body='<h3>LeetCode</h3><p>Problem-solving practice and coding activity.</p>'+external('https://leetcode.com/u/Krisha_shahh/','Open profile');
 if(i===3){
  body='<h3>IDEA 2.0 Hackathon</h3><p>Team Checkmates · All-women category winner · ₹1 lakh</p>'+external(D.projects[0].url,'UniResolve');
  const pics=[['award-team.png','Team Checkmates with the award'],['award-stage.png','Award ceremony'],['award-trophy.png','Trophy presentation'],['award-finalists.png','Top ten teams'],['award-news.png','Winners announcement']];
  art='<div class="photo-grid">'+pics.map(p=>'<button data-image="assets/'+p[0]+'" data-caption="'+esc(p[1])+'"><img loading="lazy" src="assets/'+p[0]+'" alt="'+esc(p[1])+'"></button>').join('')+'</div>';
 }
 $('#exhibit-panel').innerHTML='<div class="niche-inner niche-layout"><div>'+body+'</div><div class="niche-art">'+art+'</div></div>';
}
$('#exhibit-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-exhibit]');if(b)selectExhibit(Number(b.dataset.exhibit))});selectExhibit(0);
const dialog=$('#image-dialog');
document.addEventListener('click',e=>{const b=e.target.closest('[data-image]');if(!b)return;$('#dialog-image').src=b.dataset.image;$('#dialog-image').alt=b.dataset.caption;$('#dialog-caption').textContent=b.dataset.caption;dialog.showModal()});
$('#close-image').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
// Original engraved project plates.
const poster=GalleryArt.poster;
const bugArt='<svg viewBox="0 0 20 20" aria-hidden="true"><path fill="#ffe1a0" d="M6 2h2v3h4V2h2v4h2v3h3v2h-3v3h3v2h-4v2H5v-2H1v-2h3v-3H1V9h3V6h2z"/><path fill="#805334" d="M9 7h2v9H9z"/></svg>';
const short=['AI complaint triage and PII masking.','Multi-agent financial assistance for gig workers.','RAG and forecasting for retirement planning.','Real-time transaction fraud prediction.'];
const bugPos=[[86,16],[18,70],[83,73],[13,19]];
$('#project-grid').innerHTML=D.projects.map((p,i)=>'<article class="project-card" id="project-'+p.id+'"><div class="poster">'+poster(i)+'<button class="poster-bug" data-bug="'+p.id+'" style="left:'+bugPos[i][0]+'%;top:'+bugPos[i][1]+'%" aria-label="Collect bug on '+esc(p.name)+'">'+bugArt+'</button></div><div class="project-body"><h3>'+esc(p.name)+'</h3><p>'+short[i]+'</p><div class="project-links">'+external(p.url,'GitHub repository')+'<details class="project-more"><summary>Details</summary><p>'+esc(p.detail)+'</p></details></div></div></article>').join('');
// One bug appears after five seconds, lives for five seconds, then vanishes.
// Pause while the gallery is off screen or the tab is hidden.
let caught=0,spawnTimer=0,lifeTimer=0,currentBug=null,inView=false;
const bugs=$$('.poster-bug'),posters=$$('.project-card .poster');
bugs.forEach(b=>{b.hidden=true;b.style.removeProperty('left');b.style.removeProperty('top')});
function hideBug(){
 clearTimeout(lifeTimer);lifeTimer=0;
 if(currentBug){currentBug.hidden=true;currentBug.classList.remove('live');currentBug=null}
}
function schedule(delay=5000){
 clearTimeout(spawnTimer);spawnTimer=0;
 if(inView&&!document.hidden)spawnTimer=setTimeout(spawnBug,delay);
}
function spawnBug(){
 hideBug();
 const visible=posters.map((el,i)=>({el,i,r:el.getBoundingClientRect()})).filter(o=>o.r.bottom>85&&o.r.top<innerHeight-35&&o.r.width>70);
 if(!visible.length){schedule(1000);return}
 const {r,i}=visible[Math.floor(Math.random()*visible.length)];
 const b=bugs[i],lo=Math.max(22,85-r.top),hi=Math.min(r.height-22,innerHeight-22-r.top);
 if(hi<=lo){schedule(1000);return}
 b.style.left=(22+Math.random()*(r.width-44))+'px';
 b.style.top=(lo+Math.random()*(hi-lo))+'px';
 b.hidden=false;b.classList.add('live');currentBug=b;
 lifeTimer=setTimeout(()=>{hideBug();schedule()},5000);
}
bugs.forEach(b=>b.addEventListener('click',()=>{
 if(b!==currentBug)return;
 caught++;$('#bug-count').textContent='Bugs found · '+caught;
 hideBug();schedule();
}));
function syncBugs(){clearTimeout(spawnTimer);hideBug();if(inView&&!document.hidden)schedule()}
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;syncBugs()},{threshold:.08}).observe($('#projects'));
document.addEventListener('visibilitychange',syncBugs);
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
$('#folder-grid').innerHTML=certs.map(c=>'<details class="folder"><summary><div class="cert-poster" style="--cert-a:'+c[3]+';--cert-b:'+c[4]+'"><div class="diploma"><small>'+esc(c[1])+'</small><strong>'+esc(c[0])+'</strong><span class="seal"></span></div></div><div class="folder-label">'+esc(c[0])+'</div></summary><div class="folder-content">'+external(c[2],'Verify credential')+'</div></details>').join('');

const nav=$('#navigation'), menu=$('.menu-toggle');
const bar=$('.topbar');function updateBar(){bar.classList.toggle('scrolled',window.scrollY>Math.max(30,$('.hero').clientHeight-70))}window.addEventListener('scroll',updateBar,{passive:true});updateBar();
menu.addEventListener('click',()=>{const on=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(on))});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const panel=$('#whisker-panel'),cat=$('#cat-button'),log=$('#chat-log');
let tourIndex=-1, online=false, busy=false;
const chatHistory=[];
function remember(q,a){chatHistory.push({role:"user",content:q},{role:"assistant",content:a});if(chatHistory.length>8)chatHistory.splice(0,chatHistory.length-8)}
function openCat(){const greeting=$('#cat-greeting');if(greeting)greeting.hidden=true;panel.hidden=false;cat.setAttribute('aria-expanded','true');if(!log.children.length)say('Oh. A visitor. I’m Whisker, the museum cat. Ask me about Krisha or start a tour.')}
function closeCat(){panel.hidden=true;cat.setAttribute('aria-expanded','false');stopTour()}
function say(text,user,href){
 const b=document.createElement('div');b.className='bubble'+(user?' user':'');b.textContent=text;
 if(href){const a=document.createElement('a');a.href=href;a.textContent=' Explore ↗';if(href.startsWith('http')){a.target='_blank';a.rel='noopener'}b.appendChild(a)}
 log.appendChild(b);log.scrollTop=log.scrollHeight;
}
cat.addEventListener('click',()=>panel.hidden?openCat():closeCat());
$('#shore-cat').addEventListener('click',()=>panel.hidden?openCat():closeCat());
new IntersectionObserver(([entry])=>document.body.classList.toggle('shore-visible',entry.isIntersecting),{threshold:.25}).observe($('.hero'));$('#close-chat').addEventListener('click',closeCat);
const stops=[
 ['#home','Welcome to the shore. That’s Krisha enjoying the shore. I was about to nap here.'],
 ['#museum','Here are the four museum exhibits. Select one to explore it.'],
 ['#projects','These are Krisha’s featured projects. Each links to its repository.'],
 ['#skills','The graph groups Krisha’s skills from her résumé. Select a category to explore it.'],
 ['#certifications','Open the folders to view the credentials.'],
 ['#contact','Here’s how to reach Krisha. That’s the tour. Nap time for me.']
];
function goTour(i){tourIndex=i;$('#tour-controls').hidden=false;$('#tour-progress').textContent='Tour '+(i+1)+' / '+stops.length;$('#tour-prev').disabled=i===0;$('#tour-next').textContent=i===stops.length-1?'Finish':'Next →';$(stops[i][0]).scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});say(stops[i][1])}
function startTour(){openCat();goTour(0)}
function stopTour(){tourIndex=-1;$('#tour-controls').hidden=true}
$('#tour-button').addEventListener('click',startTour);
$('#tour-prev').addEventListener('click',()=>{if(tourIndex>0)goTour(tourIndex-1)});
$('#tour-next').addEventListener('click',()=>{if(tourIndex===stops.length-1)stopTour();else if(tourIndex>=0)goTour(tourIndex+1)});
$('#tour-stop').addEventListener('click',()=>{stopTour();say('Tour ended. Feel free to wander.')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden&&!dialog.open){closeCat();(document.body.classList.contains('shore-visible')?$('#shore-cat'):cat).focus()}});
function localAnswer(q){
 const s=q.toLowerCase();
 const aliases=[[/uniresolve|hackathon|union bank|complaint|award/,'uniresolve'],[/niti|saathi|gig worker|informal worker/,'niti'],[/wealthwise|retirement|pension/,'wealthwise'],[/credit card|fraud detection|fraud project/,'fraud']];
 for(const [re,id] of aliases)if(re.test(s)){const p=D.projects.find(x=>x.id===id);return [p.name+' — '+p.summary+' '+p.detail,p.url]}
 const matches=[
 [/patent|invention/,D.facts[1]],[/paper|publication|ieee|research/,D.facts[2]],[/leetcode|coding problem/,D.facts[4]],[/certif|credential|mckinsey|aws/,D.facts[5]],[/email|contact|linkedin|reach|phone/,D.facts[6]],[/skill|tech stack|language|python|machine learning/,D.facts[7]],[/education|college|about|who is|krisha|degree/,D.facts[0]]
 ];
 for(const [re,f] of matches)if(re.test(s))return [f.text,f.href];
 if(/project|portfolio|work/.test(s))return ['The featured projects are UniResolve, Niti Saathi, WealthWise and Credit Card Fraud Detection. Open the project collection to explore them.','#projects'];
 return ['I can help with Krisha’s projects, research, skills, awards or contact details. Try asking about UniResolve or the IEEE paper.','#museum'];
}
if(location.protocol==='http:'||location.protocol==='https:')fetch('/api/status').then(r=>r.ok?r.json():null).then(s=>{online=!!(s&&s.ai);$('#chat-mode').textContent=online?'AI chat':'Portfolio Q&A'}).catch(()=>{});
$('#chat-form').addEventListener('submit',async e=>{
 e.preventDefault();const input=$('#chat-input'),q=input.value.trim();if(!q||busy)return;input.value='';say(q,true);busy=true;
 if(online){
  try{const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,history:chatHistory})});if(!r.ok)throw new Error();const out=await r.json();say(out.answer);remember(q,out.answer);busy=false;return}catch(err){say('Live chat is unavailable. I’ll check the portfolio notes.')}
 }
 const answer=localAnswer(q);say(answer[0],false,answer[1]);remember(q,answer[0]);busy=false;
});
})();

