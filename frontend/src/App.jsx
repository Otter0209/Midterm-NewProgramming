import { BrowserRouter, Routes, Route } from "react-router-dom";
import Products from "./pages/Products";
import ProductForm from "./pages/ProductForms";
import ProductDetail from "./pages/ProductDetails";

function App() {
  return (
    <BrowserRouter>
      
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        
        
        <Routes>
         
          <Route path="/" element={<Products />} />
          
          
          <Route path="/add" element={<ProductForm />} />
          
         
          <Route path="/edit/:id" element={<ProductForm />} />
          
          
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;