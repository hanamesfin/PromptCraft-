import React, {useState, useEffect} from 'react'

function simpleAnalyze(text){
  // naive heuristics to extract tone / constraints / format
  const lower = text.toLowerCase()
  const tone = ['elegant','playful','friendly','technical','confident'].find(t=> lower.includes(t)) || 'neutral'
  const wc = (text.match(/\b\d+\s*words?\b/)||[])[0] || ''
  const format = ['bullets','markdown','html','json','code'].find(f=> lower.includes(f)) || ''
  const constraints = []
  if(lower.includes('concise')|| lower.includes('short')) constraints.push('concise')
  if(lower.includes('detailed')|| lower.includes('in depth')) constraints.push('detailed')
  if(lower.includes('mobile')|| lower.includes('responsive')) constraints.push('mobile-first')
  return {tone, wc, format, constraints}
}

export default function OutcomePreview(){
  const [preview, setPreview] = useState('Start typing — the AI-ready prompt will assemble here.')
  const [analysis, setAnalysis] = useState({tone:'—', wc:'—', format:'—', constraints:[]})
  useEffect(()=>{
    const h = (e)=>{
      const t = e.detail.text || ''
      // build assembled prompt:
      const assembled = t.trim() || '...'
      setPreview(assembled)
      setAnalysis(simpleAnalyze(t))
      // push to history
      const hist = JSON.parse(localStorage.getItem('pc-history')||'[]')
      if(t.trim()){
        hist.unshift({text:t, at: new Date().toISOString()})
        localStorage.setItem('pc-history', JSON.stringify(hist.slice(0,20)))
        window.dispatchEvent(new CustomEvent('history.update',{detail:{history:hist}}))
      }
    }
    window.addEventListener('preview.update', h)
    // initial
    window.dispatchEvent(new CustomEvent('preview.update',{detail:{text: localStorage.getItem('pc-draft') || ''}}))
    return ()=> window.removeEventListener('preview.update', h)
  },[])

  useEffect(()=>{
    const onAnalyze = (e)=>{
      const res = simpleAnalyze(e.detail.text || '')
      setAnalysis(res)
      setPreview(e.detail.text || '')
    }
    window.addEventListener('analyze.request', onAnalyze)
    return ()=> window.removeEventListener('analyze.request', onAnalyze)
  },[])

  useEffect(()=>{
    const onAIResult = (e)=>{
      if(e.detail && e.detail.result){
        setPreview(e.detail.result)
      }
    }
    window.addEventListener('ai.result', onAIResult)
    return ()=> window.removeEventListener('ai.result', onAIResult)
  },[])

  return (
    <div className="glass preview-area">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{fontWeight:700}}>Live Outcome Preview</div>
        <div className="small">Edits here push back to the builder</div>
      </div>

      <div style={{marginTop:12, minHeight:90}}>
        <div style={{padding:12, borderRadius:10, background:'rgba(0,0,0,0.02)'}}>{preview}</div>
      </div>

      <div style={{display:'flex', gap:12, marginTop:12}}>
        <div className="small"><strong>Tone:</strong> {analysis.tone}</div>
        <div className="small"><strong>Format:</strong> {analysis.format || '—'}</div>
        <div className="small"><strong>Constraints:</strong> {analysis.constraints.join(', ') || '—'}</div>
      </div>
    </div>
  )
}
