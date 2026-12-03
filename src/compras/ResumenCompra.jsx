// Resume los importes y la cantidad de productos del carrito.
import useCarrito from "../store/useCarrito";

export default function ResumenCompra() {
  const productos = useCarrito((state) => state.productos);
  const totalCompra = productos.reduce(
    (suma, producto) => suma + producto.price,
    0
  );

  return (
    <aside className="mt-8 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 shadow-sm sm:p-7">
      <h2 className="text-xl font-extrabold tracking-tight text-emerald-950">
        Resumen de compra
      </h2>
      <div className="mt-5 space-y-3 text-sm text-slate-700">
        <p className="flex justify-between">
          <span>Productos</span>
          <strong>{productos.length}</strong>
        </p>
        <p className="flex justify-between">
          <span>Subtotal</span>
          <strong>${totalCompra.toFixed(2)}</strong>
        </p>
        <p className="flex justify-between">
          <span>Envío</span>
          <strong>Gratis</strong>
        </p>
        <p className="flex justify-between border-t border-emerald-200 pt-4 text-lg font-extrabold text-emerald-950">
          <span>Total</span>
          <strong>${totalCompra.toFixed(2)}</strong>
        </p>
      </div>
    </aside>
  );
}
