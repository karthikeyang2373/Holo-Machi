import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
dotenv.config();
const app=express();const __dirname=path.dirname(fileURLToPath(import.meta.url));
app.use(cors());app.use(express.json({limit:'20kb'}));
app.post('/api/chat',async(req,res)=>{
  const message=String(req.body?.message||'').trim();
  if(!message)return res.status(400).json({error:'Please enter a message.'});
  if(message.length>2000)return res.status(413).json({error:'Message is too long.'});
  if(!process.env.GROQ_API_KEY)return res.status(503).json({error:'GROQ_API_KEY is missing. Add it to your local .env file and restart the server.'});
  try{
    const response=await fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',headers:{'Authorization':`Bearer ${process.env.GROQ_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.GROQ_MODEL||'llama-3.3-70b-versatile',messages:[{role:'system',content:'You are Holo Machi, a friendly, clear and helpful AI teacher and technology assistant. Explain concepts simply, use examples, and keep answers concise unless the user asks for detail.'},{role:'user',content:message}],temperature:.65,max_tokens:900})});
    const data=await response.json();
    if(!response.ok)throw new Error(data.error?.message||'Groq API request failed');
    const reply=data.choices?.[0]?.message?.content?.trim();
    if(!reply)throw new Error('The AI returned an empty response.');
    res.json({reply});
  }catch(error){console.error('AI request error:',error.message);res.status(502).json({error:error.message||'AI service unavailable.'});}
});
app.use(express.static(path.join(__dirname,'dist')));
app.get('*',(req,res)=>res.sendFile(path.join(__dirname,'dist','index.html')));
const port=process.env.PORT||3000;app.listen(port,()=>console.log(`Holo Machi server running on http://localhost:${port}`));