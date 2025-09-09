import React from "react";
import { NavLink } from "react-router-dom";
import logo2 from "../assets/logo2.svg";
import bell from "../assets/reminder.svg";

const Navbar = () => {
  const pageReload = () => {
    window.location.reload();
  };

  return (
    <>
      <nav className="bg-gray-700 pb-2 shadow-lg px-9 pt-1 flex items-center justify-between">
        <div className="cursor-pointer">
          <img src={logo2} title="Marvel logo" onClick={pageReload} className="w-20 h-20 object-contain" />
        </div>

        <ul className="flex space-x-8 text-white font-medium">
          <li>
            <NavLink
              to="/"
              end
              title="Home"
              className={({ isActive }) =>
                `pt-2 pb-2 pl-3 pr-3 rounded-xl cursor-pointer ${
                  isActive ? "bg-gray-800 text-white" : "hover:bg-gray-600"
                }`
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/check-email"
              title="email-check"
              className={({ isActive }) =>
                `pt-2 pb-2 pl-3 pr-3 rounded-xl cursor-pointer ${
                  isActive ? "bg-gray-800 text-white" : "hover:bg-gray-600"
                }`
              }
            >
              Is your email safe?
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/password-checker"
              title="Password checker"
              className={({ isActive }) =>
                `pt-2 pb-2 pl-3 pr-3 rounded-xl cursor-pointer ${
                  isActive ? "bg-gray-800 text-white" : "hover:bg-gray-600"
                }`
              }
            >
              Password Checker
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              title="About Us"
              className={({ isActive }) =>
                `pt-2 pb-2 pl-3 pr-3 rounded-xl cursor-pointer ${
                  isActive ? "bg-gray-800 text-white" : "hover:bg-gray-600"
                }`
              }
            >
              About Us
            </NavLink>
          </li>
        </ul>

        <div onClick={()=>{alert("Drink water")}} className="cursor-pointer text-white"><img src={bell} alt="" className="size-9"/></div>
      </nav>
    </>
  );
};

export default Navbar;
