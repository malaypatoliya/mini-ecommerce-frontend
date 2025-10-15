import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

export default function PublicRoute({ children }) {
    const token = useSelector(state => state.auth.auth_token) || localStorage.getItem('auth_token');
    // Redirect to products if authenticated
    if (token) {
        return <Navigate to="/products" replace />;
    }
    return children;
}
