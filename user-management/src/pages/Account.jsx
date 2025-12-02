import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Account() {
  const { user, update, logout } = useContext(AuthContext);
  const [form, setForm] = useState(user);

  const handleSave = () => {
    update(form);
    alert("Updated!");
  };

  return (
    <div className="w-[25%] flex flex-col gap-2 bg-zinc-800 p-5 rounded-md text-white">
      <h2 className="text-2xl">Account Info</h2>

      <input className="p-2 bg-zinc-800 outline-none"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input className="p-2 bg-zinc-800 outline-none"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <button className="bg-green-700 p-3 rounded-md" onClick={handleSave}>Save</button>
      <button className="bg-green-700 p-3 rounded-md" onClick={logout}>Logout</button>
      
    </div>
  );
}
