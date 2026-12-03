import Index from "./Index";
import ConsumoAxios from "./catalogo/ProductosAxios";
import ProductosFetch from "./catalogo/Index";
import Carrito from "./compras/Carrito";
import Layout from "./layouts/Layout";
import { Navigate, Routes, Route } from "react-router-dom";
import ResumenCompra from "./compras/ResumenCompra";
import SeccionCatalogo from "./catalogo/SeccionCatalogo";
import CategoriaAxios from "./catalogo/CategoriaAxios";
import SeccionCompras from "./compras/SeccionCompras";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Index />} />
          {/* Axios y Fetch se muestran dentro de la sección de catálogo. */}
          <Route path="catalogo" element={<SeccionCatalogo />}>
            <Route path="axios" element={<ConsumoAxios />} />
            <Route path="fetch" element={<ProductosFetch />} />
            <Route path="categoria" element={<CategoriaAxios />} />
          </Route>
          <Route path="compras" element={<SeccionCompras />}>
            <Route index element={<Navigate to="carrito" replace />} />
            <Route path="carrito" element={<Carrito />} />
            <Route path="pedidos" element={<ResumenCompra />} />
          </Route>
          <Route
            path="carrito"
            element={<Navigate to="/compras/carrito" replace />}
          />
          <Route
            path="resumen-compra"
            element={<Navigate to="/compras/pedidos" replace />}
          />
        </Route>
      </Routes>
    </>
  );
};

export default App;
