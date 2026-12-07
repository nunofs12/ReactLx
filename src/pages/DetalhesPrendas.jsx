import { useParams, Link } from "react-router-dom";

import {
  auscultadores,
  perfume,
  livro,
  cachecol,
  relogio,
  mala
} from "../data/prendas";

export default function DetalhesPrendas() {

  let { id } = useParams();

  const detalhesPrendas = [
    ...auscultadores,
    ...perfume,
    ...livro,
    ...cachecol,
    ...relogio,
    ...mala
  ];

  const prenda = detalhesPrendas.find(
    (item) => item.id === Number(id)
  );

  return (
    <div className="p-3">
      <h2>Detalhes da Prenda</h2>

      <p>Preço: {prenda.preco} €</p>
      <p>Loja: {prenda.loja}</p>
      <p>Descrição: {prenda.descricao}</p>

      <Link to="/prendas">Voltar às prendas</Link>
    </div>
  );
}