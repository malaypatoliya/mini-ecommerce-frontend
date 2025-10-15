import React, { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../api/productApi";
import ProductTable from "../components/ProductTable";
import { Container, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

const Home = () => {
    const [products, setProducts] = useState([]);

    const fetchProducts = async () => {
        const res = await getProducts();
        setProducts(res.data.data || res.data);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure to delete?")) {
            await deleteProduct(id);
            fetchProducts();
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <Container>
            <Typography variant="h4" sx={{ my: 2 }}>Product List</Typography>
            <Button component={Link} to="/add" variant="contained" sx={{ mb: 2 }}>Add Product</Button>
            <ProductTable products={products} onDelete={handleDelete} />
        </Container>
    );
};

export default Home;
