import React, {useState, useEffect, useRef} from 'react'
import {motion} from 'framer-motion'

import PromptBuilder from './components/PromptBuilder'
import OutcomePreview from './components/OutcomePreview'
import RightCard from './components/RightCard'
import HistoryPanel from './components/HistoryPanel'

export default function App(){
  const [theme, setTheme] = useState(localStorage.getItem('pc-theme') || 'light')
  useEffect(()=>{ document.documentElement.setAttribute('data-theme', theme); localStorage.setItem('pc-theme', theme) },[theme])

  return (
    <div>
      <header className="header">
        <div style={{fontWeight:700, fontSize:20}}>PromptCraft<span style={{color:'var(--accent)',marginLeft:8}}>™</span></div>
        <div style={{display:'flex',gap:8}}>
          <button className="btn" onClick={()=>setTheme(t=>t==='light'?'dark':'light')}>Theme</button>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div style={{flex:1}}>
            <h1 style={{fontSize:48, margin:0}}>Clarity. Engineered.</h1>
            <p className="lead">Turn a single thought into a crystal-clear instruction for any AI — instantly.</p>
            <div style={{marginTop:16}}>
              <button className="cta">Craft My First Prompt</button>
            </div>
          </div>

          <div style={{width:320}}>
            <div className="glass card">
              <div style={{fontWeight:600}}>Live Mind Map</div>
              <div className="small" style={{marginTop:8}}>Visual keywords and tones updated as you type.</div>
            </div>
          </div>
        </section>

        <section className="workspace">
          <div className="left-col">
            <OutcomePreview />
            <PromptBuilder />
            <HistoryPanel />
          </div>

          <aside className="right-col">
            <RightCard />
            <div className="card glass">
              <div style={{fontWeight:600}}>Explore & Boost</div>
              <div className="small" style={{marginTop:8}}>Click boosters to instantly add clarifying language.</div>
              <div style={{display:'flex',gap:8,flexWrap:'wrap', marginTop:12}}>
                {['Make concise','Add CTA','Make technical','Luxury tone','3 bullets','Include specs'].map(b=>(
                  <button key={b} className="chip" onClick={()=>{
                    const ev = new CustomEvent('addBooster',{detail:b});
                    window.dispatchEvent(ev);
                  }}>{b}</button>
                ))}
              </div>
            </div>

            <div className="card glass">
              <div style={{fontWeight:600}}>Themes</div>
              <div className="small" style={{marginTop:8}}>Light / Dark and 12 curated palettes (customizable soon).</div>
            </div>
          </aside>
        </section>
      </main>

      <footer style={{padding:20, textAlign:'center', color:'var(--muted)'}}>PromptCraft™ — Prototype • Launch-ready assets included</footer>
    </div>
  )
}
