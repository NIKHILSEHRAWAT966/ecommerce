
import React, { useState, useContext } from "react";
import logo from "../assets/logo.png";
import { IoSearchCircleOutline, IoSearchCircle, IoCartOutline } from "react-icons/io5";
import { FaRegCircleUser } from "react-icons/fa6";
import { IoMdHome } from "react-icons/io";
import { HiOutlineCollection } from "react-icons/hi";
import { MdContacts } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { userDataContext } from "../context/UserContext";
import { authDataContext } from "../context/AuthContext";
import { shopDataContext } from "../context/ShopContext";

function Nav() {
  let { getCurrentUser, userData } = useContext(userDataContext);
  let { serverUrl } = useContext(authDataContext);
  let { showSearch, setShowSearch, search, setSearch, getCartCount } = useContext(shopDataContext);
  let [showProfile, setShowProfile] = useState(false);
  let navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.get(serverUrl + "/api/auth/logout", { withCredentials: true });
      getCurrentUser();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-full fixed top-0 z-50">
      {/* Navbar */}
      <div className="w-full h-[70px] bg-white/80 backdrop-blur-md shadow-sm flex items-center justify-between px-6 md:px-12 border-b border-gray-200">
        
        {/* Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer select-none" 
          onClick={() => navigate("/")}
        >
          <img src={logo} alt="E-Commerce Logo" className="w-9 h-9" />
          <h1 className="text-xl font-bold text-gray-900 tracking-wide">E-Commerce</h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex flex-1 justify-center">
          <ul className="flex items-center gap-8 text-gray-700 font-medium">
            {[
              { name: "Home", path: "/" },
              { name: "Collection", path: "/collection" },
              { name: "About", path: "/about" },
              { name: "Contact", path: "/contact" },
            ].map((item) => (
              <li
                key={item.name}
                className="relative group cursor-pointer"
                onClick={() => navigate(item.path)}
              >
                <span className="hover:text-violet-600 transition-colors">{item.name}</span>
                <span className="absolute left-0 bottom-[-6px] w-0 h-[2px] bg-violet-600 group-hover:w-full transition-all"></span>
              </li>
            ))}
          </ul>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6">
          {/* Search */}
          {!showSearch ? (
            <IoSearchCircleOutline
              className="w-7 h-7 text-gray-600 cursor-pointer hover:text-violet-600 transition-colors"
              onClick={() => {
                setShowSearch((prev) => !prev);
                navigate("/collection");
              }}
            />
          ) : (
            <IoSearchCircle
              className="w-7 h-7 text-violet-600 cursor-pointer"
              onClick={() => setShowSearch((prev) => !prev)}
            />
          )}

          {/* User */}
          {!userData ? (
            <FaRegCircleUser
              className="w-6 h-6 text-gray-600 cursor-pointer hover:text-violet-600 transition-colors"
              onClick={() => setShowProfile((prev) => !prev)}
            />
          ) : (
            <div
              className="w-8 h-8 bg-violet-600 text-white rounded-full flex items-center justify-center cursor-pointer font-semibold hover:bg-violet-700 transition"
              onClick={() => setShowProfile((prev) => !prev)}
            >
              {userData?.name ? userData.name[0].toUpperCase() : ""}
            </div>
          )}

          {/* Cart */}
          <div className="relative hidden md:block">
            <IoCartOutline
              className="w-6 h-6 text-gray-600 cursor-pointer hover:text-violet-600 transition-colors"
              onClick={() => navigate("/cart")}
            />
            {getCartCount() > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center bg-violet-600 text-xs text-white rounded-full shadow-md">
                {getCartCount()}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Search Bar */}
      {showSearch && (
        <div className="w-full bg-white shadow-md border-b border-gray-200 flex items-center justify-center py-3">
          <input
            type="text"
            className="w-full max-w-2xl h-11 bg-gray-50 rounded-lg px-4 text-gray-900 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
            placeholder="Search products..."
            onChange={(e) => setSearch(e.target.value)}
            value={search}
            autoFocus
          />
        </div>
      )}

      {/* Profile Dropdown */}
      {showProfile && (
        <div className="absolute top-[70px] right-6 w-48 bg-white/95 backdrop-blur-lg rounded-lg shadow-xl border border-gray-100 z-50">
          <ul className="py-2 text-sm text-gray-700">
            {!userData ? (
              <li
                className="px-4 py-2 hover:bg-violet-50 cursor-pointer"
                onClick={() => {
                  navigate("/login");
                  setShowProfile(false);
                }}
              >
                Login
              </li>
            ) : (
              <li
                className="px-4 py-2 hover:bg-violet-50 cursor-pointer"
                onClick={() => {
                  handleLogout();
                  setShowProfile(false);
                }}
              >
                Logout
              </li>
            )}
            <li
              className="px-4 py-2 hover:bg-violet-50 cursor-pointer"
              onClick={() => {
                navigate("/order");
                setShowProfile(false);
              }}
            >
              Orders
            </li>
            <li
              className="px-4 py-2 hover:bg-violet-50 cursor-pointer"
              onClick={() => {
                navigate("/about");
                setShowProfile(false);
              }}
            >
              About
            </li>
          </ul>
        </div>
      )}

      {/* Mobile Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 h-16 bg-white/90 backdrop-blur-md border-t border-gray-200 flex items-center justify-between px-8 md:hidden shadow-md">
        {[
          { icon: <IoMdHome className="w-6 h-6" />, label: "Home", path: "/" },
          { icon: <HiOutlineCollection className="w-6 h-6" />, label: "Collections", path: "/collection" },
          { icon: <MdContacts className="w-6 h-6" />, label: "Contact", path: "/contact" },
          {
            icon: (
              <div className="relative">
                <IoCartOutline className="w-6 h-6" />
                {getCartCount() > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 flex items-center justify-center bg-violet-600 text-xs text-white rounded-full">
                    {getCartCount()}
                  </span>
                )}
              </div>
            ),
            label: "Cart",
            path: "/cart",
          },
        ].map((item, i) => (
          <button
            key={i}
            className="flex flex-col items-center text-xs text-gray-600 hover:text-violet-600 transition-colors"
            onClick={() => navigate(item.path)}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Nav;
