import React, {useState, useEffect} from 'react'

export default function RightCard(){
  const [under, setUnder] = useState({role:'—', task:'—', constraints:'—', format:'—', tone:'—'})
  useEffect(()=>{
    const h = (e)=>{
      const t = e.detail.text || ''
      const lower = t.toLowerCase()
      const role = ['designer','developer','writer','marketer'].find(r=> lower.includes(r)) || 'assistant'
      const task = t.split('\n')[0] || (t.slice(0,80) + (t.length>80? '...':''))
      const constraints = []
      if(lower.includes('200 words')|| lower.includes('150-word')) constraints.push('word count')
      if(lower.includes('bullets')) constraints.push('bullets')
      const format = ['html','markdown','json','code'].find(f=> lower.includes(f)) || ''
      const tone = ['elegant','playful','friendly','technical','confident'].find(x=> lower.includes(x)) || 'neutral'
      setUnder({role, task, constraints: constraints.join(', ')||'—', format: format||'—', tone})
    }
    window.addEventListener('preview.update', h)
    return ()=> window.removeEventListener('preview.update', h)
  },[])

  return (
    <div className="card glass" id="understandingCard">
      <div style={{fontWeight:700}}>What the Bot Understands</div>
      <div style={{marginTop:8}}>
        <div style={{display:'flex',justifyContent:'space-between'}}><div className="small">Role</div><div>{under.role}</div></div>
        <div style={{display:'flex',justifyContent:'space-between'}}><div className="small">Task</div><div style={{maxWidth:180, textAlign:'right'}}>{under.task}</div></div>
        <div style={{display:'flex',justifyContent:'space-between'}}><div className="small">Constraints</div><div>{under.constraints}</div></div>
        <div style={{display:'flex',justifyContent:'space-between'}}><div className="small">Format</div><div>{under.format}</div></div>
        <div style={{display:'flex',justifyContent:'space-between'}}><div className="small">Tone</div><div>{under.tone}</div></div>
      </div>

      <div style={{display:'flex',gap:8, marginTop:12}}>
        <button className="btn" onClick={()=>{
          const text = localStorage.getItem('pc-draft')||''
          window.prompt('Edit structured prompt (copy/paste back to builder):', text)
        }}>Edit Structured</button>
        <button className="btn primary" onClick={()=>{
          // Try with AI: if api key present in localStorage, call; else simulate
          const maybeKey = localStorage.getItem('pc_openai_key')
          const prompt = localStorage.getItem('pc-draft')||''
          if(!prompt.trim()){ alert('No prompt to send.'); return; }
          if(maybeKey){
            // emit event for consumer (handled in index-level)
            window.dispatchEvent(new CustomEvent('try.ai',{detail:{text:prompt, apiKey: maybeKey}}))
          } else {
            // simulate
            window.dispatchEvent(new CustomEvent('try.ai',{detail:{text:prompt}}))
          }
        }}>Try with AI</button>
      </div>
    </div>
  )
}
