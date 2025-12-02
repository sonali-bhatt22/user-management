import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    register(form);
    navigate("/account");
  };

  return (
    <form onSubmit={handleSubmit} className="w-[25%] flex flex-col gap-2 bg-zinc-800 text-white p-5 rounded">
      <h2 className="text-2xl">Create Account</h2>

      <input
        placeholder="Name" className="p-2 bg-zinc-800 outline-none"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Email" className="p-2 bg-zinc-800 outline-none"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        type="password" className="p-2 bg-zinc-800 outline-none"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <button className="bg-green-700 p-3 rounded-md" type="submit">Register</button>
      <span>Already have an account? <Link to="/login" className="text-green-300 cursor-pointer">signin</Link></span>
    </form>
  );
}
