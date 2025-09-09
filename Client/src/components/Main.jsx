import React, { useState } from "react";
import axios from "axios";

const Main = () => {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheck = async () => {
    setError("");
    setResult(null);

    if (!email) {
      setError("Please enter an email !!!");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Invalid email format");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/check-email", {
        email,
      });
      setResult(response.data);
    } catch (error) {
      console.error(error);
      setError("⚠ Error checking email, please try again");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="h-147 flex justify-center bg-gray-800">
        <div className="mt-12 p-6 bg-gray-800 text-white w-full max-w-lg">
          <h1 className="text-5xl font-bold text-center mb-4">
            Check, Is your email safe?
          </h1>

          <input
            type="email"
            className="w-full border mt-12 p-2 rounded mb-3 text-white"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button
            onClick={handleCheck}
            disabled={loading}
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 disabled:bg-gray-400"
          >
            {loading ? "Checking..." : "Check Email"}
          </button>

          {error && (
            <p className="mt-3 text-red-500 text-2xl font-semibold text-center">
              {error}
            </p>
          )}

          {result && !error && (
            <div className="mt-4 flex flex-col justify-center text-center">
              {result.breached ? (
                <>
                  <marquee
                    behavior=""
                    direction=""
                    className="flex flex-col justify-center"
                  >
                    Bro, your email is more public than your Instagram Id.
                  </marquee>
                  <div>
                    <h2 className="text-red-500 mt-3 text-2xl font-semibold">
                      ⚠ Breach Found!
                    </h2>
                    <ul className="list-disc ml-5 mt-2">
                      {result.breaches.map((b, index) => (
                        <span key={index}>
                          <strong>{b.site}</strong> – {b.date}
                          <br />
                          <span className="text-sm text-gray-300">
                            Data exposed: {b.data}
                          </span>
                        </span>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <h2 className="text-green-500 text-2xl font-semibold">
                  ✅ No breaches found
                </h2>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Main;
