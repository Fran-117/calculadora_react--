import { useState } from 'react'
import './App.css'
import {Sumar, Restar, Multiplicar, Dividir} from './operaciones'

function App() {
  const [num1, setNum1] = useState(0)
  const [den1, setDen1] = useState(0)
  const [num2, setNum2] = useState(0)
  const [den2, setDen2] = useState(0)
  
  return (
    <>
      <h1>Calculadora de Fracciones</h1>

      <div className="Contenedor-tabla">
        <table>
          <thead>
            <tr>
              <th>Fracción 1</th>
              <th>Fracción 2</th>
            </tr>
          </thead>


        </table>
      </div>
    </>
  )
}

export default App
