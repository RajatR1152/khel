'use client'
import React from 'react'
import NavBar from './NavBar'
import Image from 'next/image'
import hero from '@/app/assets/imgs/hero.jpeg'

export default function Hero() {
    return (
        <section className="relative h-screen w-full">

            <NavBar />

            <div className="absolute inset-0 h-full">
                <Image
                    src={hero}
                    alt="Kids playing sports"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40"></div>
            </div>

            <div className="relative z-10 flex flex-col justify-center h-full md:h-full px-8 md:px-20 text-white max-w-4xl">

                <p className="text-sm mb-4 opacity-80">
                    Another year empowering communities through sports
                </p>

                <h1 className="text-2xl md:text-5xl font-bold leading-tight mb-6">
                    Transforming lives by building confidence, leadership, and opportunities for children and youth through the power of sports.
                </h1>

                <div className="flex gap-4">
                    <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold">
                        Get Involved
                    </button>

                    <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black transition">
                        Learn More
                    </button>
                </div>
            </div>

            <div className="absolute bottom-0 w-full bg-[#215152] items-center text-white flex justify-between px-6 py-3 text-sm">
                <div className="container w-fit">
                    <p className='md:text-lg font-semibold'>Khel Foundation</p>
                    <p className='font-semibold'>umred , nagpur</p>
                </div>
                <p className='w-6/12 md:w-fit ms-auto font-semibold'>Empowering communities through sports</p>
            </div>
        </section>
    )
}