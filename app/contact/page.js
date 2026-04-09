'use client'
import React from 'react'
import { useForm, ValidationError } from '@formspree/react'
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import NavBar from '@/components/NavBar'
import FooterGrid from '@/components/Footer'

export default function ContactPage() {

  const [state, handleSubmit] = useForm("mwvwrpkn")

  return (
    <section className="bg-gray-50 min-h-screen">

      <NavBar />

      <div className="bg-white border-b text-center py-16 px-4">
        <h1 className="text-3xl md:text-5xl font-bold text-[#215152] mb-4">
          Get in Touch
        </h1>
        <p className="max-w-2xl mx-auto text-gray-600">
          We'd love to hear from you. Reach out for collaborations, support, or any queries.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10">

        <div className="bg-white rounded-3xl shadow-xl p-8 z-10">

          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Send a Message
          </h2>

          {state.succeeded ? (
            <p className="text-green-600 text-center font-medium">
              ✅ Message sent successfully!
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#215152]"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#215152]"
              />
              <ValidationError prefix="Email" field="email" errors={state.errors} />

              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                required
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[#215152]"
              ></textarea>
              <ValidationError prefix="Message" field="message" errors={state.errors} />

              <button
                type="submit"
                disabled={state.submitting}
                className="w-full bg-[#215152] hover:bg-[#163f3f] text-white py-3 rounded-lg font-semibold transition"
              >
                {state.submitting ? 'Sending...' : 'Send Message'}
              </button>

            </form>
          )}
        </div>

        <div className="space-y-6 z-10">

          <div className="bg-white rounded-3xl shadow-md p-6 flex gap-4 items-start">
            <FaMapMarkerAlt className="text-[#215152] mt-1" />
            <div>
              <h3 className="font-semibold text-gray-800">Location</h3>
              <p className="text-gray-600 text-sm">
                Umred, Nagpur, Maharashtra, India
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-md p-6 flex gap-4 items-start">
            <FaPhoneAlt className="text-[#215152] mt-1" />
            <div>
              <h3 className="font-semibold text-gray-800">Phone</h3>
              <p className="text-gray-600 text-sm">
                +91 90117 68945
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-md p-6 flex gap-4 items-start">
            <FaEnvelope className="text-[#215152] mt-1" />
            <div>
              <h3 className="font-semibold text-gray-800">Email</h3>
              <p className="text-gray-600 text-sm">
                khelfoundationofficial@gmail.com
              </p>
            </div>
          </div>

          <div className="bg-[#215152] text-white rounded-3xl p-6 shadow-lg">
            <h3 className="font-semibold mb-2">
              Let’s Work Together
            </h3>
            <p className="text-sm text-gray-200">
              Your ideas and support help us create real impact.
            </p>
          </div>

        </div>

      </div>

      <div className="relative w-full h-[400px] mt-10">

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14913.866382796694!2d79.32605199999999!3d20.853235299999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4ab885b4138c9%3A0x516dc1f36e595f60!2sUmred%2C%20Maharashtra%20441203!5e0!3m2!1sen!2sin!4v1775751330636!5m2!1sen!2sin"
          className="absolute inset-0 w-full h-full border-0"
          allowFullScreen=""
          loading="lazy"
        ></iframe>

        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl text-center shadow-lg">
            <h3 className="text-lg font-semibold text-[#215152] mb-2">
              Visit Us
            </h3>
            <p className="text-gray-600 text-sm">
              Umred, Maharashtra 441203
            </p>
          </div>
        </div>

      </div>

      <FooterGrid />

    </section>
  )
}