"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

const supabase = createClient();

export default function Login() {

  const router = useRouter();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function login(){

    const { error } =
    await supabase.auth.signInWithPassword({
      email,
      password
    });

    if(error){
      alert(error.message);
      return;
    }

    setLoading(true);
  await new Promise((resolve) => setTimeout(resolve, 2000));


  // তো
  setLoading(false);
  setSuccess(true);

  setTimeout(() => {
    setSuccess(false);
  }, 1500);

    router.push("/dashboard");
  }

  return(

<div className="min-h-screen flex items-center justify-center bg-gray-100">

    <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md">

    {/* Title */}
    <h1 className="text-3xl font-bold text-center text-blue-600">
      Welcome Back
    </h1>

    <p className="text-center text-gray-500 mt-2 mb-6">
      Login to continue your daily life tracker
    </p>

    {/* Email */}
    <div className="mb-4">
      <label className="block text-gray-700 font-medium mb-2">
        Email
      </label>

      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Password */}
    <div className="mb-6">
      <label className="block text-gray-700 font-medium mb-2">
        Password
      </label>

      <input
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Login Button */}
    <button
      onClick={login}
      className="w-full bg-blue-600 text-white p-3 rounded-xl font-semibold hover:bg-blue-700 transition duration-300"
    >
      Login
    </button>
    
     {loading && (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white p-8 rounded-2xl shadow-xl text-center">

        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>

        <p className="mt-4 text-gray-700 font-medium">
          Finding your account...
        </p>

      </div>

    </div>
  )}

  {success && (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white p-8 rounded-2xl shadow-xl text-center">

        <h2 className="text-2xl font-bold text-green-600">
          Login Successful ✓
        </h2>

        </div>

      </div>
  )}
  </div>
  </div>
  )
}