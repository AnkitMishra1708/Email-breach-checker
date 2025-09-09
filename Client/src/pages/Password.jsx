import React, { useState } from "react";
import Navbar from "../components/Navbar";

const Password = () => {
  const [length, setLength] = useState(8);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");

  const generatePassword = () => {
    let chars = "";
    if (includeLowercase) chars += "abcdefghijklmnopqrstuvwxyz";
    if (includeUppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeNumbers) chars += "0123456789";
    if (includeSymbols) chars += "!@#$%^&*_<>?";

    if (chars === "") {
      setPassword("Select at least one option!");
      return;
    }

    let pwd = "";
    for (let i = 0; i < length; i++) {
      pwd += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(pwd);
    checkStrength(pwd);
  };

  const checkStrength = (pwd) => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 1) setStrength("Weak ❌");
    else if (score === 2) setStrength("Medium ⚠️");
    else if (score === 3) setStrength("Strong ✅");
    else setStrength("Very Strong 🔥");
  };
  return (
    <>
      <Navbar />
      <div className="h-147 bg-gray-800 text-white flex flex-col">
        <div className="bg-gray-800 text-white p-6 rounded-2xl shadow-lg w-full max-w-xl mx-auto mt-10">
          <h2 className="text-4xl font-bold mb-15 text-center text-blue-400">
            Password Generator
          </h2>

          <div className="flex items-center justify-between bg-gray-700 px-4 py-3 rounded-xl mb-4">
            <span className="text-lg break-all">
              {password || "Set your preferences and generate a password"}
            </span>
            <div className="space-x-4 flex items-center">
              <span className="font-semibold">{strength}</span>
              <button
                onClick={() => {
                  if (password) {
                    navigator.clipboard.writeText(password);
                  }
                }}
                title="Copy to Clipboard"
                className="hover:text-gray-400 pt-2 pb-2 cursor-pointer rounded-xl font-semibold text-white transition duration-300"
              >
                Copy
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label className="block mb-1">Password Length: {length}</label>
            <input
              type="range"
              min="2"
              max="20"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 mb-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={includeLowercase}
                onChange={() => setIncludeLowercase(!includeLowercase)}
              />
              <span>Lowercase</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={includeUppercase}
                onChange={() => setIncludeUppercase(!includeUppercase)}
              />
              <span>Uppercase</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={includeNumbers}
                onChange={() => setIncludeNumbers(!includeNumbers)}
              />
              <span>Numbers</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={includeSymbols}
                onChange={() => setIncludeSymbols(!includeSymbols)}
              />
              <span>Symbols</span>
            </label>
          </div>

          <button
            onClick={generatePassword}
            className="w-full bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-xl font-semibold text-white shadow-lg transition duration-300"
          >
            Generate Password
          </button>
        </div>
      </div>
    </>
  );
};

export default Password;
