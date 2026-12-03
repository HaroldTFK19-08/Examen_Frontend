// Muestra el error cuando falla la carga de productos.
export default function NoEncontrado({ mensaje }) {
  return (
    <section
      role="alert"
      className="mx-auto max-w-2xl rounded-2xl border border-red-200 bg-white p-6 text-red-700 shadow-sm"
    >
      <h1 className="text-xl font-bold">No se pudo completar la petición</h1>
      <p className="mt-2">
        No fue posible cargar los productos. Comprueba tu conexión e inténtalo
        de nuevo.
      </p>
      {mensaje && <p className="mt-2 text-sm">{mensaje}</p>}
    </section>
  );
}
