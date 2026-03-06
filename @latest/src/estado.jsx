import { useState } from "react";

function Estado() {
const [Numero, setNumero] = useState(0); //Estado numerico
  return (
    <div>
        <h3> Contador: {Numero}</h3>
        <button onClick={() => setNumero(Numero + 1)}></button>
        <button onClick={() => setNumero(Numero - 1)}></button>
        <button onClick={() => setNumero(0)}></button>
    </div>
  )
}

export default Estado;