// Organiza la navegación y las rutas de compras.
import { NavLink, Outlet } from "react-router-dom";

export default function SeccionCompras() {
  return (
    <section>
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-emerald-950 sm:text-4xl">
          Compras
        </h1>
        <nav
          aria-label="Secciones de compras"
          className="mt-5 flex flex-wrap gap-3"
        >
          <NavLink
            to="/compras/carrito"
            className={({ isActive }) =>
              `rounded-full border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-100 ${
                isActive ? "bg-emerald-100" : "bg-white"
              }`
            }
          >
            Mi carrito
          </NavLink>
          <NavLink
            to="/compras/pedidos"
            className={({ isActive }) =>
              `rounded-full border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-100 ${
                isActive ? "bg-emerald-100" : "bg-white"
              }`
            }
          >
            Mis pedidos
          </NavLink>
        </nav>
      </header>
      <Outlet />
    </section>
  );
}
