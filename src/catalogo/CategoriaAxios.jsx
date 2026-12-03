// Consulta y filtra productos de la categoría de groceries con Axios.
import { useState } from "react";
import { useAxiosCategory } from "../hooks/CategoriaUse";
import useCarrito from "../store/useCarrito";
import NoEncontrado from "../components/NoEncontrado";

export default function CategoriaAxios() {
  const { productos, error, carga } = useAxiosCategory();
  const agregarProducto = useCarrito((state) => state.agregarProducto);
  const [busqueda, setBusqueda] = useState("");
  const productosFiltrados = productos.filter((producto) =>
    producto.title.toLowerCase().includes(busqueda.trim().toLowerCase()),
  );
  if (carga) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <div className="animate-pulse rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
          <div className="mb-5 h-5 w-3/4 rounded bg-slate-200"></div>
          <div className="h-8 w-20 rounded-full bg-emerald-100"></div>
        </div>
        <div className="animate-pulse rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
          <div className="mb-5 h-5 w-3/4 rounded bg-slate-200"></div>
          <div className="h-8 w-20 rounded-full bg-emerald-100"></div>
        </div>
        <div className="animate-pulse rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm">
          <div className="mb-5 h-5 w-3/4 rounded bg-slate-200"></div>
          <div className="h-8 w-20 rounded-full bg-emerald-100"></div>
        </div>
      </div>
    );
  }
  if (error) {
    return <NoEncontrado mensaje={error} />;
  }
  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <h1 className="col-span-full mb-1 text-2xl font-extrabold tracking-tight text-emerald-950 sm:text-3xl">
          Productos
        </h1>
        <label className="col-span-full">
          <span className="sr-only">Buscar productos por nombre</span>
          <input
            type="search"
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
            placeholder="Buscar productos..."
            className="w-full rounded-2xl border border-emerald-200 bg-white px-5 py-3.5 text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100"
          />
        </label>
        {productosFiltrados.length === 0 ? (
          <p className="col-span-full rounded-2xl border border-dashed border-emerald-200 bg-white p-8 text-center text-slate-600">
            No se encontraron productos con ese nombre.
          </p>
        ) : (
          productosFiltrados.map((producto) => (
            <div
              key={producto.id}
              className="flex h-full flex-col rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-950/5"
            >
              <h3 className="mb-5 text-base font-bold leading-relaxed text-slate-800">
                {producto.title}
              </h3>
              <p className="inline-flex w-fit rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-extrabold text-emerald-900 ring-1 ring-emerald-100">
                ${producto.price}
              </p>
              <button
                onClick={() => agregarProducto(producto)}
                className="mt-auto w-full rounded-full bg-emerald-800 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                Agregar al carrito
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}
