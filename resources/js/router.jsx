// resources/js/router.js
import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import OrderList from "./components/OrderList";
import CreateOrder from "./components/CreateOrder";
import NotFound from "./components/NotFound";

export default function Router() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/create" element={<ProductForm />} />
            <Route path="/products/edit/:id" element={<ProductForm />} />
            <Route path="/orders" element={<OrderList />} />
            <Route path="/orders/create" element={<CreateOrder />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}