import React, { useState } from "react";
import axios from "../axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post("/register", form);
            localStorage.setItem("token", res.data.token);
            console.log("Registration Successful");
            navigate("/products");
        } catch (err) {
            alert("Error registering");
        }
    };

    return (
       <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
  <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
    <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Register</h2>

    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition"
        />
      </div>

      <div>
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition"
        />
      </div>

      <div>
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
      >
        Register
      </button>
    </form>

    <p className="text-center text-gray-600 mt-6">
      Already have an account?{" "}
      <Link to="/" className="text-green-600 hover:underline">
        Login Here
      </Link>
    </p>
  </div>
</div>
    );
}