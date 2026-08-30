"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");
    if (ref) setReferralCode(ref);
  }, []);

  async function handleRegister() {
    setMessage("Please wait...");
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName, referral_code: referralCode } },
    });
    setMessage(error ? error.message : "Account ban gaya. Email check karo.");
  }

  const box = "w-full px-4 py-3 rounded-lg bg-slate-800 outline-none";

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl">
        <h1 className="text-2xl font-bold mb-6">Student Register</h1>
        <div className="space-y-4">
          <input className={box} placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          <input className={box} placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className={box} placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <input className={box} placeholder="Referral Code" value={referralCode} onChange={(e) => setReferralCode(e.target.value)} />
          <button type="button" onClick={handleRegister} className="w-full bg-cyan-500 text-black py-3 rounded-lg font-semibold">
            Register
          </button>
        </div>
        {message && <p className="mt-4 text-sm text-cyan-300">{message}</p>}
        <a href="/login" className="block text-center text-cyan-400 mt-6">
          Pehle se account hai? Login
        </a>
      </div>
    </main>
  );
}