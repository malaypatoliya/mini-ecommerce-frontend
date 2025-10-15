import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts, deleteProduct } from "../../redux/productSlice";
import ProductItem from "./ProductItem";
import { useNavigate } from "react-router-dom";

export default function ProductList() {
  const { items, loading } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 sm:mb-0">
          🛍️ Product Management
        </h1>
        <button
          onClick={() => navigate("/products/edit/new")}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg shadow-md transition-all duration-300"
        >
          + Add Product
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-20">
          <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* Product Grid */}
      {!loading && items?.length > 0 ? (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((product) => (
            <ProductItem
              key={product._id}
              product={product}
              onEdit={() => navigate(`/products/edit/${product.uuid}`)}
              onDelete={() => dispatch(deleteProduct(product.uuid))}
            />
          ))}
        </div>
      ) : (
        !loading && (
          <p className="text-center text-gray-500 mt-10">
            No products found. Start by adding one!
          </p>
        )
      )}
    </div>
  );
}
