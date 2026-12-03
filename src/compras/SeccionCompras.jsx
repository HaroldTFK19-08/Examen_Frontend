// Organiza la navegación y las rutas de compras.
import { NavLink, Outlet } from "react-router-dom";

export default function SeccionCompras() {
  return (
    <section className="space-y-7">
      <header className="rounded-3xl border border-emerald-100 bg-gradient-to-r from-white to-emerald-50 p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">
          Compras
        </h1>
        <nav
          aria-label="Secciones de compras"
          className="mt-5 flex flex-wrap gap-2"
        >
          <NavLink
            to="/compras/carrito"
            className={({ isActive }) =>
              `rounded-full border px-5 py-2.5 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                isActive
                  ? "border-emerald-800 bg-emerald-800 text-white shadow-sm"
                  : "border-emerald-200 bg-white text-emerald-900 hover:bg-emerald-50"
              }`
            }
          >
            Mi carrito
          </NavLink>
          <NavLink
            to="/compras/pedidos"
            className={({ isActive }) =>
              `rounded-full border px-5 py-2.5 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                isActive
                  ? "border-emerald-800 bg-emerald-800 text-white shadow-sm"
                  : "border-emerald-200 bg-white text-emerald-900 hover:bg-emerald-50"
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
