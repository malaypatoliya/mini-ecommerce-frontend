import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct, updateProduct, fetchProducts } from "../../redux/productSlice";
import { TextField, Button, Container, Typography } from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";

export default function ProductForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const products = useSelector(state => state.products.items);
    const existingProduct = id !== "new" ? products.find(p => p._id === id) : {};

    const [name, setName] = useState(existingProduct?.name || "");
    const [price, setPrice] = useState(existingProduct?.price || "");
    const [description, setDescription] = useState(existingProduct?.description || "");

    useEffect(() => {
        if (!products.length && id !== "new") {
            dispatch(fetchProducts());
        }
    }, [dispatch, id, products.length]);

    useEffect(() => {
        if (existingProduct) {
            setName(existingProduct.name || "");
            setPrice(existingProduct.price || "");
            setDescription(existingProduct.description || "");
        }
    }, [existingProduct]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (id === "new") {
            dispatch(addProduct({ name, price, description })).then(() => navigate("/products"));
        } else {
            dispatch(updateProduct({ id, product: { name, price, description } })).then(() => navigate("/products"));
        }
    };

    return (
        <Container maxWidth="sm">
            <Typography variant="h4">{id === "new" ? "Add" : "Edit"} Product</Typography>
            <form onSubmit={handleSubmit}>
                <TextField label="Name" value={name} onChange={e => setName(e.target.value)} fullWidth margin="normal" required />
                <TextField label="Price" value={price} onChange={e => setPrice(e.target.value)} type="number" fullWidth margin="normal" required />
                <TextField label="Description" value={description} onChange={e => setDescription(e.target.value)} fullWidth margin="normal" />
                <Button variant="contained" color="primary" type="submit">{id === "new" ? "Add" : "Update"}</Button>
            </form>
        </Container>
    );
}
