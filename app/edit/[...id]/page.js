'use client'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'react-toastify'

export default function UpdateEvent() {
    const param = useParams()
    const router = useRouter()

    const [formData, setFormData] = useState({
        title: '',
        date: '',
        place: '',
        description: '',
    })

    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                axios.post(
                    `${process.env.NEXT_PUBLIC_BACKEND_URL}/event`,
                    param?.id
                ).then((res) => {

                    setFormData(res.data.data)
                })
            } catch (err) {
                console.log(err)
            } finally {
                setLoading(false)
            }
        }

        if (param.id) fetchEvent()
    }, [param.id])

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            setSaving(true);

            axios.put(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/event/${param.id}`,
                formData
            ).then((res) => {
                toast.success(res.data.message || 'Updated successfully ');
            })

        } catch (err) {
            toast.error('Update failed ')
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-gray-500">
                Loading event...
            </div>
        )
    }

    return (
        <section className="min-h-screen bg-gray-50 px-4 py-10">

            <div className="max-w-3xl mx-auto">

                <button
                    onClick={() => router.back()}
                    className="mb-6 text-[#215152] border border-[#215152]/30 px-4 py-2 rounded-full hover:bg-[#215152]/10 transition"
                >
                    ← Go Back
                </button>

                <div className="bg-white rounded-3xl shadow-lg p-8">

                    <h2 className="text-2xl font-bold text-[#215152] mb-6">
                        Update Event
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
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#215152]"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-gray-600 mb-1">
                                Date
                            </label>
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#215152]"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-gray-600 mb-1">
                                Location
                            </label>
                            <input
                                type="text"
                                name="place"
                                value={formData.place}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#215152]"
                                required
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
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#215152]"
                            />
                        </div>

                        <div className="flex gap-4 pt-4">

                            <button
                                type="submit"
                                disabled={saving}
                                className="bg-[#215152] text-white px-6 py-2 rounded-full hover:bg-[#1a3f3f] transition"
                            >
                                {saving ? 'Updating...' : 'Update Event'}
                            </button>

                            <button
                                type="button"
                                onClick={() => router.back()}
                                className="border border-gray-300 px-6 py-2 rounded-full hover:bg-gray-100 transition"
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>

            </div>
        </section>
    )
}