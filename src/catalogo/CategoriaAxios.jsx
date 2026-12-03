//Aqui se muestra en pantalla los datos que estan en la api de axios con categoria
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
    return <NoEncontrado mensaje={error} />;
  }
  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <h1 className="col-span-full mb-2 text-3xl font-bold tracking-tight text-emerald-950 sm:text-4xl">
          Productos
        </h1>
        <label className="col-span-full">
          <span className="sr-only">Buscar productos por nombre</span>
          <input
            type="search"
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
            placeholder="Buscar productos..."
            className="w-full rounded-xl border border-emerald-200 bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200"
          />
        </label>
        {productosFiltrados.length === 0 ? (
          <p className="col-span-full rounded-xl bg-white p-5 text-slate-600">
            No se encontraron productos con ese nombre.
          </p>
        ) : (
          productosFiltrados.map((producto) => (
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
          ))
        )}
      </div>
    </>
  );
}
