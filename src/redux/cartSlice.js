import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchCart = createAsyncThunk('cart/fetch', async (_, { getState }) => {
    const token = getState().auth.token;
    const res = await axios.get('http://localhost:5000/api/v1/cart', {
        headers: { Authorization: `Bearer ${token}` }
    });
    return res.data.data;
});
export const addCartItem = createAsyncThunk('cart/add', async ({ productid, quantity }, { getState }) => {
    const token = getState().auth.token;
    const res = await axios.post('http://localhost:5000/api/v1/cart/add', { productid, quantity }, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return res.data.data;
});
export const removeCartItem = createAsyncThunk('cart/remove', async (id, { getState }) => {
    const token = getState().auth.token;
    const res = await axios.delete(`http://localhost:5000/api/v1/cart/remove/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return res.data.data;
});

const cartSlice = createSlice({
    name: 'cart',
    initialState: { items: [], loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchCart.fulfilled, (state, action) => {
            state.items = action.payload;
        });
    }
});
export default cartSlice.reducer;
