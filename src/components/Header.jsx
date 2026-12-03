// Presenta la navegación principal de la aplicación.
import LogoFruteria from "../assets/banner-compras.svg";
import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <>
      <header className="border-b border-white/10 bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-800 px-5 py-4 text-white shadow-lg shadow-emerald-950/15 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <img
              src={LogoFruteria}
              alt="FrutiValle"
              className="h-14 w-auto rounded-lg object-contain shadow-sm"
            />
            <h1 className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl">
              FrutiValle
            </h1>
          </div>
          <nav aria-label="Navegación principal">
            <ul className="flex flex-wrap items-center gap-2">
              <li>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `inline-flex min-h-10 items-center rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
                      isActive
                        ? "border-white/30 bg-white/15 text-white"
                        : "border-transparent text-emerald-100 hover:border-white/15 hover:bg-white/10 hover:text-white"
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
                    `inline-flex min-h-10 items-center rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
                      isActive
                        ? "border-white/30 bg-white/15 text-white"
                        : "border-transparent text-emerald-100 hover:border-white/15 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  Vitrina
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/compras"
                  className={({ isActive }) =>
                    `inline-flex min-h-10 items-center rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
                      isActive
                        ? "border-white/30 bg-white/15 text-white"
                        : "border-transparent text-emerald-100 hover:border-white/15 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  Pedidos
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/compras/carrito"
                  className={({ isActive }) =>
                    `inline-flex min-h-10 items-center rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
                      isActive
                        ? "border-white/30 bg-white/15 text-white"
                        : "border-transparent text-emerald-100 hover:border-white/15 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  Mi Canasta
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
