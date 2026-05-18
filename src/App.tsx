import React, { useState } from 'react'
import logo from "./assets/Lestar IT - logo (1).png"
import './App.css'

function App() {

  return (
    <>
      <nav>
        <img src={logo} alt="Lestar IT logo" />
        <ul>
          <li><a href="#me">O mnie</a></li>
          <li><a href="#prices">Cennik</a></li>
          <li><a href="#contact">Kontakt</a></li>
        </ul>
      </nav>
      <div className="scene">
<main style={{"--howMany":"5"} as React.CSSProperties}>
        <div style={{"--number":"1"} as React.CSSProperties} className="card">
          <div className="card-inner">
            <div className="card-front">
              <div className="service-icon">📈</div>
              <h3>Pozycjonowanie strony</h3>
            </div>
            <div className="card-back">
              <p>Zoptymalizuję Twoją witrynę pod kątem Google, zwiększając widoczność i ruch organiczny.</p>
              <div className="back-graphic">🎯</div>
            </div>
          </div>
        </div>
        <div style={{"--number":"2"} as React.CSSProperties} className="card">
          <div className="card-inner">
            <div className="card-front">Front Side</div>
            <div className="card-back">Back Side</div>
          </div>
        </div>
        <div style={{"--number":"3"} as React.CSSProperties} className="card">
          <div className="card-inner">
            <div className="card-front">Front Side</div>
            <div className="card-back">Back Side</div>
          </div>
        </div>
        <div style={{"--number":"4"} as React.CSSProperties} className="card">
          <div className="card-inner">
            <div className="card-front">Front Side</div>
            <div className="card-back">Back Side</div>
          </div>
        </div>
        <div style={{"--number":"5"} as React.CSSProperties} className="card">
          <div className="card-inner">
            <div className="card-front">Front Side</div>
            <div className="card-back">Back Side</div>
          </div>
        </div>
        
      </main>
      </div>
      
      <div className="card-main">

      </div>
    </>
  )
}

export default App
