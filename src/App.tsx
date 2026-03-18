import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './Layout';
import { Products } from './pages/Products';
import { ProductDetails } from './pages/ProductDetails';
import './App.css';

function App() {
  return (
    <div className="App">
     <BrowserRouter>
        <Routes>
        {/* Layout wrapper */}
        <Route element={<Layout />}>
          <Route path="/" element={<Products />} />
          <Route path="/product/:productId" element={<ProductDetails />} />
          {/* <Route path="/cart" element={<Cart />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;
