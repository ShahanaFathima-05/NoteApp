"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function Register() {

    const router = useRouter()

    const [user, setUser] = useState({ name: "", email: "", password: "" })

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        console.log(user);
        const { name, email, password } = user
        if (!name || !email || !password) {
            toast.error('Enter Valid Inputs')
        }
        else {
            const response = await fetch('/api/register', {
                method: "POST",
                body: JSON.stringify(user)
            })
            console.log(response)
            const res = await response.json()
            console.log(res)
            if (response.status === 201) {
                toast.success('Registration Successful')
                router.push('/login')
            }
            else {
                toast.error('Registration Failed')
            }
            setUser({ name: "", email: "", password: "" })
        }
    }

    return (
        <main className="min-h-screen flex items-center justify-center bg-purple-50 px-4 py-10">

            <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-purple-100 p-8 sm:p-10">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
                        📝
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
                    <p className="text-gray-500 mt-2">Sign up to start organizing your notes</p>
                </div>

                {/* Register Form */}
                <form className="space-y-5">
                    {/* Username */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                        <input type="text" value={user.name} onChange={(e) => { setUser({ ...user, name: e.target.value }) }} placeholder="Enter your full name" required className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition" />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                        <input type="email" value={user.email} onChange={(e) => { setUser({ ...user, email: e.target.value }) }} placeholder="Enter your email" required className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition" />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                        <input type="password" value={user.password} onChange={(e) => { setUser({ ...user, password: e.target.value }) }} placeholder="Create a password" required minLength={6} className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition" />
                    </div>

                    {/* Register Button */}
                    <button type="submit" onClick={handleSubmit} className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition duration-300 shadow-md">
                        Create Account
                    </button>
                </form>

                {/* Login Link */}
                <p className="text-center text-sm text-gray-600 mt-8">
                    Already have an account?
                    <Link href="/login" className="text-purple-600 font-semibold hover:text-purple-800 ml-1">Login</Link>
                </p>

                {/* Home Link */}
                <div className="text-center mt-5">
                    <Link href="/" className="text-sm text-gray-500 hover:text-purple-600 transition"> ← Back to Home</Link>
                </div>

            </div>

        </main>
    );
}
