'use client'
import React from 'react'

export default function Impact() {
  return (
    <section id='mission' className="relative overscroll-x-none w-full bg-gradient-to-br from-gray-50 to-gray-200 py-20 px-4 md:px-10 lg:px-24 overflow-hidden">

      <div className="absolute top-0 left-0 w-72 h-72 bg-teal-300 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-orange-300 opacity-20 blur-3xl rounded-full"></div>

      <div className="max-w-4xl mx-auto bg-white/70 backdrop-blur-xl p-8 md:p-12 rounded-3xl shadow-xl">

        <p className="text-teal-700 font-medium flex items-center gap-2 text-sm md:text-base mb-4">
          <span className="w-2 h-2 bg-teal-700 rounded-full"></span>
          Our Mission
        </p>

        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
          Building Futures Through <span className="text-teal-700">Purpose, Play & Possibility</span>
        </h2>

        <div className="space-y-6 text-gray-700 text-sm md:text-base leading-relaxed">

          <p>
            At Khel Foundation, our mission is rooted in the belief that every child deserves the opportunity to dream,
            grow, and succeed—regardless of their background. Sports serve as our medium, but the impact goes far beyond the field.
            We are committed to shaping confident individuals who carry strength, discipline, and purpose into every aspect of life.
          </p>

          <p>
            Through thoughtfully designed programs, we create environments where young minds are encouraged to explore their potential,
            embrace challenges, and develop resilience. Each session is not just about skill-building, but about fostering self-belief,
            teamwork, and leadership that lasts a lifetime.
          </p>

          <p>
            Our work focuses on reaching underserved communities, where access to structured opportunities is often limited.
            By providing safe, inclusive spaces, we ensure that children and youth can thrive both physically and emotionally,
            gaining the tools they need to navigate life with confidence and clarity.
          </p>

          <p>
            We integrate sports with education, life skills, and social awareness to create well-rounded development.
            From promoting gender equality to encouraging healthy living and critical thinking,
            our initiatives aim to build individuals who not only succeed personally but uplift those around them.
          </p>

          <p>
            Ultimately, our vision is to create a ripple effect—where empowered youth become role models,
            leaders, and changemakers who contribute to stronger, more inclusive communities.
          </p>

        </div>

        <div className="border-t border-gray-300 my-8"></div>

        <div className="flex justify-between items-center flex-wrap gap-4">
          <div className="text-sm text-gray-600 italic">
            "Empowering today’s youth to lead tomorrow’s change"
          </div>
        </div>

      </div>
    </section>
  )
}