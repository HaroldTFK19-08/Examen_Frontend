// Compone el encabezado, contenido principal y pie de página.
import Header from "../components/Header";
import Main from "../components/Main";
import Footer from "../components/Footer";

export default function Layout() {
  return (
    <>
      <div>
        <Header />
        <Main />
        <Footer />
      </div>
    </>
  );
}
