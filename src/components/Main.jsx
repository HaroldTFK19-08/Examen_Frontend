// Renderiza la ruta hija dentro del contenido principal.
import { Outlet } from "react-router-dom";

export default function Main() {
  return (
    <>
      <main className="mx-auto min-h-[65vh] w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <Outlet />
      </main>
    </>
  );
}
