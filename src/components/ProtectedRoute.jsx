import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
    const token = useSelector(state => state.auth.auth_token) || localStorage.getItem('auth_token');
    // Redirect to login if no token
    if (!token) {
        return <Navigate to="/login" replace />;
    }
    return children;
}
