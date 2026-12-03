// Renderiza la ruta hija dentro del contenido principal.
import { Outlet } from "react-router-dom";

export default function Main() {
  return (
    <>
      <main className="mx-auto max-w-3xl rounded-3xl border border-emerald-100 bg-gradient-to-br from-white to-emerald-50 p-8 text-center shadow-lg shadow-emerald-950/5 sm:p-12">
        <Outlet />
      </main>
    </>
  );
}
