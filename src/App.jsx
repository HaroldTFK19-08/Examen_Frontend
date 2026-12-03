import Index from "./Index";
import ConsumoAxios from "./catalogo/ProductosAxios";
import ProductosFetch from "./catalogo/Index";
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Index />}>
          <Route path="catalogo" element={<ConsumoAxios />} />
          <Route path="catalogo-fetch" element={<ProductosFetch />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
