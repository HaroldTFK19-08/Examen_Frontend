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
      <section className="mx-auto max-w-2xl rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-lg shadow-emerald-950/5 sm:p-12">
        <h1 className="text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">
          Tu carrito está vacío
        </h1>
        <p className="mx-auto mt-3 max-w-lg leading-relaxed text-slate-600">
          Agrega productos desde las secciones de Axios o Fetch.
        </p>
        <button
          onClick={() => navigate("/catalogo/axios")}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-emerald-800 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          Ver productos
        </button>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">
          Carrito de compras
        </h1>
        <button
          onClick={vaciarCarrito}
          className="rounded-full border border-red-200 bg-white px-4 py-2.5 text-sm font-bold text-red-700 transition hover:border-red-300 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          Vaciar carrito
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {productosAgrupados.map((producto) => {
          const cantidad = resumen.cantidades.get(producto.id);
          return (
          <article
            key={producto.id}
            className="flex h-full flex-col rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
          >
            <h2 className="text-lg font-bold leading-relaxed text-slate-800">
              {producto.title}
            </h2>
            <p className="mt-4 w-fit rounded-full bg-emerald-50 px-3 py-1.5 font-extrabold text-emerald-900 ring-1 ring-emerald-100">
              ${producto.price.toFixed(2)} c/u
            </p>
            <p className="mt-3 text-sm font-medium text-slate-600">
              Cantidad: {cantidad}
            </p>
            <p className="mt-2 text-sm font-bold text-emerald-800">
              Subtotal: ${(producto.price * cantidad).toFixed(2)}
            </p>
            <button
              onClick={() => eliminarProducto(producto.id)}
              className="mt-auto w-full rounded-full bg-red-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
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
        className="w-full rounded-full bg-emerald-800 px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:w-auto"
      >
        Confirmar compra
      </button>
    </section>
  );
}
