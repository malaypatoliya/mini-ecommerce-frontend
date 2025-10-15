import React from 'react';
import { useDispatch } from 'react-redux';
import { removeCartItem } from '../../redux/cartSlice';
import { Card, CardContent, CardActions, Button, Typography } from '@mui/material';

export default function CartItem({ item }) {
    const dispatch = useDispatch();
    return (
        <Card style={{ marginBottom: 16 }}>
            <CardContent>
                <Typography variant="h6">{item.product.name}</Typography>
                <Typography>Quantity: {item.quantity}</Typography>
                <Typography>Price per item: {item.product.price}</Typography>
            </CardContent>
            <CardActions>
                <Button variant="contained" color="error" onClick={() => dispatch(removeCartItem(item._id))}>Remove</Button>
            </CardActions>
        </Card>
    );
}
