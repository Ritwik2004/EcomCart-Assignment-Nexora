// -----------------------------------------------------------------------------------------------------------
// import { Link, useLocation } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { useState } from "react";

// export default function Navbar() {
//   const location = useLocation();
//   const { user, logout } = useAuth();

//   const isCartPage = location.pathname === "/cart"; // check if current route is cart

//   return (
//     <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center">
//       <Link to="/" className="text-2xl font-bold">🛍️ Vibe Commerce</Link>

//       <div className="flex items-center gap-4">
//         {/* Show only if user is logged in */}
//         {user && (
//           <Link
//             to={isCartPage ? "/" : "/cart"}
//             className="hover:underline"
//           >
//             {isCartPage ? "Products" : "Cart"}
//           </Link>
//         )}

//         {/* Auth Buttons */}
//         {user ? (
//           <button
//             onClick={logout}
//             className="bg-white text-indigo-600 px-3 py-1 rounded"
//           >
//             Logout
//           </button>
//         ) : (
//           <>
//             <Link to="/login" className="hover:underline">
//               Login
//             </Link>
//             <Link to="/signup" className="hover:underline">
//               Signup
//             </Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }

// -------------------------------------------------------------------------------
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ShoppingCart, LogOut, LogIn, UserPlus, Store } from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const { user, logout } = useAuth();

  const isCartPage = location.pathname === "/cart";
  const isAuthPage = ["/login", "/signup"].includes(location.pathname);

  // hide navbar on login/signup pages
  if (isAuthPage) return null;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-full mx-auto px-5 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-indigo-600 font-extrabold text-2xl"
        >
          <Store className="w-7 h-7" />
          <span>Vibe Commerce</span>
        </Link>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {user && (
            <Link
              to={isCartPage ? "/" : "/cart"}
              className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition"
            >
              {isCartPage ? (
                <>
                  <Store className="w-5 h-5" />
                  <span className="font-medium">Products</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  <span className="font-medium">Cart</span>
                </>
              )}
            </Link>
          )}

          {user ? (
            <button
              onClick={logout}
              className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-full hover:bg-indigo-700 cursor-pointer transition"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium"
              >
                <LogIn className="w-4 h-4" />
                Login
              </Link>
              <Link
                to="/signup"
                className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-full hover:bg-indigo-700 transition font-medium"
              >
                <UserPlus className="w-4 h-4" />
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
