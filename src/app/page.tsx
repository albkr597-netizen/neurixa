'use client'
import { useState } from 'react'
export default function Neurixa(){
  const [input,setInput]=useState('');
  const [output,setOutput]=useState('');
  const [loading,setLoading]=useState(false);
  const generate=()=>{
    if(!input.trim()) return;
    setLoading(true);
    setTimeout(()=>{
      setOutput(`✨ NEURIXA AI - وصف احترافي:\n\n${input}\n\nهذا المنتج الثوري يجمع بين الأناقة والجودة العالية. مصنوع من مواد فاخرة ليدوم طويلاً ويمنحك تجربة لا مثيل لها.\n\n🔥 المميزات:\n• جودة عالية 100%\n• تصميم عصري فاخر\n• يدوم طويلاً\n• مناسب كهدية فاخرة\n\n💎 اطلبه الآن قبل نفاد الكمية!`);
      setLoading(false);
    },1000)
  }
  return (
    <div style={{minHeight:'100vh',background:'#020617',color:'white',padding:'20px',fontFamily:'system-ui'}}>
      <div style={{maxWidth:'700px',margin:'0 auto'}}>
        <h1 style={{fontSize:'48px',fontWeight:'900',textAlign:'center',background:'linear-gradient(90deg,#0ea5e9,#8b5cf6,#ec4899)',WebkitBackgroundClip:'text',color:'transparent',marginTop:'40px'}}>NEURIXA</h1>
        <p style={{textAlign:'center',opacity:0.6,letterSpacing:'4px',marginTop:'-10px'}}>INTELLIGENCE. EVOLVED.</p>
        <div style={{marginTop:'40px',background:'#0f172a',padding:'25px',borderRadius:'20px',border:'1px solid #1e293b'}}>
          <textarea value={input} onChange={e=>setInput(e.target.value)} placeholder="اكتب وصف منتجك البسيط... مثلاً: حذاء رياضي أسود" style={{width:'100%',height:'120px',padding:'15px',borderRadius:'14px',background:'#020617',color:'white',border:'1px solid #334155',outline:'none',fontSize:'16px'}}/>
          <button onClick={generate} style={{width:'100%',marginTop:'15px',padding:'16px',borderRadius:'14px',background:'linear-gradient(90deg,#0ea5e9,#8b5cf6)',border:'none',color:'white',fontWeight:'bold',fontSize:'16px'}}>{loading?'⏳ NEURIXA يكتب...':'🚀 ولّد الوصف بـ NEURIXA AI'}</button>
          {output && <div style={{marginTop:'20px',padding:'20px',background:'#020617',borderRadius:'14px',whiteSpace:'pre-wrap',lineHeight:'1.9',border:'1px solid #1e293b'}}>{output}</div>}
        </div>
        <p style={{textAlign:'center',marginTop:'30px',opacity:0.3,fontSize:'12px'}}>Neurixa V1 • Built by Bkar • Ready for Vercel</p>
      </div>
    </div>
  )
}
