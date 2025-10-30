// import { useCallback, useEffect, useState } from "react";
// import API from "../Api.js";
// import ProductCard from "../components/ProductCard.jsx";
// import { useAuth } from "../context/AuthContext.jsx";

// export default function Products() {
//   const {token, user} = useAuth()
//   const [products, setProducts] = useState([]);
//   const [cartProduct, setCartProduct] = useState([]);


//     const idToString = useCallback((x) => {
//     if (!x) return null;
//     if (typeof x === "string") return x;
//     if (typeof x === "object" && typeof x.toString === "function") return x.toString();
//     return String(x);
//   }, []);

//   const loadCart = async () => {
//     const res = await API.get("/cart/getCart",{headers : {Authorization : `Bearer ${token}`}});
//     console.log("ids : ",res.data.cart[0]._id)
//     console.log(typeof res.data.cart[0]._id)
//     setCartProduct(res.data.cart[0]._id);
//   };

//   const toggleCartProduct = async (productId)=>{
//     const isCart = cartProduct.includes(productId);
//     try {
//       const res =  isCart ? 
//       await API.post(`/cart/addCart`,{productId},{headers : {Authorization : `Bearer ${token}`}}) : await API.delete(`/cart/removeCart/${productId}`,{headers : {Authorization : `Bearer ${token}`}});
//       // const res = await API.post("/cart/addCart", { productId: product._id },{headers : {Authorization : `Bearer ${token}`}});
//     // if (res.data.message) setMsg(res.data.message);
//       if(res.data.success){
//         setCartProduct((prev)=>(isCart ? prev.filter((id)=>id !==productId) : [...prev, productId]));
//       }else{
//         alert(res?.data?.message || "Failed to update favorite.");
//       }
//     } catch (error) {
//       console.error("Error toggling favorite:", error);
//       alert("Network error while updating favorite.");
//     }
//   }

//   useEffect(() => {
//     API.get("/products").then(res => setProducts(res.data));
//     loadCart()
//   }, []);

//   return (
//     <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//       {products.map((p) => {
//         const productId = idToString(p._id);
//         const isCart = cartProduct.includes(productId)
//         return(
//         <ProductCard key={p._id} product={p} isCart={isCart} />
//       )})}
//     </div>
//   );
// }

// --------------------------------------------------------------------------------
import { useCallback, useEffect, useState } from "react";
import API from "../Api.js";
import ProductCard from "../components/ProductCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Products() {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [cartProducts, setCartProducts] = useState([]);

  // ✅ Convert _id safely into string
  const idToString = useCallback((x) => {
    if (!x) return null;
    if (typeof x === "string") return x;
    if (typeof x === "object" && typeof x.toString === "function") return x.toString();
    return String(x);
  }, []);

  // ✅ Load all products
  const loadProducts = async () => {
    const res = await API.get("/products");
    setProducts(res.data);
  };

  // ✅ Load user's cart products
  const loadCart = async () => {
    const res = await API.get("/cart/getCart", {
      headers: { Authorization: `Bearer ${token}` },
    });

    // assuming res.data.cart is an array of product objects
    const ids = res.data.cart.map((item) => idToString(item._id));
    setCartProducts(ids);
  };

  // ✅ Toggle between add/remove
  const toggleCartProduct = async (productId, isInCart) => {
    try {
      let res;
      if (isInCart) {
        res = await API.delete(`/cart/removeCart/${productId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCartProducts((prev) => prev.filter((id) => id !== productId));
      } else {
        res = await API.post(
          `/cart/addCart`,
          { productId },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setCartProducts((prev) => [...prev, productId]);
      }

      if (!res.data.success) {
        alert(res.data.message || "Failed to update cart.");
      }
    } catch (error) {
      console.error("Error toggling cart:", error);
      alert("Network error while updating cart.");
    }
  };

  useEffect(() => {
    loadProducts();
    if (token) loadCart();
  }, [token]);

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((p) => {
        const productId = idToString(p._id);
        const isInCart = cartProducts.includes(productId);

        return (
          <ProductCard
            key={p._id}
            product={p}
            isInCart={isInCart}
            toggleCartProduct={toggleCartProduct}
          />
        );
      })}
    </div>
  );
}
