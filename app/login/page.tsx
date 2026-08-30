"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleLogin() {
    setMessage("Please wait...");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Login successful");
      window.location.href = "/dashboard";
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl">
        <h1 className="text-2xl font-bold mb-6">Student Login</h1>

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-slate-800 outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-slate-800 outline-none"
          />
          <button
            type="button"
            onClick={handleLogin}
            className="w-full bg-cyan-500 text-black py-3 rounded-lg font-semibold"
          >
            Login
          </button>
        </div>

        {message && <p className="mt-4 text-sm text-cyan-300">{message}</p>}

        <a href="/register" className="block text-center text-cyan-400 mt-6">
          Naya student? Register
        </a>
      </div>
    </main>
  );
}