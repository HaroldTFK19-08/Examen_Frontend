// Muestra el historial de pedidos guardados en Zustand.
import { useNavigate } from "react-router-dom";
import useCarrito from "../store/useCarrito";

export default function Pedidos() {
  const navigate = useNavigate();
  const pedidos = useCarrito((state) => state.pedidos);

  if (pedidos.length === 0) {
    return (
      <section className="rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-lg shadow-emerald-950/5 sm:p-12">
        <h2 className="text-2xl font-extrabold tracking-tight text-emerald-950 sm:text-3xl">
          Todavía no tienes pedidos
        </h2>
        <p className="mx-auto mt-3 max-w-lg leading-relaxed text-slate-600">
          Cuando confirmes una compra, aparecerá aquí su resumen.
        </p>
        <button
          onClick={() => navigate("/catalogo")}
          className="mt-6 rounded-full bg-emerald-800 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          Ver catálogo
        </button>
      </section>
    );
  }

  return (
    <section className="space-y-5">
      {pedidos
        .slice()
        .reverse()
        .map((pedido) => (
          <article
            key={pedido.id}
            className="overflow-hidden rounded-3xl border border-emerald-100 bg-white p-5 shadow-md shadow-emerald-950/5 transition hover:shadow-lg sm:p-7"
          >
            <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-emerald-950">
                  Pedido #{pedido.id}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {new Date(pedido.fecha).toLocaleString("es-CO")}
                </p>
              </div>
              <p className="rounded-full bg-emerald-100 px-3 py-1.5 text-sm font-bold text-emerald-900">
                {pedido.cantidad} {pedido.cantidad === 1 ? "producto" : "productos"}
              </p>
            </header>

            <ul className="divide-y divide-slate-100">
              {pedido.productos.map((producto) => (
                <li
                  key={producto.id}
                  className="flex flex-wrap justify-between gap-2 py-3 text-sm sm:text-base"
                >
                  <span className="text-slate-700">
                    {producto.title} × {producto.cantidad}
                  </span>
                  <strong className="text-slate-900">
                    ${producto.subtotal.toFixed(2)}
                  </strong>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-3 rounded-2xl bg-emerald-50/70 p-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-600">Cantidad total</dt>
                <dd className="font-semibold text-slate-900">
                  {pedido.cantidad}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-600">Subtotal</dt>
                <dd className="font-semibold text-slate-900">
                  ${pedido.subtotal.toFixed(2)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-600">Envío</dt>
                <dd className="font-semibold text-slate-900">
                  {pedido.envio === 0 ? "Gratis" : `$${pedido.envio.toFixed(2)}`}
                </dd>
              </div>
              <div className="flex justify-between border-t border-emerald-200 pt-3 text-base font-extrabold text-emerald-950">
                <dt>Total</dt>
                <dd>${pedido.total.toFixed(2)}</dd>
              </div>
            </dl>
          </article>
        ))}
    </section>
  );
}
