// Presenta los créditos y las APIs utilizadas.

export default function Footer() {
  const anio = new Date().getFullYear();
  return (
    <>
      <footer className="flex flex-col gap-4 bg-emerald-950 px-5 py-6 text-emerald-100 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <h1 className="text-sm font-semibold text-white">
            Harold Smith Chantre Salazar
          </h1>
          <p>
            <b>Ficha 3223899</b>
          </p>
          <p>
            <b>@{anio}</b>
          </p>
        </div>
        <div>
          <h4>Apis Usadas</h4>
          <div>
            <a
              href="https://fakestoreapi.com"
              className="text-sm text-emerald-100/80 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              Recursos de FakestoreApi
            </a>
            <a
              href="https://dummyjson.com"
              className="text-sm text-emerald-100/80 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              Recursos de DummyJSON
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
