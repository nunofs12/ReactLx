import ButtonComponent from "../components/ButtonComponent";
import { useState } from "react";
import { prendasNuno, prendasLuisa } from "../data/prendas";
import { Link } from "react-router-dom";

export default function Prendas() {
  const [myPrendas, setMyPrendas] = useState([]);

  function handleClick(message) {
    setMyPrendas(message);
  }

  return (
    <div className="p-3">
      <h1>Listas de Prendas</h1>
      <menu>
        <ButtonComponent
          isActive={myPrendas === prendasNuno}
          functionForClick={() => handleClick(prendasNuno)}
        >
          Nuno
        </ButtonComponent>

        <ButtonComponent
          isActive={myPrendas === prendasLuisa}
          functionForClick={() => handleClick(prendasLuisa)}
        >
          Luisa
        </ButtonComponent>
      </menu>

      <div>
  {!myPrendas ? (
    <p>Seleciona uma opção:</p>
  ) : (
    <ul>
      {myPrendas.map((item) => (
        <li key={item.id}>
          {item.destinatario} -
          <Link to={`/prendas/${item.id}`}>{item.prenda}</Link>
        </li>
      ))}
    </ul>
  )}
</div>
    </div>
  );
}
