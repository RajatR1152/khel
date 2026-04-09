'use client'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteOutline } from 'react-icons/md'
import { toast } from 'react-toastify'


export default function EventDetails({ eventId }) {
    const [event, setEvent] = useState(null)
    const [loading, setLoading] = useState(true)
    const router = useRouter();
    const param = useParams();
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        let ia = localStorage.getItem('IA');
        setIsAdmin(ia);
        const fetchEvent = async () => {
            try {
                const res = await axios.post(
                    `${process.env.NEXT_PUBLIC_BACKEND_URL}/event`,
                    param.id
                )
                setEvent(res.data.data)
            } catch (err) {
                console.log(err)
            } finally {
                setLoading(false)
            }
        }

        if (param.id) fetchEvent()
    }, [param.id])


    function deleteEvent(id) {
        try {
            axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/delete`, { id: id }).then((res) => {
                if (res.data.code == 200) {
                    toast.success('data deleted successfully');
                    router.push('/');
                }
                else {
                    toast.error("something went wrong !");
                }
            })
        }
        catch {
            toast.error("something went wrong !");
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-gray-500">
                Loading event...
            </div>
        )
    }

    if (!event) {
        return (
            <div className="min-h-screen flex items-center justify-center text-red-500">
                Event not found
            </div>
        )
    }

    return (
        <section className="min-h-screen bg-gray-50 px-4 py-10">

            <div className="max-w-5xl mx-auto">

                <div className="flex  items-center mb-6">
                    <button
                        onClick={() => router.back()}
                        className="text-[#215152] hover:text-white hover:bg-[#215152] border border-[#215152]/30 px-4 py-2 rounded-full  transition"
                    >
                        ← Go Back
                    </button>
                    {
                        isAdmin && <Link
                            href={`/edit/${param.id}`}
                            className="text-[#215152] ms-auto me-5 hover:text-white hover:bg-[#215152] border border-[#215152]/30 px-4 py-2 rounded-full  transition"
                        >
                            <FaRegEdit size={22} className='text-blue-600 hover:text-white' />
                        </Link>
                    }
                    {
                        isAdmin && <button
                            onClick={() => { deleteEvent(param.id) }}
                            className="text-[#215152] cursor-pointer hover:text-white hover:bg-[#215152] border border-[#215152]/30 px-4 py-2 rounded-full  transition"
                        >
                            <MdDeleteOutline size={22} className='text-red-500 hover:text-white' />
                        </button>
                    }

                </div>

                <div className="bg-white rounded-3xl shadow-lg p-8 md:p-10 mb-8">

                    <h1 className="text-3xl md:text-4xl font-bold text-[#215152] mb-4">
                        {event.title}
                    </h1>

                    <p className="text-gray-600 max-w-2xl">
                        A meaningful initiative focused on community engagement, growth, and impact through sports.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-6">

                        <span className="bg-[#215152]/10 text-[#215152] px-4 py-2 rounded-full text-sm font-medium">
                            📅 {event.date}
                        </span>

                        <span className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm">
                            📍 {event.place}
                        </span>

                    </div>

                    <h2 className="text-xl my-10 md:text-2xl font-semibold text-gray-800 ">
                        About This Event
                    </h2>

                    <p className="leading-relaxed font-semibold mb-4">
                        {event.description}
                    </p>

                    <p className="text-gray-900  text-sm leading-relaxed font-semibold">
                        This initiative aims to bring together individuals from different backgrounds,
                        encouraging collaboration, discipline, and long-term personal development through
                        structured programs and shared experiences.
                    </p>

                </div>

                <div className="bg-white rounded-3xl shadow-md p-6 md:p-8 flex flex-col sm:flex-row gap-4 justify-between items-center">

                    <p className="text-gray-700 text-sm">
                        Interested in participating or learning more?
                    </p>

                    <div className="flex gap-3">
                        <Link
                            href={'/contact'}
                            className="text-[#215152] hover:text-white hover:bg-[#215152] border border-[#215152]/30 px-4 py-2 rounded-full  transition"
                        >
                            Contact
                        </Link>
                    </div>

                </div>

            </div>
        </section>
    )
}