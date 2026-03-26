"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  const handleLogin = async () => {
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="flex h-screen">

      {/* LEFT SIDE - Golf Theme */}
      <div className="hidden md:flex w-1/2 bg-green-700 items-center justify-center relative">

        {/* Background image */}
        <img
          src="https://images.unsplash.com/photo-1599058917212-d750089bc07e"
          className="absolute w-full h-full object-cover opacity-60"
        />

        {/* Overlay content */}
        <div className="relative text-white text-center">
          <h1 className="text-4xl font-bold mb-4">Golf Score Tracker ⛳</h1>
          <p className="text-lg">Track your game. Beat your best.</p>
        </div>

      </div>

      {/* RIGHT SIDE - Login */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 bg-white">

        <div className="w-80">
          <h1 className="text-3xl font-bold mb-6 text-center">
            Welcome Back 🏌️‍♂️
          </h1>

          <input
            className="border p-3 mb-3 w-full rounded-md"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password with show/hide */}
          <div className="relative">
            <input
              className="border p-3 mb-4 w-full rounded-md"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 cursor-pointer text-sm text-gray-500"
            >
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>

          {/* Login button with loading */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 text-white w-full py-3 rounded-md transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </div>

      </div>
    </div>
  );
}