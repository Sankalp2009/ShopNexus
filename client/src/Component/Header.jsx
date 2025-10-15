import React from "react";

import { Link } from "react-router";

import {
  ShoppingBag,
  ShoppingCart,
  User,
  LogOut,
  Search,
  Menu,
  X,
} from "lucide-react";

import {
  Button,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
} from "@chakra-ui/react";

function Header() {
  const Links = [
    {
      path: "/",
      content: "Home",
    },
    {
      path: "/products",
      content: "Products",
    },
  ];

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <ShoppingBag className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">ShopNexus</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-8">
              {Links.map((el) => (
                <Link
                  to={el.path}
                  className="text-gray-700 hover:text-blue-600 transition-colors"
                >
                  {el.content}
                </Link>
              ))}
            </nav>

            <div className="md:flex items-center space-x-4">
              <Link
                to="/"
                className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors"
              >
                <ShoppingCart className="w-6 h-6" />
              </Link>
              <Link to="/login">
                <Button variant="outline" size="md">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button colorScheme="blue" size="md">
                  Register
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;

// import React from "react";
// import { Link } from "react-router-dom";
// import { BsHandbag  } from "react-icons/bs";
// import { useSelector, useDispatch } from "react-redux";
// import {ACTION_TYPE} from "../Redux/Auth_Reducer/action.jsx";

// function Header() {
//   const cartItems = useSelector((state) => state.Cart.items);
//   const IsAuth = useSelector((state) => state.Auth.IsAuth);
//   const cartCount = cartItems.length;
//   const dispatch = useDispatch();
  
//   const Links = [
//     { path: "/", content: "Home" },
//     { path: "/dashboard", content: "Dashboard" },
//   ];

//   return (
//     <header style={{margin: "20px",height: "60px",padding: "0 20px",display: "flex",justifyContent: "space-between",alignItems: "center",background: "#f5f5f5",borderRadius: "8px"}}>
//       {/* Navigation Links */}
//       <nav style={{ display: "flex", gap: "2rem" }}>
//         {Links.map((link) => (
//           <h2 key={link.path} style={{ margin: 0 }}>
//             <Link
//               to={link.path}
//               style={{ textDecoration: "none", color: "black" }}
//             >
//               {link.content}
//             </Link>
//           </h2>
//         ))}
//       </nav>

//         {/* Cart Icon */}
//       <div
//         style={{
//           width: "15%",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           borderRadius: "8px",
//         }}
//       >
//         {IsAuth && (
//           <div style={{ position: "relative", marginRight: "10px" }}>
//             <Link to="/checkout/cart" style={{ fontSize: "30px", color: "black" }}>
//               <BsHandbag />
//             </Link>

//             {cartCount > 0 && (
//               <span
//                 style={{
//                   position: "absolute",
//                   top: "-10px",
//                   right: "-12px",
//                   background: "#f26460",
//                   color: "white",
//                   borderRadius: "50%",
//                   padding: "2px 6px",
//                   fontSize: "16px",
//                   fontWeight: "bold",
//                 }}
//               >
//                 {cartCount}
//               </span>
//             )}
//           </div>
//         )}

      
//       <div>
//         {IsAuth && (
//           <button style={{borderRadius:"8px", padding:"2px 15px 2px 15px", border:"1px solid black", fontSize:"15px"}}
//         onClick={() => {dispatch({type:ACTION_TYPE.LOGOUT})}}
//         >Logout</button>
//         )}
//       </div>
//       </div>
//     </header>
//   );
// }

// export default Header;