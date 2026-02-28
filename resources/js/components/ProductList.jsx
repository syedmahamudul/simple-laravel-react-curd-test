import React, { useEffect, useState } from "react";
import axios from "../axios";
import { Link } from "react-router-dom";

export default function ProductList() {
    const [products, setProducts] = useState([]);

    const fetchProducts = async () => {
        const res = await axios.get("/products");
        setProducts(res.data);
    };

    const deleteProduct = async (id) => {
        if (!confirm("Delete this product?")) return;
        await axios.delete(`/products/${id}`);
        fetchProducts();
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-2xl font-bold text-gray-800">Product List</h2>
    <Link
      to="/products/create"
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
    >
      Add Product
    </Link>
  </div>

  <div className="overflow-x-auto">
    <table className="min-w-full bg-white rounded-lg shadow-md overflow-hidden">
      <thead className="bg-gray-200">
        <tr>
          <th className="px-6 py-3 text-left text-gray-700 font-semibold uppercase tracking-wider">Name</th>
          <th className="px-6 py-3 text-left text-gray-700 font-semibold uppercase tracking-wider">SKU</th>
          <th className="px-6 py-3 text-left text-gray-700 font-semibold uppercase tracking-wider">Price</th>
          <th className="px-6 py-3 text-left text-gray-700 font-semibold uppercase tracking-wider">Stock</th>
          <th className="px-6 py-3 text-left text-gray-700 font-semibold uppercase tracking-wider">Action</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr
            key={product.id}
            className="border-b hover:bg-gray-100 transition cursor-pointer"
          >
            <td className="px-6 py-4 text-gray-800">{product.name}</td>
            <td className="px-6 py-4 text-gray-800">{product.sku}</td>
            <td className="px-6 py-4 text-gray-800">${product.price}</td>
            <td className="px-6 py-4 text-gray-800">{product.stock_quantity}</td>
            <td className="px-6 py-4 space-x-2">
              <Link
                to={`/products/edit/${product.id}`}
                className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition"
              >
                Edit
              </Link>
              <button
                onClick={() => deleteProduct(product.id)}
                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  <div className="mt-6">
    <Link
      to="/orders"
      className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
    >
      Orders
    </Link>
  </div>
</div>
    );
}