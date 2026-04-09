'use client'
import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

export default function AddEvent() {
    const [formData, setFormData] = useState({
        title: '',
        date: '',
        place: '',
        description: '',
    })

    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            setLoading(true)

            const res = await axios.post(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/add`,
                formData
            )

            toast.success(res.data.message || 'Event added successfully ')

            setFormData({
                title: '',
                date: '',
                place: '',
                description: '',
            })

        } catch (err) {
            toast.error('Failed to add event 1')
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">

                <h2 className="text-2xl md:text-3xl font-bold text-teal-900 mb-6 text-center">
                    Add Event
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">
                            Event Title
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            placeholder="Enter event title"
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-600 outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">
                            Event Date
                        </label>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-600 outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">
                            Event Location
                        </label>
                        <input
                            type="text"
                            name="place"
                            value={formData.place}
                            onChange={handleChange}
                            required
                            placeholder="Enter location (e.g. Nagpur, Maharashtra)"
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-600 outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            placeholder="Enter event description"
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-600 outline-none"
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-teal-800 hover:bg-teal-900 text-white py-3 rounded-lg font-semibold transition disabled:opacity-50"
                    >
                        {loading ? 'Adding...' : 'Add Event'}
                    </button>

                </form>

            </div>
        </section>
    )
}