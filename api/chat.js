'use strict';
const {configured,validInput,answerChat,makeLimiter}=require('../chat-service.js');
const allow=makeLimiter();
module.exports=async function chat(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed.'});
 if(!configured())return res.status(503).json({error:'AI chat is not configured.'});
 if(!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(415).json({error:'JSON required.'});
 if(req.headers.origin){
  try{if(new URL(req.headers.origin).host!==req.headers.host)return res.status(403).json({error:'Origin rejected.'})}
  catch(e){return res.status(403).json({error:'Origin rejected.'})}
 }
 const ip=String(req.headers['x-vercel-forwarded-for']||req.socket.remoteAddress||'unknown').split(',')[0].trim();
 if(!allow(ip))return res.status(429).json({error:'Please try again in a minute.'});
 let body=req.body;
 if(typeof body==='string'){try{body=JSON.parse(body)}catch(e){return res.status(400).json({error:'Invalid JSON.'})}}
 if(!body||JSON.stringify(body).length>18000)return res.status(400).json({error:'Invalid request.'});
 const input=validInput(body);
 if(!input)return res.status(400).json({error:'Question required.'});
 try{return res.status(200).json(await answerChat(input))}
 catch(e){return res.status(502).json({error:'Chat unavailable.'})}
};
