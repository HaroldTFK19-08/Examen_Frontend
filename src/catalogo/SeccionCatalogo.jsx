// Agrupa la navegación y las rutas anidadas del catálogo.
import { NavLink, Outlet } from "react-router-dom";
import ImagenProductos from "../assets/images (1).jpeg";

export default function SeccionCatalogo() {
  return (
    <>
      <section>
        <div>
          <section className="mx-auto max-w-3xl rounded-3xl border border-emerald-100 bg-gradient-to-br from-white to-emerald-50 p-8 text-center shadow-lg shadow-emerald-950/5 sm:p-12">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
              FrutiValle
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-emerald-950 sm:text-5xl">
              ¡Bienvenido!
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Explora los productos y conoce cómo obtenerlos usando Axios o
              Fetch.
            </p>
            <img
              src={ImagenProductos}
              alt="Productos frescos exhibidos en un mercado"
              className="mt-6 h-56 w-full rounded-2xl object-cover shadow-sm"
            />
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <NavLink
                to="/catalogo/fetch"
                className={({ isActive }) =>
                  `rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-emerald-50 transition hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
                    isActive ? "bg-white/15" : ""
                  }`
                }
              >
                Fetch
              </NavLink>
              <NavLink
                to="/catalogo/axios"
                className={({ isActive }) =>
                  `rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-emerald-50 transition hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
                    isActive ? "bg-white/15" : ""
                  }`
                }
              >
                Axios
              </NavLink>
              <NavLink
                to="/catalogo/categoria"
                className={({ isActive }) =>
                  `rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-emerald-50 transition hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 ${
                    isActive ? "bg-white/15" : ""
                  }`
                }
              >
                Axios con categoria
              </NavLink>
            </div>
          </section>
        </div>
        <div>
          <Outlet />
        </div>
      </section>
    </>
  );
}
