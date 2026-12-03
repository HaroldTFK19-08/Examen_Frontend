// Muestra el error cuando falla la carga de productos.
export default function NoEncontrado({ mensaje }) {
  return (
    <section
      role="alert"
      className="mx-auto max-w-2xl rounded-3xl border border-red-200 bg-white p-7 text-red-700 shadow-lg shadow-red-950/5 sm:p-9"
    >
      <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">No se pudo completar la petición</h1>
      <p className="mt-3 leading-relaxed">
        No fue posible cargar los productos. Comprueba tu conexión e inténtalo
        de nuevo.
      </p>
      {mensaje && <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm">{mensaje}</p>}
    </section>
  );
}
