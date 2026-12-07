import { Link } from "react-router-dom";

export default function Homepage() {
  return (
    <div>
      <h6>As minhas funcionalidades</h6>
      <Link to="/content">Conteúdo</Link>
      <br />
      <Link to="/courses">Cursos</Link>
      <br />
      <Link to="/prendas">Prendas</Link>
    </div>
  );
}
