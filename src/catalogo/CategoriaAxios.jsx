import { useAxiosCategory } from "../hooks/CategoriaUse";
import useCarrito from "../store/useCarrito";

export default function CategoriaAxios() {
  const { productos, error, carga } = useAxiosCategory();
  const agregarProducto = useCarrito((state) => state.agregarProducto);
  if (carga) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 h-5 w-3/4 rounded bg-slate-200"></div>
          <div className="h-8 w-20 rounded-full bg-emerald-100"></div>
        </div>
        <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 h-5 w-3/4 rounded bg-slate-200"></div>
          <div className="h-8 w-20 rounded-full bg-emerald-100"></div>
        </div>
        <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 h-5 w-3/4 rounded bg-slate-200"></div>
          <div className="h-8 w-20 rounded-full bg-emerald-100"></div>
        </div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-red-200 bg-white p-6 text-red-700 shadow-sm">
        <h1 className="text-xl font-bold">Error al cargar los productos</h1>
        <p className="mt-2">{error}</p>
      </div>
    );
  }
  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <h1 className="col-span-full mb-2 text-3xl font-bold tracking-tight text-emerald-950 sm:text-4xl">
          Productos
        </h1>
        {productos.map((producto) => (
          <div
            key={producto.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
          >
            <h3 className="mb-5 text-base font-semibold leading-relaxed text-slate-800">
              {producto.title}
            </h3>
            <p className="inline-flex rounded-full bg-emerald-100 px-3 py-1.5 text-sm font-bold text-emerald-900">
              ${producto.price}
            </p>
            <button
              onClick={() => agregarProducto(producto)}
              className="mt-5 rounded-full bg-emerald-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-900"
            >
              Agregar al carrito
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
