import { useState } from "react";
import "./voto.estilos.css";

export default function Voto({src, nome}) {
    const[contador, setContador] = useState(0);
  return (
    <div className="card">
      <img
        src={src}
        alt="foto do candidato"
        className="card-foto"
      />

      <h2 className="card-nome">{nome}</h2>

      <button onClick={()=>{setContador(contador + 1)}} className="card-botao">Votar</button>
      <h2>{contador}</h2>
    </div>
  );
}
