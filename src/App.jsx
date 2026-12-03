import Index from "./Index";
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Index/>}></Route>
      </Routes>
    </>
  );
};

export default App;
