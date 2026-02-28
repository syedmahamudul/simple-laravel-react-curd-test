import React, { useEffect, useState } from "react";
import axios from "../axios";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function ProductForm() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [form, setForm] = useState({
        name: "",
        sku: "",
        price: "",
        stock_quantity: ""
    });

    useEffect(() => {
        if (id) {
            axios.get(`/products/${id}`).then(res => {
                setForm(res.data.data);
            });
        }
    }, [id]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (id) {
            await axios.put(`/products/${id}`, form);
        } else {
            await axios.post("/products", form);
        }

        navigate("/products");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                    {id ? "Edit Product" : "Create Product"}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <input
                            type="text"
                            name="name"
                            placeholder="Name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />
                    </div>

                    <div>
                        <input
                            type="text"
                            name="sku"
                            placeholder="SKU"
                            value={form.sku}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />
                    </div>

                    <div>
                        <input
                            type="number"
                            name="price"
                            placeholder="Price"
                            value={form.price}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />
                    </div>

                    <div>
                        <input
                            type="number"
                            name="stock_quantity"
                            placeholder="Stock"
                            value={form.stock_quantity}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
                    >
                        Save
                    </button>
                </form>
                <br />
                <div className="flex justify-center mt-6">
                    <Link
                        to="/products"
                        className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 hover:shadow-lg transition"
                    >
                        Back
                    </Link>
                </div>
            </div>
        </div>
    );
}