'use strict';
module.exports=function status(req,res){
 if(req.method!=='GET')return res.status(405).json({error:'Method not allowed.'});
 res.setHeader('Cache-Control','no-store');
 return res.status(200).json({ai:!!process.env.OPENAI_API_KEY});
};
