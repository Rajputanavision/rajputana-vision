import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setMessage("✅ Login successful!");
    } catch (error) {
      setMessage("❌ " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0d0d0d] via-[#131313] to-[#1a1a1a] flex items-center justify-center px-4">
      <div className="bg-black/30 backdrop-blur-xl border border-[#ff2dfd50] rounded-3xl p-10 shadow-[0_0_30px_#ff2dfd40] w-full max-w-md transition-all duration-300">
        <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#ff2dfd] to-[#2d2dff] text-center mb-8">
          Login Rajputana Vision 
        </h2>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-3 rounded-xl bg-[#1f1f1f] text-white placeholder-gray-400 border border-[#ff2dfd50] focus:ring-2 focus:ring-[#ff2dfd] transition-all duration-200"
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 px-4 py-3 rounded-xl bg-[#1f1f1f] text-white placeholder-gray-400 border border-[#ff2dfd50] focus:ring-2 focus:ring-[#2d2dff] transition-all duration-200"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-gradient-to-r from-[#ff2dfd] to-[#2d2dff] text-white py-3 rounded-xl font-semibold hover:shadow-[0_0_15px_#ff2dfd80] transition-all"
        >
          Log In
        </button>

        {message && (
          <p className="text-sm text-center mt-4 text-gray-300">{message}</p>
        )}
      </div>
    </div>
  );
}