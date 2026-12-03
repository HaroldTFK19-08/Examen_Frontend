// Muestra el inicio, sus imágenes y accesos al catálogo y demas.
import { useNavigate } from "react-router-dom";
import ImagenCompras from "./assets/images.jpeg";
import ImagenProductos from "./assets/images (1).jpeg";

export default function Index() {
  const navigate = useNavigate();

  return (
    <>
      <section className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-emerald-100 bg-gradient-to-br from-white via-white to-emerald-50 p-5 text-center shadow-xl shadow-emerald-950/5 sm:p-8 lg:p-12">
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <img
            src={ImagenCompras}
            alt="Compras en línea desde una computadora"
            className="h-52 w-full rounded-2xl object-cover shadow-md transition duration-300 hover:scale-[1.02] sm:h-64"
          />
          <img
            src={ImagenProductos}
            alt="Productos frescos exhibidos en un mercado"
            className="h-52 w-full rounded-2xl object-cover shadow-md transition duration-300 hover:scale-[1.02] sm:h-64"
          />
        </div>
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-emerald-700 sm:text-sm">
          FrutiValle
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight text-emerald-950 sm:text-5xl lg:text-6xl">
          ¡Bienvenido!
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Explora los productos y conoce cómo obtenerlos usando Axios o Fetch.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => navigate("/catalogo/axios")}
            className="rounded-full bg-emerald-800 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            Ver productos con Axios
          </button>
          <button
            onClick={() => navigate("/catalogo/fetch")}
            className="rounded-full border border-emerald-200 bg-white px-6 py-3.5 text-sm font-bold text-emerald-900 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            Ver productos con Fetch
          </button>
        </div>
      </section>
    </>
  );
}
