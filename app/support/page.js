'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import qr from '@/app/assets/imgs/qrcode.png'

export default function DonationSection() {
    const [amount, setAmount] = useState(500)
    const [showModal, setShowModal] = useState(false)

    const presetAmounts = [500, 1000, 2500, 5000]

    const supportOptions = [
        {
            title: 'Sponsor a Child',
            desc: 'Help provide training, equipment, and mentorship to one child. Your support ensures consistent growth and opportunity.',
        },
        {
            title: 'Support a Program',
            desc: 'Contribute to organizing sports sessions, camps, and community events. Your donation helps us reach more communities and expand our impact.',
            highlight: true,
        },
        {
            title: 'Fund Education & Health',
            desc: 'Support initiatives focused on education, hygiene, and nutrition. Help children build healthier and brighter futures.',
        },
    ]

    return (
        <section className="w-full">

            <div className="bg-teal-900 text-white text-center py-16 px-4">
                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                    Support Our Mission
                </h1>
                <p className="max-w-2xl mx-auto text-gray-200">
                    Help us transform lives and empower communities through the power of sports.
                </p>
            </div>

            <div className="bg-gray-100 text-center py-12 px-4">
                <p className="max-w-3xl mx-auto text-gray-700 leading-relaxed">
                    Your support helps us reach children from underserved communities and provide them opportunities to grow, learn, and succeed.
                </p>
            </div>

            <div className="bg-gray-100 px-4 pb-16">
                <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-3">
                    {supportOptions.map((item, index) => (
                        <div
                            key={index}
                            className={`bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition ${item.highlight ? 'border-2 border-teal-800' : ''
                                }`}
                        >
                            <h3 className="text-lg font-semibold text-teal-900 mb-2">
                                {item.title}
                            </h3>
                            <p className="text-gray-600 text-sm">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-gray-100 py-16 px-4 md:px-10 lg:px-24">
                <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

                    <div className="bg-white rounded-2xl shadow-md p-8">

                        <h3 className="text-xl font-semibold mb-6">
                            Choose Amount
                        </h3>

                        <div className="flex flex-wrap gap-3 mb-6">
                            {presetAmounts.map((amt) => (
                                <button
                                    key={amt}
                                    onClick={() => setAmount(amt)}
                                    className={`px-5 py-2 rounded-lg border transition ${amount === amt
                                            ? 'bg-teal-800 text-white border-teal-800'
                                            : 'border-gray-300 text-gray-700 hover:border-teal-600'
                                        }`}
                                >
                                    ₹{amt}
                                </button>
                            ))}
                        </div>

                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(Number(e.target.value))}
                            className="w-full border rounded-lg px-4 py-3 mb-5 focus:ring-2 focus:ring-teal-700 outline-none"
                        />

                        <button
                            onClick={() => setShowModal(true)}
                            className="w-full bg-teal-800 text-white py-3 rounded-lg hover:bg-teal-900 transition"
                        >
                            Donate ₹{amount}
                        </button>

                        <p className="text-sm text-gray-500 mt-4">
                            100% of your donation goes towards community programs.
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-md p-8 text-center">

                        <h3 className="text-xl font-semibold mb-6">
                            Pay via UPI
                        </h3>

                        <div className="flex justify-center mb-6">
                            <Image
                                src={qr}
                                alt="QR Code"
                                className="w-48 h-48 object-contain"
                            />
                        </div>

                        <p className="text-gray-600">
                            Scan the QR code using any UPI app
                        </p>
                        <p className="text-sm text-gray-500 mb-6">
                            (Google Pay, PhonePe, Paytm, etc.)
                        </p>

                        <div className="bg-gray-100 rounded-lg py-4">
                            <p className="text-sm text-gray-500">UPI ID</p>
                            <p className="text-teal-800 font-semibold">
                                yespay.bizsbiz174305@yesbankltd
                            </p>
                        </div>

                    </div>

                </div>
            </div>

            {showModal && (
                <div
                    onClick={() => setShowModal(false)}
                    className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4"
                >

                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl animate-fadeIn relative"
                    >

                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-3 right-3 text-gray-500 hover:text-black text-lg"
                        >
                            ✕
                        </button>

                        <h3 className="text-xl font-semibold text-center mb-4">
                            Complete Your Donation
                        </h3>

                        <p className="text-center text-gray-600 mb-4">
                            Scan to donate <span className="font-semibold">₹{amount}</span>
                        </p>

                        <div className="flex justify-center mb-4">
                            <Image
                                src={qr}
                                alt="QR Code"
                                className="w-48 h-48"
                            />
                        </div>

                        <p className="text-center text-sm text-gray-500 mb-4">
                            Use any UPI app
                        </p>

                        <div className="bg-gray-100 rounded-lg py-3 text-center">
                            <p className="text-xs text-gray-500">UPI ID</p>
                            <p className="text-teal-800 font-semibold">
                                yespay.bizsbiz174305@yesbankltd
                            </p>
                        </div>

                        <button
                            onClick={() =>
                                navigator.clipboard.writeText(
                                    'yespay.bizsbiz174305@yesbankltd'
                                )
                            }
                            className="mt-3 text-sm text-teal-700 w-full"
                        >
                            Copy UPI ID
                        </button>

                    </div>
                </div>
            )}
        </section>
    )
}