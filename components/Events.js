'use client'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Link from 'next/link'

export default function Events() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/getevents`).then((res)=>{
            setEvents(res.data.data);
        })
      } catch (err) {
        setError('Failed to load events')
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  return (
    <section id='programs' className="w-full">

      <div className="bg-teal-900 text-white text-center py-16 px-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Upcoming Events
        </h1>
        <p className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto text-gray-200">
          Join us in creating impact. Participate in our events and help empower communities through sports.
        </p>
      </div>

      <div className="bg-gray-100 text-center py-12 px-4">
        <p className="max-w-3xl mx-auto text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
          Our events bring together youth, communities, and mentors to create meaningful experiences through sports, education, and leadership.
        </p>
      </div>

      <div className="bg-gray-100 px-4 sm:px-6 lg:px-12 pb-20">
        {loading ? (
          <p className="text-center text-gray-500">Loading events...</p>
        ) : (
          <div className="max-w-6xl mx-auto grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">

            {events.map((event, index) => (
              <div
                key={index}
                className="group relative rounded-3xl p-[1px] bg-gradient-to-br from-teal-500/30 via-transparent to-teal-700/40 hover:from-teal-500/60 hover:to-teal-700/70 transition-all duration-500"
              >
                <div className="h-full bg-white/80 backdrop-blur-xl rounded-3xl p-6 sm:p-7 shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col justify-between">

                  <div>

                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4 group-hover:text-teal-800 transition">
                      {event.title || 'Event Title'}
                    </h3>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="text-xs px-3 py-1 rounded-full bg-teal-50 text-teal-700 font-medium">
                        📅 {event.date || 'Date'}
                      </span>
                      <span className="text-xs px-3 py-1 rounded-full bg-orange-50 text-orange-600 font-medium">
                        📍 {event.location || 'Location'}
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                      {event.description || 'No description available.'}
                    </p>

                  </div>

                  <div className="mt-6">
                    <Link
                      href={`/events/${event._id || index}`}
                      className="inline-flex items-center gap-2 text-teal-800 font-medium text-sm hover:text-teal-900 transition-all"
                    >
                      Read More
                      <span className="transition-all duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>

                </div>
              </div>
            ))}

          </div>
        )}
      </div>

    </section>

  )
}