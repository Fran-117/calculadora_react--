import { useState } from 'react'
import './App.css'
import {Sumar, Restar, Multiplicar, Dividir} from './operaciones'

function App() {
  const [num1, setNum1] = useState(0)
  const [den1, setDen1] = useState(0)
  const [num2, setNum2] = useState(0)
  const [den2, setDen2] = useState(0)
  const [Resultado, setResultado] = useState(null)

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

          <tbody>
            <tr>
              <td>
                <input type="number" placeholder="Numerador" onChange={(e) => setNum1(parseInt(e.target.value))} />
              </td>
              <td>
                <input type="number" placeholder="Numerador" onChange={(e) => setNum2(parseInt(e.target.value))} />
              </td>
            </tr>
            <tr>
              <td>
                <input type="number" placeholder="Denominador" onChange={(e) => setDen1(parseInt(e.target.value))} />
              </td>
              <td>
                <input type="number" placeholder="Denominador" onChange={(e) => setDen2(parseInt(e.target.value))} />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="Contenedor-botones">
        <button onClick={() => setResultado(Sumar(num1, den1, num2, den2))}>Sumar</button>
        <button onClick={() => setResultado(Restar(num1, den1, num2, den2))}>Restar</button>
        <button onClick={() => setResultado(Multiplicar(num1, den1, num2, den2))}>Multiplicar</button>
        <button onClick={() => setResultado(Dividir(num1, den1, num2, den2))}>Dividir</button>
      </div>

      <h2>El resultado es: {Resultado}</h2>
    </>
  )
}

export default App
