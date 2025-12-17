import LoginForm from "./pages/login/Login";
import Home from "./pages/home/Home";
import Sidebar from "./components/sidebar";
import ProductShow from "./pages/cadastro/produtos/create.jsx";
import ProductForm from "./pages/cadastro/produtos";
import { BrowserRouter, Routes, Route } from "react-router-dom";



function App() {
  // return <LoginForm />;
  return (
    <BrowserRouter>
      <Sidebar/>
      <Routes>
        <Route path="/produtos" element={<ProductForm />} />
        <Route path="/produtos/novo" element={<ProductShow />} />
        <Route path="/produtos/editar" element={<ProductForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
