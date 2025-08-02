import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setMessage("✅ Signup successful!");
    } catch (error) {
      setMessage("❌ " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0d0d0d] via-[#131313] to-[#1a1a1a] flex items-center justify-center px-4">
      <div className="bg-black/30 backdrop-blur-xl border border-[#2d2dff50] rounded-3xl p-10 shadow-[0_0_30px_#2d2dff40] w-full max-w-md transition-all duration-300">
        <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#2d2dff] to-[#ff2dfd] text-center mb-8">
          Join Rajputana Vision
        </h2>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-3 rounded-xl bg-[#1f1f1f] text-white placeholder-gray-400 border border-[#2d2dff50] focus:ring-2 focus:ring-[#2d2dff] transition-all duration-200"
        />

        <input
          type="password"
          placeholder="Create password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 px-4 py-3 rounded-xl bg-[#1f1f1f] text-white placeholder-gray-400 border border-[#2d2dff50] focus:ring-2 focus:ring-[#ff2dfd] transition-all duration-200"
        />

        <button
          onClick={handleSignup}
          className="w-full bg-gradient-to-r from-[#2d2dff] to-[#ff2dfd] text-white py-3 rounded-xl font-semibold hover:shadow-[0_0_15px_#2d2dff80] transition-all"
        >
          Create Account
        </button>

        {message && (
          <p className="text-sm text-center mt-4 text-gray-300">{message}</p>
        )}
      </div>
    </div>
  );
}