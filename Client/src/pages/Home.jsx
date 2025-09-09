import React from "react";
import Navbar from "../components/Navbar.jsx";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <div className="h-147 flex flex-col bg-gray-800 text-white">
        <div className="flex-1 mt-41 flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-5xl font-bold mb-2">Welcome to <span className="text-red-500">Marvel</span></h1>
          <h1 className="text-4xl font-bold mb-4">
            <span className="text-blue-400">Email Breach Checker</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mb-6">
            Protect your digital identity. Check if your email has been exposed
            in any data breaches and secure your accounts before
            it’s too late.
          </p>
          <button onClick={() => navigate("/check-email")} className="bg-blue-500 hover:bg-blue-600 cursor-pointer px-6 py-3 rounded-xl font-semibold text-white shadow-lg transition duration-300">
            Let's goo
          </button>
          <div className="text-gray-400 text-center mt-35 pb-4">
            <p className="text-sm">
              © {new Date().getFullYear()} Email Breach Checker. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
