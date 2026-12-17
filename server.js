import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';

const app = express();
app.use(cors());
app.use(express.json({limit:'1mb'}));

async function gemini(prompt) {
  if (!process.env.GEMINI_API_KEY) return '[Gemini belum dikonfigurasi]';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;
  const r = await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:prompt}]}]})});
  if(!r.ok) throw new Error('Gemini API error: '+r.status);
  const d=await r.json(); return d.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('\n') || '';
}
async function claude(prompt) {
  if (!process.env.ANTHROPIC_API_KEY) return '[Claude belum dikonfigurasi]';
  const c=new Anthropic({apiKey:process.env.ANTHROPIC_API_KEY});
  const r=await c.messages.create({model:'claude-3-5-sonnet-latest',max_tokens:1800,messages:[{role:'user',content:prompt}]});
  return r.content.map(x=>x.text||'').join('\n');
}
async function chatgpt(prompt) {
  if (!process.env.OPENAI_API_KEY) return '[OpenAI belum dikonfigurasi]';
  const c=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
  const r=await c.chat.completions.create({model:'gpt-4o-mini',messages:[{role:'user',content:prompt}]});
  return r.choices[0]?.message?.content || '';
}
app.get('/health',(_,res)=>res.json({ok:true,service:'ANIMASI AI Orchestrator'}));
app.post('/api/collaborate',async(req,res)=>{
  const {idea,style='Animasi 3D sinematik',quality='HD',duration='15 detik'}=req.body||{};
  if(typeof idea!=='string'||!idea.trim()) return res.status(400).json({error:'Ide animasi wajib diisi.'});
  try {
    const concept=await gemini(`Anda adalah sutradara animasi. Buat konsep, logline, karakter, dunia, dan alur untuk ide: ${idea}. Gaya: ${style}. Durasi: ${duration}.`);
    const storyboard=await claude(`Kembangkan konsep berikut menjadi storyboard 5-8 adegan. Sertakan aksi, kamera, pencahayaan, suasana, dan transisi.\n${concept}`);
    const production=await chatgpt(`Periksa storyboard dan buat paket prompt produksi: prompt karakter 3D, environment, tiap adegan, kamera, gerakan, audio, serta checklist konsistensi. Target kualitas ${quality}. Jangan mengklaim render telah dilakukan.\nKonsep:\n${concept}\nStoryboard:\n${storyboard}`);
    res.json({result:`KONSEP — GEMINI\n${concept}\n\nSTORYBOARD — CLAUDE\n${storyboard}\n\nPAKET PRODUKSI — CHATGPT\n${production}\n\nTARGET OUTPUT: ${quality}\nDURASI: ${duration}\nSTATUS: Paket perencanaan selesai. Rendering 3D/video belum dijalankan; sambungkan render worker/provider untuk tahap produksi.`});
  } catch(e) { console.error(e); res.status(502).json({error:'Kolaborasi AI gagal. Periksa konfigurasi API dan log server.'}); }
});
const port=process.env.PORT||3000;
app.listen(port,()=>console.log(`ANIMASI backend listening on ${port}`));
