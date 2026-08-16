import { use, useState } from "react";
import "./App.css";

import Calculadora from "./components/Calculadora";

function App () {
  return (
    <div id='app'>
      <h1 className='title'>Calculadora-IFRN</h1>

      <Calculadora />
      
      <footer className='footer'>
        <p>Fabrício Osório e Heitor Ferreira, 2026</p>
      </footer>
    </div>
  )
}

export default App