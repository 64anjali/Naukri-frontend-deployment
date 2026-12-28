import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaSearch, FaBars, FaTimes, FaUser } from "react-icons/fa";
import { isAuthenticated, logout } from "../services/authService";
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user,setUser]=useState(null);
  const location=useLocation();
  const navigate=useNavigate();
  const handleLogout=()=>{
    logout();
    setUser(null);
    navigate("/");
  }
  useEffect(()=>{
    let currentUser = isAuthenticated();
    setUser(currentUser);
  },[location.pathname]);

  return (
    <div>
      <nav className="bg-white shadow-xl z-50">
        <div className="container mx-auto px-4">
          <div className="flex gap-x-2 justify-between items-center h-16">
            {/* Logo */}
            <Link
              to={user?"/jobs":""}
              className="flex items-center font-bold text-xl space-x-2">
              <span className="text-2xl text-blue-500">JobPortal</span>
            </Link>
            {/* Search Bar */}
            <div className="flex-1 justify-center mx-8 items-center">
              {/* <div className="relative w-full flex max-w-md hidden md:flex">
                <FaSearch className="absolute left-3 top-1/3 text-gray-400" />
                <input
                  type="text"
                  className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 outline-none"
                  placeholder="Search Jobs..."
                />
              </div> */}
            </div>
            {/* User */}
            {user?(
              <>
              {console.log(user["name"])}
              <span className="hidden md:flex items-center space-x-2 text-gray-700">
                <FaUser/>
                <span>{user?.name}</span>
              </span>
              {/* Logout btn */}
              <div className="hidden md:flex">
              <div>
                <button onClick={handleLogout} className="bg-red-400 text-sm py-2 px-4 text-gray-700 rounded-md">
                  Logout
                </button>
              </div>
            </div>
              </>
            ):(
              <>
              <div className="hidden md:flex">
              <Link to="/login">
                <button className="bg-blue-400 text-sm py-2 px-4 text-gray-700 rounded-md">
                  Sign In
                </button>
              </Link>
            </div>
              </>
            )}

            <div>
              <button onClick={()=>setIsMenuOpen(!isMenuOpen)}className="md:hidden">
                {isMenuOpen?<FaTimes className="text-xl"/>: <FaBars className="text-xl" />}
              </button>
            </div> 
          </div>
          {isMenuOpen && (
              <div className="md:hidden border-t border-gray-200 py-4 space-y-3">
                <div className="relative w-full flex max-w-md md:flex">
                <FaSearch className="absolute left-3 top-1/3 text-gray-400" />
                <input
                  type="text"
                  className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 outline-none"
                  placeholder="Search Jobs..."
                />
                </div>
                <div className="md:flex">
                <Link to="/login">
                <button className="bg-blue-400 text-sm py-2 px-4 text-gray-700 rounded-md">
                  Sign In
                </button>
              </Link>
               </div>
              </div>
            )}
          <div></div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
