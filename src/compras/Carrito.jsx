// Gestiona los productos seleccionados y permite confirmar la compra.
import useCarrito from "../store/useCarrito";
import { useNavigate } from "react-router-dom";
import ResumenCompra from "./ResumenCompra";

export default function Carrito() {
  const navigate = useNavigate();
  const productos = useCarrito((state) => state.productos);
  const eliminarProducto = useCarrito((state) => state.eliminarProducto);
  const vaciarCarrito = useCarrito((state) => state.vaciarCarrito);
  const crearPedido = useCarrito((state) => state.crearPedido);
  const resumen = productos.reduce((resultado, producto) => {
    const cantidadActual = resultado.cantidades.get(producto.id) ?? 0;
    resultado.cantidades.set(producto.id, cantidadActual + 1);
    resultado.total += producto.price;
    return resultado;
  }, { cantidades: new Map(), total: 0 });

  const productosAgrupados = productos.filter(
    (producto, indice, lista) =>
      lista.findIndex((item) => item.id === producto.id) === indice
  );

  if (productos.length === 0) {
    return (
      <section className="mx-auto max-w-2xl rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-sm">
        <h1 className="text-3xl font-bold text-emerald-950">
          Tu carrito está vacío
        </h1>
        <p className="mt-3 text-slate-600">
          Agrega productos desde las secciones de Axios o Fetch.
        </p>
        <button
          onClick={() => navigate("/catalogo/axios")}
          className="mt-6 inline-block rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900"
        >
          Ver productos
        </button>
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
        {productosAgrupados.map((producto) => {
          const cantidad = resumen.cantidades.get(producto.id);
          return (
          <article
            key={producto.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="font-semibold leading-relaxed text-slate-800">
              {producto.title}
            </h2>
            <p className="mt-4 font-bold text-emerald-900">
              ${producto.price.toFixed(2)} c/u
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-600">
              Cantidad: {cantidad}
            </p>
            <p className="mt-2 text-sm font-bold text-emerald-800">
              Subtotal: ${(producto.price * cantidad).toFixed(2)}
            </p>
            <button
              onClick={() => eliminarProducto(producto.id)}
              className="mt-5 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              Eliminar una unidad
            </button>
          </article>
          );
        })}
      </div>

      <ResumenCompra />
      <button
        onClick={() => {
          const pedido = crearPedido();
          if (pedido) {
            navigate("/compras/pedidos");
          }
        }}
        className="mt-5 rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900"
      >
        Confirmar compra
      </button>
    </section>
  );
}
