'use client'
import React from 'react'
import NavBar from '@/components/NavBar'
import FooterGrid from '@/components/Footer'

export default function AboutPage() {
  return (
    <section className="bg-gray-50 min-h-screen">

      <NavBar />

      <div className="bg-slate-100 border-b text-center py-16 px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-[#215152] mb-4">
          About Us
        </h1>
        <p className="max-w-2xl mx-auto text-gray-600">
          Empowering communities through sports, education, and opportunity.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl shadow-lg p-8 md:p-10">

          <h2 className="text-2xl md:text-4xl font-semibold text-teal-800 mb-4">
            Khel Foundation
          </h2>
          <h2 className="text-md md:text-xl font-semibold text-teal-800 mb-4">
            Umred , Nagpur , Maharsahtra
          </h2>

          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Our Story
          </h2>

          <p className="text-gray-600 leading-relaxed mb-4">
            We started with a simple belief — that every child deserves an opportunity
            to grow, learn, and thrive regardless of their background. Through sports,
            we aim to build confidence, discipline, and teamwork in young individuals.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Over time, our initiative has evolved into a community-driven platform,
            reaching underserved areas and creating meaningful change. From organizing
            local events to mentoring youth, every step we take is toward building a
            stronger and more inclusive society.
          </p>

        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 pb-12 grid md:grid-cols-2 gap-6">

        <div className="bg-white rounded-3xl shadow-md p-8 border-t-4 border-[#215152]">
          <h3 className="text-xl font-semibold text-[#215152] mb-3">
            Our Mission
          </h3>
          <p className="text-gray-600">
            To empower individuals through sports and community programs,
            fostering growth, equality, and long-term development.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-md p-8 border-t-4 border-[#215152]">
          <h3 className="text-xl font-semibold text-[#215152] mb-3">
            Our Vision
          </h3>
          <p className="text-gray-600">
            To create a future where every child has access to opportunities
            that shape a healthier, stronger, and more confident life.
          </p>
        </div>

      </div>

      <div className="max-w-6xl mx-auto px-4 pb-16">

        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-8">
          Our Core Values
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

          {[
            {
              title: 'Empowerment',
              desc: 'We believe in enabling individuals to unlock their true potential.',
            },
            {
              title: 'Community',
              desc: 'Stronger communities are built through collaboration and trust.',
            },
            {
              title: 'Integrity',
              desc: 'We operate with honesty, transparency, and accountability.',
            },
            {
              title: 'Growth',
              desc: 'Continuous learning and development are at our core.',
            },
            {
              title: 'Inclusion',
              desc: 'We ensure equal opportunities for everyone, regardless of background.',
            },
            {
              title: 'Impact',
              desc: 'Every action we take is focused on creating meaningful change.',
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition"
            >
              <h3 className="text-lg font-semibold text-[#215152] mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>

      <div className="bg-[#215152] text-white text-center py-14 px-4">

        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Be Part of the Change
        </h2>

        <p className="max-w-2xl mx-auto text-gray-200 mb-6">
          Join us in our mission to create opportunities and inspire the next generation.
        </p>

        <button className="bg-white text-[#215152] px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
          Get Involved
        </button>

      </div>

      <FooterGrid />

    </section>
  )
}