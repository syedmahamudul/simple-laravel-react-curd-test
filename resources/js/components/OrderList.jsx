import React, { useEffect, useState } from "react";
import axios from "../axios";
import { Link } from "react-router-dom";

export default function OrderList() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        axios.get("/orders").then(res => setOrders(res.data));
    }, []);

    return (
       <div className="p-6 bg-gray-50 min-h-screen">
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-2xl font-bold text-gray-800">Orders</h2>
    <div className="space-x-3">
      <Link
        to="/orders/create"
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Create Order
      </Link>
      <Link
        to="/products"
        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
      >
        Products
      </Link>
    </div>
  </div>

  <div className="overflow-x-auto">
    <table className="min-w-full bg-white rounded-lg shadow-md overflow-hidden">
      <thead className="bg-gray-200">
        <tr>
          <th className="px-6 py-3 text-left text-gray-700 font-semibold uppercase tracking-wider">ID</th>
          <th className="px-6 py-3 text-left text-gray-700 font-semibold uppercase tracking-wider">Customer</th>
          <th className="px-6 py-3 text-left text-gray-700 font-semibold uppercase tracking-wider">Total</th>
          <th className="px-6 py-3 text-left text-gray-700 font-semibold uppercase tracking-wider">Status</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr
            key={order.id}
            className="border-b hover:bg-gray-100 transition cursor-pointer"
          >
            <td className="px-6 py-4 text-gray-800">{order.id}</td>
            <td className="px-6 py-4 text-gray-800">{order.customer_name}</td>
            <td className="px-6 py-4 text-gray-800">{order.total_amount}</td>
            <td className={`px-6 py-4 font-medium ${
              order.status === 'Pending'
                ? 'text-yellow-500'
                : order.status === 'Completed'
                ? 'text-green-600'
                : 'text-red-500'
            }`}>
              {order.status}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>
    );
}