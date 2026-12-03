// Agrupa la navegación y las rutas anidadas del catálogo.
import { NavLink, Outlet } from "react-router-dom";
import ImagenProductos from "../assets/images (1).jpeg";

export default function SeccionCatalogo() {
  return (
    <>
      <section className="space-y-8">
        <div>
          <section className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-emerald-100 bg-gradient-to-br from-white to-emerald-50 p-5 text-center shadow-lg shadow-emerald-950/5 sm:p-8 lg:p-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-emerald-700 sm:text-sm">
              FrutiValle
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl lg:text-5xl">
              Catálogo de productos
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Elige cómo consultar los productos:
            </p>
            <img
              src={ImagenProductos}
              alt="Productos frescos exhibidos en un mercado"
              className="mt-6 h-52 w-full rounded-2xl object-cover shadow-md sm:h-72"
            />
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <NavLink
                to="/catalogo/fetch"
                className={({ isActive }) =>
                  `rounded-full border px-5 py-2.5 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                    isActive
                      ? "border-emerald-800 bg-emerald-800 text-white shadow-md"
                      : "border-emerald-200 bg-white text-emerald-900 hover:-translate-y-0.5 hover:bg-emerald-50"
                  }`
                }
              >
                Fetch
              </NavLink>
              <NavLink
                to="/catalogo/axios"
                className={({ isActive }) =>
                  `rounded-full border px-5 py-2.5 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                    isActive
                      ? "border-emerald-800 bg-emerald-800 text-white shadow-md"
                      : "border-emerald-200 bg-white text-emerald-900 hover:-translate-y-0.5 hover:bg-emerald-50"
                  }`
                }
              >
                Axios
              </NavLink>
              <NavLink
                to="/catalogo/categoria"
                className={({ isActive }) =>
                  `rounded-full border px-5 py-2.5 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                    isActive
                      ? "border-emerald-800 bg-emerald-800 text-white shadow-md"
                      : "border-emerald-200 bg-white text-emerald-900 hover:-translate-y-0.5 hover:bg-emerald-50"
                  }`
                }
              >
                Axios con categoria
              </NavLink>
            </div>
          </section>
        </div>
        <div className="rounded-3xl border border-emerald-100 bg-white/80 p-4 shadow-sm sm:p-6">
          <Outlet />
        </div>
      </section>
    </>
  );
}
