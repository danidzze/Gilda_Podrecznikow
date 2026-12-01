import {product} from '../dane.js'
import './App.css'

function App() {
  return (
    <div className="container py-4 text-center">
          <h1>{product.id}</h1>
    <p>{product.tytul}</p>
    <p>{product.przedmiot}</p>
    <p>{product.klasa}</p>
    <p>{product.cena}</p>
    <p>{product.stan}</p>
    <p>{product.sprzedana}</p>

    </div>
  )
}

export default App
