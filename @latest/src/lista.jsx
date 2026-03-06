import { useState } from "react";


function Lista() {
const [Nombres, setNombres] = useState(["Ana", "Luis", "Carlos", "Daniel", "Gabriel"]); //Estado numerico
  return (
    <div>
        <h3> Lista de nombres </h3>
        <ul>
            {Nombres.map((nombre, index) => (
                <li key={index}>{nombre}</li>
            ))}
        </ul>
        <button onClick={() => setNombres(Nombres.slice(0, -1))}>
            Eliminar Último
        </button>
    </div>
  )
}

export default Lista;