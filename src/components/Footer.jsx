// Presenta los créditos y las APIs utilizadas.

export default function Footer() {
  const anio = new Date().getFullYear();
  return (
    <>
      <footer className="border-t border-white/10 bg-gradient-to-r from-emerald-950 to-emerald-900 px-5 py-8 text-emerald-100 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-base font-bold tracking-tight text-white">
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
            <h4 className="mb-2 text-sm font-bold uppercase tracking-wider text-white">
              Apis Usadas
            </h4>
            <div className="flex flex-col gap-2 sm:flex-row sm:gap-5">
              <a
                href="https://fakestoreapi.com"
                className="text-sm text-emerald-100/80 underline-offset-4 transition hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                Recursos de FakestoreApi
              </a>
              <a
                href="https://dummyjson.com"
                className="text-sm text-emerald-100/80 underline-offset-4 transition hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                Recursos de DummyJSON
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
