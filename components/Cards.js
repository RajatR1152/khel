'use client'
import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Image from 'next/image'
import girl from '@/app/assets/imgs/girl.jpeg'
import community from '@/app/assets/imgs/wrestle.jpeg'
import group from '@/app/assets/imgs/group.jpeg'

export default function Cards() {

    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-in-out',
        })
    }, [])

    const data = [
        {
            title: "Community Leadership",
            image: group,
            reverse: false,
            points: [
                "We develop leaders from within the communities we serve.",
                "Youth are encouraged to take responsibility and inspire others.",
                "Our programs create role models who drive positive change.",
                "We believe leadership starts at the grassroots level.",
            ],
        },
        {
            title: "Education & Life Skills",
            image: community,
            reverse: true,
            points: [
                "We connect sports with education and healthy living practices.",
                "Children learn hygiene, nutrition, and fitness essentials.",
                "Our programs support mental and physical well-being.",
                "We build a strong foundation for lifelong growth.",
            ],
        },
        {
            title: "Gender Equality",
            image: girl,
            reverse: false,
            points: [
                "We support girls and young women through sports opportunities.",
                "Our programs challenge societal norms and barriers.",
                "We build confidence and leadership among participants.",
                "Empowered women lead stronger communities.",
            ],
        },
    ]

    return (
        <section className="min-h-screen bg-teal-900 py-16 px-4 md:px-10 lg:px-20">

            <h1 className="text-3xl md:text-5xl font-bold text-white mb-12">
                Our Focus Areas
            </h1>

            <div className="space-y-10">

                {data.map((item, index) => (
                    <div
                        key={index}
                        data-aos={item.reverse ? "fade-left" : "fade-right"}
                        className="bg-gray-100 rounded-3xl p-6 md:p-10 shadow-md hover:shadow-xl transition duration-300"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

                            <div className={`${item.reverse ? 'lg:order-2' : ''}`}>
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-[220px] sm:h-[300px] md:h-[350px] object-cover rounded-2xl"
                                />
                            </div>

                            <div className={`${item.reverse ? 'lg:order-1' : ''}`}>
                                <h2 className="text-xl md:text-2xl font-semibold text-teal-800 mb-4">
                                    {item.title}
                                </h2>

                                <ul className="space-y-3 text-gray-700 text-sm md:text-base">
                                    {item.points.map((point, i) => (
                                        <li key={i} className="flex gap-2">
                                            <span className="text-teal-600">•</span>
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                        </div>
                    </div>
                ))}

            </div>
        </section>
    )
}