export default function ResumenCompra({ cantidadProductos, total }) {
  return (
    <aside className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
      <h2 className="text-xl font-bold text-emerald-950">
        Resumen de compra
      </h2>
      <div className="mt-4 space-y-2 text-sm text-slate-700">
        <p className="flex justify-between">
          <span>Productos</span>
          <strong>{cantidadProductos}</strong>
        </p>
        <p className="flex justify-between">
          <span>Subtotal</span>
          <strong>${total.toFixed(2)}</strong>
        </p>
        <p className="flex justify-between">
          <span>Envío</span>
          <strong>Gratis</strong>
        </p>
        <p className="flex justify-between border-t border-emerald-200 pt-3 text-lg font-bold text-emerald-950">
          <span>Total</span>
          <strong>${total.toFixed(2)}</strong>
        </p>
      </div>
    </aside>
  );
}
