import Index from "./Index";
import ConsumoAxios from "./catalogo/ProductosAxios";
import ProductosFetch from "./catalogo/Index";
import Carrito from "./compras/Carrito";
import Layout from "./layouts/Layout";
import { Routes, Route } from "react-router-dom";
import ResumenCompra from "./compras/ResumenCompra";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Index />} />
          <Route path="catalogo" element={<ConsumoAxios />} />
          <Route path="catalogo-fetch" element={<ProductosFetch />} />
          <Route path="carrito" element={<Carrito />} />
          <Route path="resumen-compra" element={<ResumenCompra />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
