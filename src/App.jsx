import './App.css'
import Signup from './components/Signup'
import Login from './components/Login'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Product from './components/Product'
import ProductDetails from './components/ProductDetails';
import UpdateProduct from './components/UpdateProduct';
import ProductTable from './components/ProductTable';


function App() {

  return (
     <Router>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/products" element={<Product />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/product/:id/update" element={<UpdateProduct />} />
        <Route path="/product/table" element={<ProductTable />} />
      </Routes>
    </Router>
  )
}

export default App
