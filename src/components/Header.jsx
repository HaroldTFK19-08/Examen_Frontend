import LogoFruteria from "../assets/banner-compras.svg";
import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <>
      <header className="flex flex-col gap-4 bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-800 px-5 py-5 text-white shadow-lg shadow-emerald-950/10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <div>
            <img src={LogoFruteria} alt="Logo" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              FrutiValle
            </h1>
          </div>
        </div>
        <div>
          <nav className="flex flex-wrap gap-2">
            <ul>
              <li>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-emerald-50 transition hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
                      isActive ? "bg-white/15" : ""
                    }`
                  }
                >
                  Inicio
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/catalogo"
                  className={({ isActive }) =>
                    `rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-emerald-50 transition hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
                      isActive ? "bg-white/15" : ""
                    }`
                  }
                >
                  Catálogo
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/carrito"
                  className={({ isActive }) =>
                    `rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-emerald-50 transition hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
                      isActive ? "bg-white/15" : ""
                    }`
                  }
                >
                  Mi Carrito
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/resumen-compra"
                  className={({ isActive }) =>
                    `rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-emerald-50 transition hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
                      isActive ? "bg-white/15" : ""
                    }`
                  }
                >
                  Mis pedidos
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
