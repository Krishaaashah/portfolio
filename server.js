// Optional local server. Node.js 18+; no dependencies.
'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {configured,validInput,answerChat,makeLimiter}=require('./chat-service.js');
const root=__dirname,port=Number(process.env.PORT||3000),allow=makeLimiter();
const publicFiles=new Set(['index.html','styles.css','scene.js','avatar-3d.js','whisker-3d.js','app.js','data.js','shore.css','gallery.css','gallery-art.js']);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.pdf':'application/pdf','.svg':'image/svg+xml'};
function json(res,status,value){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(value))}
async function chat(req,res){
 if(!configured())return json(res,503,{error:'AI chat is not configured.'});
 if(!String(req.headers['content-type']||'').startsWith('application/json'))return json(res,415,{error:'JSON required.'});
 if(req.headers.origin){
  try{if(new URL(req.headers.origin).host!==req.headers.host)return json(res,403,{error:'Origin rejected.'})}
  catch(e){return json(res,403,{error:'Origin rejected.'})}
 }
 if(!allow(req.socket.remoteAddress||'unknown'))return json(res,429,{error:'Please try again in a minute.'});
 let body='';for await(const chunk of req){body+=chunk;if(body.length>18000)return json(res,413,{error:'Request too large.'})}
 let data;try{data=JSON.parse(body)}catch(e){return json(res,400,{error:'Invalid JSON.'})}
 const input=validInput(data);
 if(!input)return json(res,400,{error:'Question required.'});
 try{return json(res,200,await answerChat(input))}
 catch(e){console.error('Chat request failed:',e.message);return json(res,502,{error:'Chat unavailable.'})}
}
http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');
  if(url.pathname==='/api/status'&&req.method==='GET')return json(res,200,{ai:configured()});
  if(url.pathname==='/api/chat'&&req.method==='POST')return await chat(req,res);
  if(req.method!=='GET'&&req.method!=='HEAD')return json(res,405,{error:'Method not allowed.'});
  const rel=decodeURIComponent(url.pathname).replace(/^\/+/,'')||'index.html';
  if(!publicFiles.has(rel)&&!/^assets\/[A-Za-z0-9_-]+\.(png|pdf|svg)$/.test(rel))return json(res,404,{error:'Not found.'});
  const file=path.resolve(root,rel);
  if(!file.startsWith(root+path.sep))return json(res,403,{error:'Forbidden.'});
  const stat=fs.statSync(file);if(!stat.isFile())throw new Error('Not a file');
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Content-Length':stat.size,'X-Content-Type-Options':'nosniff'});
  if(req.method==='HEAD')return res.end();fs.createReadStream(file).pipe(res);
 }catch(e){if(!res.headersSent)json(res,404,{error:'Not found.'});else res.end()}
}).listen(port,'127.0.0.1',()=>console.log('Coastal AI Museum: http://localhost:'+port+(configured()?' (AI chat enabled)':' (local Q&A)')));
