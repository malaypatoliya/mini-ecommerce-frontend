import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddEditProduct from "./pages/AddEditProduct";

const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/add" element={<AddEditProduct />} />
      <Route path="/edit/:id" element={<AddEditProduct />} />
    </Routes>
  </Router>
);

export default App;
