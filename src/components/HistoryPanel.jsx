import React, {useState, useEffect} from 'react'

export default function HistoryPanel(){
  const [history, setHistory] = useState(JSON.parse(localStorage.getItem('pc-history')||'[]'))
  useEffect(()=>{
    const h = (e)=>{
      setHistory(JSON.parse(localStorage.getItem('pc-history')||'[]'))
    }
    window.addEventListener('history.update', h)
    return ()=> window.removeEventListener('history.update', h)
  },[])
  return (
    <div className="glass history">
      <div style={{fontWeight:700}}>History</div>
      <div style={{marginTop:8}}>
        {history.length===0 && <div className="small">No saved prompts yet — start typing to auto-save.</div>}
        {history.map((h, idx)=>(
          <div key={h.at} style={{display:'flex',justifyContent:'space-between',padding:'8px 0', borderBottom:'1px dashed rgba(0,0,0,0.04)'}}>
            <div style={{maxWidth:520}} className="small">{h.text.slice(0,120)}{h.text.length>120?'...':''}</div>
            <div style={{display:'flex',gap:8}}>
              <button className="btn" onClick={()=>{ localStorage.setItem('pc-draft', h.text); window.dispatchEvent(new CustomEvent('preview.update',{detail:{text:h.text}})) }}>Load</button>
              <button className="btn" onClick={()=>{
                const arr = JSON.parse(localStorage.getItem('pc-history')||'[]').filter(x=> x.at !== h.at)
                localStorage.setItem('pc-history', JSON.stringify(arr))
                window.dispatchEvent(new CustomEvent('history.update',{detail:{history:arr}}))
              }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
