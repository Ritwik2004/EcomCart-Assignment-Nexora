import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Products from "./pages/Products.jsx";
import Cart from "./pages/Cart.jsx";

export default function App() {
  const { user, loading } = useAuth();
  return (
    ((loading) ? (<div className="text-center mt-10">Loading...</div>) :
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={user ? <Products /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={user ? <Cart /> : <Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    )
  );
}
