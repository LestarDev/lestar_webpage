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
        <div style={{"--number":"1"} as React.CSSProperties} className="card"></div>
        <div style={{"--number":"2"} as React.CSSProperties} className="card"></div>
        <div style={{"--number":"3"} as React.CSSProperties} className="card"></div>
        <div style={{"--number":"4"} as React.CSSProperties} className="card"></div>
        <div style={{"--number":"5"} as React.CSSProperties} className="card"></div>
        
      </main>
      </div>
      
      <div className="card-main">

      </div>
    </>
  )
}

export default App
