// Muestra el historial de pedidos guardados en Zustand.
import { useNavigate } from "react-router-dom";
import useCarrito from "../store/useCarrito";

export default function Pedidos() {
  const navigate = useNavigate();
  const pedidos = useCarrito((state) => state.pedidos);

  if (pedidos.length === 0) {
    return (
      <section className="rounded-2xl border border-emerald-100 bg-white p-8 text-center shadow-sm">
        <h2 className="text-2xl font-bold text-emerald-950">
          Todavía no tienes pedidos
        </h2>
        <p className="mt-3 text-slate-600">
          Cuando confirmes una compra, aparecerá aquí su resumen.
        </p>
        <button
          onClick={() => navigate("/catalogo")}
          className="mt-6 rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900"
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
            className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm"
          >
            <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-emerald-950">
                  Pedido #{pedido.id}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {new Date(pedido.fecha).toLocaleString("es-CO")}
                </p>
              </div>
              <p className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-900">
                {pedido.cantidad} {pedido.cantidad === 1 ? "producto" : "productos"}
              </p>
            </header>

            <ul className="divide-y divide-slate-100">
              {pedido.productos.map((producto) => (
                <li
                  key={producto.id}
                  className="flex flex-wrap justify-between gap-2 py-3 text-sm"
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

            <dl className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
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
              <div className="flex justify-between border-t border-slate-100 pt-3 text-base font-bold text-emerald-950">
                <dt>Total</dt>
                <dd>${pedido.total.toFixed(2)}</dd>
              </div>
            </dl>
          </article>
        ))}
    </section>
  );
}
