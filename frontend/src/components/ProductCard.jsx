// import API from "../Api.js";
// import { useState } from "react";
// import { useAuth } from "../context/AuthContext.jsx";


// export default function ProductCard({ product, isCart }) {
//   const [msg, setMsg] = useState("");
//   const { token } = useAuth()

//   const handleAddToCart = async () => {
//     const res = await API.post("/cart/addCart", { productId: product._id }, { headers: { Authorization: `Bearer ${token}` } });
//     if (res.data.message) setMsg(res.data.message);
//   };
//   const handleRemoveFromCart = async (id) => {
//     const res = await API.delete(`/cart/removeCart/${product._id}`, { headers: { Authorization: `Bearer ${token}` } });
//     if (res.data.message) setMsg(res.data.message);
//   }

//   return (
//     <div className="bg-white shadow-lg rounded-xl p-4 hover:shadow-2xl transition">
//       <img src={product.Image} alt={product.Name} className="rounded-lg h-40 w-full object-cover" />
//       <h3 className="mt-3 font-semibold text-lg">{product.Name}</h3>
//       <p className="text-gray-600">₹{product.price}</p>
//       ({isCart}?{
//         <button
//           onClick={handleAddToCart}
//           className="mt-4 bg-indigo-600 text-white px-3 py-2 rounded-lg w-full hover:bg-indigo-700 cursor-pointer"
//         >
//           Add to Cart
//         </button>
//       } : {
//         <button
//           onClick={handleRemoveFromCart}
//           className="mt-4 bg-indigo-600 text-white px-3 py-2 rounded-lg w-full hover:bg-indigo-700 cursor-pointer"
//         >
//           Remove from Cart
//         </button>
//       })
//       {msg && <p className="text-green-600 text-sm mt-1">{msg}</p>}
//     </div>
//   );
// }

// -------------------------------------------------------------------------------------
import { useState } from "react";

export default function ProductCard({ product, isInCart, toggleCartProduct }) {
  const [msg, setMsg] = useState("");

  const handleToggle = async () => {
    try {
      await toggleCartProduct(product._id, isInCart);
      setMsg(isInCart ? "Removed from cart!" : "Added to cart!");
      setTimeout(() => setMsg(""), 2000);
    } catch (error) {
      setMsg("Action failed. Try again.");
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-4 hover:shadow-2xl transition">
      <img
        src={product.Image}
        alt={product.Name}
        className="rounded-lg h-40 w-full object-cover"
      />
      <h3 className="mt-3 font-semibold text-lg">{product.Name}</h3>
      <p className="text-gray-600">₹{product.price}</p>

      <button
        onClick={handleToggle}
        className={`mt-4 w-full px-3 py-2 rounded-lg font-medium transition ${
          isInCart
            ? "bg-red-500 hover:bg-red-600 text-white"
            : "bg-indigo-600 hover:bg-indigo-700 text-white"
        }`}
      >
        {isInCart ? "Remove from Cart" : "Add to Cart"}
      </button>

      {msg && (
        <p
          className={`text-sm mt-2 ${
            msg.includes("Removed") ? "text-red-500" : "text-green-500"
          }`}
        >
          {msg}
        </p>
      )}
    </div>
  );
}
