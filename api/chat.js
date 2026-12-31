'use strict';
const {configured,validInput,answerChat,makeLimiter,chatErrorCode}=require('../chat-service.js');
const allow=makeLimiter();
module.exports=async function chat(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed.'});
 if(!configured())return res.status(503).json({error:'config'});
 if(!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(415).json({error:'JSON required.'});
 if(req.headers.origin){
  try{if(new URL(req.headers.origin).host!==req.headers.host)return res.status(403).json({error:'origin'})}
  catch(e){return res.status(403).json({error:'origin'})}
 }
 const ip=String(req.headers['x-vercel-forwarded-for']||req.socket.remoteAddress||'unknown').split(',')[0].trim();
 if(!allow(ip))return res.status(429).json({error:'rate'});
 let body=req.body;
 if(typeof body==='string'){try{body=JSON.parse(body)}catch(e){return res.status(400).json({error:'Invalid JSON.'})}}
 if(!body||JSON.stringify(body).length>18000)return res.status(400).json({error:'Invalid request.'});
 const input=validInput(body);
 if(!input)return res.status(400).json({error:'Question required.'});
 try{return res.status(200).json(await answerChat(input))}
 catch(e){const code=chatErrorCode(e);console.error('Chat failed:',code);return res.status(502).json({error:code})}
};
