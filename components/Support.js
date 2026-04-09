'use client'
import Link from 'next/link'
import React from 'react'

const supportOptions = [
  {
    title: 'Sponsor a Child',
    desc: 'Help provide training, equipment, and mentorship to one child. Your support ensures consistent growth and opportunity.',
  },
  {
    title: 'Support a Program',
    desc: 'Contribute to organizing sports sessions, camps, and community events. Your donation helps us reach more communities and expand our impact. Be a part of large-scale change.',
    highlight: true,
  },
  {
    title: 'Fund Education & Health',
    desc: 'Support initiatives focused on education, hygiene, and nutrition. Help children build healthier and brighter futures.',
  },
]

const impactPoints = [
  'Empower underprivileged youth',
  'Build healthier communities',
  'Promote gender equality',
  'Create future leaders',
]

export default function Support() {
  return (
    <section className="w-full">

      <div className="bg-teal-900 text-white text-center py-16 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Support Our Mission
        </h1>
        <p className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto text-gray-200">
          Help us transform lives and empower communities through the power of sports.
        </p>
      </div>

      <div className="bg-gray-100 text-center py-12 px-4 sm:px-6 lg:px-8">
        <p className="max-w-3xl mx-auto text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
          Your support helps us reach children from underserved communities and provide them opportunities to grow, learn, and succeed. Every contribution creates meaningful impact.
        </p>
      </div>

      <div className="bg-gray-100 px-4 sm:px-6 lg:px-12 pb-16">
        <div className="max-w-6xl mx-auto grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">

          {supportOptions.map((item, index) => (
            <div
              key={index}
              className={`rounded-2xl p-6 sm:p-8 shadow-md transition-all duration-300 hover:shadow-xl bg-white ${
                item.highlight ? 'border-2 border-teal-800' : ''
              }`}
            >
              <h3 className="text-lg sm:text-xl font-semibold text-teal-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </div>

      <div className="bg-gray-100 text-center py-12 px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-teal-900 mb-8">
          Why Your Support Matters
        </h2>

        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 text-gray-700 text-sm sm:text-base">
          {impactPoints.map((point, index) => (
            <div key={index} className="flex items-center justify-center sm:justify-start gap-2">
              <span className="text-teal-700 font-bold">✓</span>
              <span>{point}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-teal-900 text-white text-center py-14 px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-3">
          Be the Change
        </h2>
        <p className="text-gray-200 mb-6 text-sm sm:text-base">
          Your contribution can transform a life.
        </p>

        <Link href={'/support'} className="bg-white text-teal-900 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-gray-100 transition">
          Donate Now
        </Link>
      </div>

    </section>
  )
}