import useCarrito from "../store/UseCarrito";
import { Link } from "react-router-dom";

export default function Carrito() {
  const productos = useCarrito((state) => state.productos);
  const eliminarProducto = useCarrito((state) => state.eliminarProducto);
  const vaciarCarrito = useCarrito((state) => state.vaciarCarrito);
  // El total se calcula a partir de las unidades que están actualmente en el store.
  const total = productos.reduce((suma, producto) => suma + producto.price, 0);
  if (productos.length === 0) {
    return (
      <section className="mx-auto max-w-2xl rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-sm">
        <h1 className="text-3xl font-bold text-emerald-950">
          Tu carrito está vacío
        </h1>
        <p className="mt-3 text-slate-600">
          Agrega productos desde las secciones de Axios o Fetch.
        </p>
        <Link
          to="/consumo-axios"
          className="mt-6 inline-block rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900"
        >
          Ver productos
        </Link>
      </section>
    );
  }

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight text-emerald-950 sm:text-4xl">
          Carrito de compras
        </h1>
        <button
          onClick={vaciarCarrito}
          className="rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50"
        >
          Vaciar carrito
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {productos.map((producto, index) => (
          <article
            key={`${producto.id}-${index}`}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="font-semibold leading-relaxed text-slate-800">
              {producto.title}
            </h2>
            <p className="mt-4 font-bold text-emerald-900">
              ${producto.price.toFixed(2)}
            </p>
            <button
              onClick={() => eliminarProducto(producto.id)}
              className="mt-5 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              Eliminar
            </button>
          </article>
        ))}
      </div>

      <p className="mt-8 text-right text-xl font-bold text-emerald-950">
        Total: ${total.toFixed(2)}
      </p>
    </section>
  );
}
