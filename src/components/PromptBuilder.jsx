import React, {useState, useEffect, useRef} from 'react'

export default function PromptBuilder(){
  const [text,setText] = useState(localStorage.getItem('pc-draft') || '')
  const [suggestions,setSuggestions] = useState(['be concise','use 3 bullets','luxury tone'])
  const [format,setFormat] = useState('')

  useEffect(()=>{
    localStorage.setItem('pc-draft', text)
    // dispatch preview update
    window.dispatchEvent(new CustomEvent('preview.update',{detail:{text}}))
  },[text])

  useEffect(()=>{
    const onBooster = (e) => {
      setText(t => (t + (t? '\n':'') + e.detail))
    }
    window.addEventListener('addBooster', onBooster)
    return ()=> window.removeEventListener('addBooster', onBooster)
  },[])

  return (
    <div className="glass input-area">
      <label className="label" style={{fontWeight:600}}>Speak to the AI (ChatGPT-style)</label>
      <textarea className="textarea" id="promptInput" value={text} onChange={e=>setText(e.target.value)} placeholder="e.g. Write a 150-word product description for a luxury watch. Use elegant tone, 3 short bullets, and include a call-to-action."></textarea>

      <div style={{display:'flex',justifyContent:'space-between', marginTop:10}}>
        <div style={{display:'flex',gap:8}}>
          {suggestions.map(s=>(
            <button key={s} className="chip" onClick={()=>setText(t=> (t + (t? '\n':'') + s))}>{s}</button>
          ))}
        </div>

        <div style={{display:'flex',gap:8}}>
          <select className="select" value={format} onChange={e=>setFormat(e.target.value)}>
            <option value="">Preferred format</option>
            <option value="bullets">Bulleted list</option>
            <option value="html">HTML</option>
            <option value="markdown">Markdown</option>
          </select>
          <button className="btn" onClick={()=>{
            // Analyze (simulate)
            window.dispatchEvent(new CustomEvent('analyze.request',{detail:{text}}))
            alert('Analyze requested — preview will update.')
          }}>Analyze</button>
          <button className="btn primary" onClick={async ()=>{
            // Try with AI — emit event
            window.dispatchEvent(new CustomEvent('try.ai',{detail:{text, format}}))
          }}>Try with AI</button>
        </div>
      </div>
    </div>
  )
}
