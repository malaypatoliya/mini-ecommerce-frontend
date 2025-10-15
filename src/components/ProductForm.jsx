import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Grid,
  FormControlLabel,
  Checkbox,
  MenuItem,
} from "@mui/material";

const ProductForm = ({ initialData = {}, onSubmit, categories = [] }) => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    image_url: "",
    category_id: "",
    stock: 0,
    is_active: true,
    created_at: new Date().toISOString().slice(0, 10),
  });

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name || "",
        price: initialData.price || "",
        image_url: initialData.image_url || "",
        category_id: initialData.category_id || "",
        stock: initialData.stock || 0,
        is_active: initialData.is_active ?? true,
        created_at: initialData.created_at
          ? initialData.created_at.slice(0, 10)
          : new Date().toISOString().slice(0, 10),
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleCheckboxChange = (e) => {
    setForm({ ...form, is_active: e.target.checked });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      price: parseFloat(form.price),
      stock: parseInt(form.stock),
      category_id: parseInt(form.category_id),
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            fullWidth
            required
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Price"
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            fullWidth
            required
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Image URL"
            name="image_url"
            value={form.image_url}
            onChange={handleChange}
            fullWidth
            required
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            select
            label="Category"
            name="category_id"
            value={form.category_id}
            onChange={handleChange}
            fullWidth
            required
          >
            {categories.map((cat) => (
              <MenuItem key={cat.uuid} value={cat.id}>
                {cat.name}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Stock"
            name="stock"
            type="number"
            value={form.stock}
            onChange={handleChange}
            fullWidth
            required
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Created At"
            name="created_at"
            type="date"
            value={form.created_at}
            onChange={handleChange}
            fullWidth
          />
        </Grid>
        <Grid item xs={12}>
          <FormControlLabel
            control={
              <Checkbox
                checked={form.is_active}
                onChange={handleCheckboxChange}
              />
            }
            label="Active"
          />
        </Grid>
        <Grid item xs={12}>
          <Button type="submit" variant="contained" color="primary">
            Submit
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

export default ProductForm;
