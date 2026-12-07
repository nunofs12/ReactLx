import { Outlet, Link } from "react-router-dom";

// Elementos comuns a todas as rotas
export default function FrontOffice() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <header>
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
          <div className="container">
            <Link className="navbar-brand" to="/">
              Projeto
            </Link>

            <div className="navbar-nav">
              <Link className="nav-link" to="/prendas">
                Prendas
              </Link>
            </div>
          </div>
        </nav>
      </header>

      <main className="flex-grow-1">
        <Outlet />
      </main>

      <footer className="bg-dark text-white text-center py-3">
        <div className="container">
          <p className="mb-0">© 2026 - Projeto React</p>
        </div>
      </footer>
    </div>
  );
}
