'use client'
import Image from 'next/image'
import React from 'react'
import impact from '@/app/assets/imgs/dev.jpeg'

export default function Snapshot() {
    return (
        <section className="w-full bg-gray-100 py-16 px-4 md:px-10 lg:px-20">

            {/* Top Heading */}
            <div className="mb-10">
                <p className="text-teal-700 font-medium flex items-center gap-2 text-sm md:text-base">
                    <span className="w-2 h-2 bg-teal-700 rounded-full"></span>
                    Empowering life beyond the Fields
                </p>

                <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-teal-900 mt-2">
                    Where Sports Create Change
                </h2>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

                {/* Image */}
                <div className="w-full h-62.5 sm:h-87.5 md:h-112.5 lg:h-125 overflow-hidden rounded-3xl shadow-lg">
                    <Image
                        src={impact} 
                        alt="Sports impact"
                        className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    />
                </div>

                <div className="text-center lg:text-left">

                    <h3 className="text-xl md:text-4xl font-semibold text-[#215150] mb-6">
                        More Than Sports — A Movement for Change
                    </h3>

                    <p className="text-gray-700 text-sm md:text-lg font-semibold leading-9 mb-4">
                        At Khel Foundation, we believe sports are more than just games—they are a powerful tool for social change. They create opportunities for children to learn, grow, and discover their true potential.
                    </p>

                    <p className="text-gray-700 text-sm md:text-lg font-semibold leading-9 mb-4">
                        Through structured activities, we help build confidence, discipline, and teamwork. Our programs focus on shaping not just athletes, but responsible individuals.
                    </p>

                    <p className="text-gray-700 text-sm md:text-lg font-semibold leading-9 mb-4">
                        We work with children and youth from underserved communities, giving them access to safe and supportive spaces.
                    </p>

                    <p className="text-gray-700 text-sm md:text-lg font-semibold leading-9 mb-6">
                        By integrating sports with education, we encourage learning beyond the classroom. Our initiatives promote leadership, communication, and inclusivity.
                    </p>

                    <div className="w-full h-1 bg-gray-300 my-6"></div>

                </div>
            </div>
        </section>
    )
}