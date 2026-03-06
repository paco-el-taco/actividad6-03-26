import { useState } from "react";

function String() {
const [texto, setTexto] = useState(0); //Estado numerico
  return (
    <div>
        <h3> Texto: {texto}</h3>
        <input 
        type="text" 
        onChange={(e) => setTexto(e.target.value)}
        />
    </div>
  )
}

export default String;