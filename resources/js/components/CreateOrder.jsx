import React, { useEffect, useState } from "react";
import axios from "../axios";
import { Link, useNavigate } from "react-router-dom";

export default function CreateOrder() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [customerName, setCustomerName] = useState("");
    const [items, setItems] = useState([]);

    useEffect(() => {
        axios.get("products").then(res => setProducts(res.data));
    }, []);

    const addItem = () => {
        setItems([...items, { product_id: "", quantity: 1 }]);
    };

    const handleChange = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    };

    const calculateTotal = () => {
        return items.reduce((total, item) => {
            const product = products.find(p => p.id == item.product_id);
            if (!product) return total;
            return total + product.price * item.quantity;
        }, 0);
    };

    const submitOrder = async () => {
        await axios.post("/orders", {
            customer_name: customerName,
            items
        });

        navigate("/orders");
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8 space-y-6">
                <h2 className="text-3xl font-bold text-gray-800 text-center">Create Order</h2>

                {/* Customer Name */}
                <div>
                    <input
                        type="text"
                        placeholder="Customer Name"
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                </div>

                {/* Add Product Button */}
                <div>
                    <button
                        onClick={addItem}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                    >
                        Add Product
                    </button>
                </div>

                {/* Dynamic Products */}
                <div className="space-y-4">
                    {items.map((item, index) => (
                        <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-2 sm:space-y-0">
                            <select
                                onChange={(e) => handleChange(index, "product_id", e.target.value)}
                                className="flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            >
                                <option value="">Select Product</option>
                                {products.map((p) => (
                                    <option key={p.id} value={p.id}>
                                        {p.name} (${p.price})
                                    </option>
                                ))}
                            </select>

                            <input
                                type="number"
                                min="1"
                                value={item.quantity}
                                onChange={(e) => handleChange(index, "quantity", e.target.value)}
                                className="w-24 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            />
                        </div>
                    ))}
                </div>

                {/* Total */}
                <h3 className="text-xl font-semibold text-gray-700">Total: ${calculateTotal()}</h3>

                {/* Submit Button */}
                <div>
                    <button
                        onClick={submitOrder}
                        className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
                    >
                        Submit Order
                    </button>
                </div>

                <div className="flex justify-center mt-6">
                    <Link
                        to="/orders"
                        className="px-6 py-3 bg-linear-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-full shadow-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105"
                    >
                        Back to Orders
                    </Link>
                </div>
            </div>
        </div>
    );
}