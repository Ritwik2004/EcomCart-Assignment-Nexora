import API from "../Api.js";
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";


export default function ProductCard({ product }) {
  const [msg, setMsg] = useState("");
  const {token} = useAuth()

  const handleAddToCart = async () => {
    const res = await API.post("/cart/addCart", { productId: product._id },{headers : {Authorization : `Bearer ${token}`}});
    if (res.data.message) setMsg(res.data.message);
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-4 hover:shadow-2xl transition">
      <img src={product.Image} alt={product.Name} className="rounded-lg h-40 w-full object-cover" />
      <h3 className="mt-3 font-semibold text-lg">{product.Name}</h3>
      <p className="text-gray-600">₹{product.price}</p>
      <button
        onClick={handleAddToCart}
        className="mt-4 bg-indigo-600 text-white px-3 py-2 rounded-lg w-full hover:bg-indigo-700"
      >
        Add to Cart
      </button>
      {msg && <p className="text-green-600 text-sm mt-1">{msg}</p>}
    </div>
  );
}
