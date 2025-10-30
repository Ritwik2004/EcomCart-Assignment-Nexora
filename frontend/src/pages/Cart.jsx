import { useEffect, useState } from "react";
import API from "../Api.js";
import CartItem from "../components/CartItem.jsx";
import CheckoutModal from "../components/CheckoutModal.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [receipt, setReceipt] = useState(null);
  const {token} = useAuth()

  const loadCart = async () => {
    const res = await API.get("/cart/getCart",{headers : {Authorization : `Bearer ${token}`}});
    setCart(res.data.cart);
    setTotal(res.data.total);
  };

  const removeItem = async (id) => {
    await API.delete(`/cart/removeCart/${id}`, {headers : {Authorization : `Bearer ${token}`}});
    loadCart();
  };

  const checkout = async () => {
    const res = await API.get("/cart/checkout",{headers : {Authorization : `Bearer ${token}`}});
    setReceipt(res.data.receipt);
    loadCart();
  };

  useEffect(() => {
    loadCart();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {cart.length ? (
        <div className="bg-white p-6 rounded-xl shadow-md">
          {cart.map((item) => (
            <CartItem key={item._id} item={item} removeItem={removeItem} />
          ))}
          <div className="flex justify-between mt-4 font-semibold">
            <span>Total:</span>
            <span>₹{total}</span>
          </div>
          <button onClick={checkout} className="mt-6 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 cursor-pointer">
            Checkout
          </button>
        </div>
      ) : (
        <p>Your cart is empty.</p>
      )}

      {receipt && <CheckoutModal receipt={receipt} onClose={() => setReceipt(null)} />}
    </div>
  );
}
