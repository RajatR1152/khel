'use client'
import axios from 'axios'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { toast } from 'react-toastify'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const router = useRouter();

    const submit = (e) => {
        e.preventDefault();
        axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/admin`, { email, password }).then((res) => {
            if (res.data.code == 200) {
                toast.success("login successfull");
                localStorage.setItem("IA", true);
                router.push('/');
            }
            else {
                toast.error(res.data.message);
            }
        })
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-900 to-teal-700 px-4">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
                    Admin Login
                </h2>

                <form onSubmit={submit} className="space-y-5">

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="admin@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                        />
                    </div>

                    <button
                        type="submit"
                        onClick={() => { submit() }}
                        className="w-full bg-teal-700 hover:bg-teal-800 text-white py-2 rounded-lg font-semibold transition"
                    >
                        Login
                    </button>

                    <Link href={'/reset'} className='text-md text-center text-[#215150] capitalize font-semibold'>reset password</Link>

                </form>

            </div>
        </div>
    )
}