import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { createProduct, getProductById, updateProduct } from "../api/productApi";
import ProductForm from "../components/ProductForm";
import { Container, Typography } from "@mui/material";

const AddEditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState(null);

  useEffect(() => {
    if (id) {
      getProductById(id).then((res) => setInitialData(res.data.data || res.data));
    }
  }, [id]);

  const handleSubmit = async (data) => {
    if (id) await updateProduct(id, data);
    else await createProduct(data);
    navigate("/");
  };

  return (
    <Container>
      <Typography variant="h4" sx={{ my: 2 }}>{id ? "Edit Product" : "Add Product"}</Typography>
      <ProductForm initialData={initialData} onSubmit={handleSubmit} />
    </Container>
  );
};

export default AddEditProduct;
