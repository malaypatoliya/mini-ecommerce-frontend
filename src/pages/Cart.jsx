import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart } from '../redux/cartSlice';
import CartItem from '../components/Cart/CartItem';
import { Typography } from '@mui/material';

export default function Cart() {
    const dispatch = useDispatch();
    const { items } = useSelector(state => state.cart);

    useEffect(() => {
        dispatch(fetchCart());
    }, [dispatch]);

    return (
        <div>
            <Typography variant="h4">Shopping Cart</Typography>
            {items.map(item => (
                <CartItem key={item._id} item={item} />
            ))}
        </div>
    );
}
