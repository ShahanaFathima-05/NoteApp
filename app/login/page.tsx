"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { signIn } from "next-auth/react";

export default function Login() {

    const [user,setUser] = useState({
        email:"",
        password:""
    });

    const handleSubmit=async (e:any)=>{
        e.preventDefault();
        console.log(user);
        const {email,password}=user
        if(email && password){
          const res=await signIn("credentials",{email,password,redirect:false})
          if(res?.ok){
            toast.success("Login Successfull")
            setTimeout(()=>{
              window.location.href="/notes"
            },2000)
          }
        }
        else{
          toast.error("Enter valid inputs!")
        }
    }

  return (

    <main className="min-h-screen flex items-center justify-center bg-purple-50 px-4 py-10">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-purple-100 p-8 sm:p-10">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
            📝
          </div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome Back!
          </h1>
          <p className="text-gray-500 mt-2">
            Login to continue to your Note App
          </p>
        </div>

        {/* Login Form */}
        <form className="space-y-5" onSubmit={(e)=>handleSubmit}>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
                value={user.email}
                onChange={(e)=>{setUser({...user,email:e.target.value})}}
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
            />
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-gray-700">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-sm text-purple-600 hover:text-purple-800 font-medium"
              >
                Forgot Password?
              </Link>

            </div>

            <input
              type="password"
              value={user.password}
              onChange={(e)=>{setUser({...user,password:e.target.value})}}
              placeholder="Enter your password"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
            />
          </div>

          {/* Remember Me */}
          <div className="flex items-center gap-2">

            <input
              type="checkbox"
              id="remember"
              className="w-4 h-4 accent-purple-600"
            />

            <label
              htmlFor="remember"
              className="text-sm text-gray-600"
            >
              Remember me
            </label>

          </div>

          {/* Login Button */}
          <button
            type="submit"
            onClick={handleSubmit}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md"
          >
            Login
          </button>

        </form>

        {/* Register Link */}
        <p className="text-center text-sm text-gray-600 mt-8">

          Don't have an account?

          <Link
            href="/register"
            className="text-purple-600 font-semibold hover:text-purple-800 ml-1"
          >
            Sign Up
          </Link>

        </p>

        {/* Home Link */}
        <div className="text-center mt-5">

          <Link
            href="/"
            className="text-sm text-gray-500 hover:text-purple-600 transition"
          >
            ← Back to Home
          </Link>

        </div>

      </div>

    </main>
  );
}

