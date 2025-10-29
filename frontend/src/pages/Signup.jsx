import { useState } from "react";
import API from "../Api.js";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await API.post("/user/signup", { email, password });
    if (res.data.success) {
      login(res.data.userData, res.data.token);
      navigate("/");
    } else {
      setMsg(res.data.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md w-80">
        <h2 className="text-xl font-bold text-center mb-4 text-indigo-600">Signup</h2>
        {msg && <p className="text-red-500 text-center text-sm">{msg}</p>}
        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded my-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded my-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="bg-indigo-600 text-white w-full py-2 rounded hover:bg-indigo-700 mt-2">
          Signup
        </button>
        <p className="text-sm mt-3 text-center">
          Already have an account? <Link to="/login" className="text-indigo-600">Login</Link>
        </p>
      </form>
    </div>
  );
}
