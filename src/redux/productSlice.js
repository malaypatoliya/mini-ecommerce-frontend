import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchProducts = createAsyncThunk('products/fetchAll', async () => {
    const res = await axios.get('http://localhost:5000/api/v1/products');
    return res.data.data;
});
export const addProduct = createAsyncThunk('products/add', async (product, { getState }) => {
    const token = getState().auth.token;
    const res = await axios.post('http://localhost:5000/api/v1/products', product, {
        headers: { token }
    });
    return res.data.data;
});
export const updateProduct = createAsyncThunk('products/update', async ({ id, product }, { getState }) => {
    const token = getState().auth.token;
    const res = await axios.put(`http://localhost:5000/api/v1/products/${id}`, product, {
        headers: { token }
    });
    return res.data.data;
});
export const deleteProduct = createAsyncThunk('products/delete', async (id, { getState }) => {
    const token = getState().auth.token;
    const res = await axios.delete(`http://localhost:5000/api/v1/products/${id}`, {
        headers: { token }
    });
    return res.data.data;
});

const productSlice = createSlice({
    name: 'products',
    initialState: { items: [], loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.items = action.payload;
        });
    }
});
export default productSlice.reducer;
