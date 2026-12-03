// Muestra el inicio, sus imágenes y accesos al catálogo.
import { useNavigate } from "react-router-dom";
import ImagenCompras from "./assets/images.jpeg";
import ImagenProductos from "./assets/images (1).jpeg";

export default function Index() {
  const navigate = useNavigate();

  return (
    <>
      <section className="mx-auto max-w-3xl rounded-3xl border border-emerald-100 bg-gradient-to-br from-white to-emerald-50 p-8 text-center shadow-lg shadow-emerald-950/5 sm:p-12">
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <img
              src={ImagenCompras}
              alt="Compras en línea desde una computadora"
              className="h-48 w-full rounded-2xl object-cover shadow-sm"
            />
            <img
              src={ImagenProductos}
              alt="Productos frescos exhibidos en un mercado"
              className="h-48 w-full rounded-2xl object-cover shadow-sm"
            />
          </div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
            FrutiValle
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-emerald-950 sm:text-5xl">
            ¡Bienvenido!
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Explora los productos y conoce cómo obtenerlos usando Axios o Fetch.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => navigate("/catalogo/axios")}
              className="rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              Ver productos con Axios
            </button>
            <button
              onClick={() => navigate("/catalogo/fetch")}
              className="rounded-full border border-emerald-200 bg-white px-5 py-3 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              Ver productos con Fetch
            </button>
          </div>
      </section>
    </>
  );
}
