import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const [err, setErr] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = login(form.email, form.password);
    if (ok) navigate("/account");
    else setErr("Invalid credentials");
  };

  return (
    <form onSubmit={handleSubmit} className="w-[25%]  bg-zinc-800 p-5 flex flex-col gap-2 rounded-md text-white">
      <h2 className="text-2xl">Login</h2>
      
      <input className="p-2 bg-zinc-800 outline-none"
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input className="p-2 bg-zinc-800 outline-none"
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <p style={{ color: "red" }}>{err}</p>

      <button className="bg-green-700 p-3 rounded-md" type="submit">Login</button>
      <span>Don't have an account? <Link to="/register" className="text-green-300">signup</Link></span>
    </form>
  );
}
