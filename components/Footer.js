'use client'
import Link from 'next/link';
import React from 'react'

export default function FooterGrid() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#215152] text-white px-6 py-12">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-sm md:text-base">

                    <div className="space-y-3">
                        <h3 className=" text-2xl font-bold text-white/90">Khel Foundation</h3>
                        <h3 className="font-semibold text-lg text-white/90">Umred , Nagpur</h3>
                        <p className="text-gray-300 leading-relaxed">
                            Khel Foundation uses sports as a catalyst for social change, fostering discipline,
                            confidence, and inclusivity in young leaders.
                        </p>
                    </div>

                    <div className="space-y-3 md:pl-10">
                        <h3 className="font-semibold text-lg text-white/90">Quick Links</h3>
                        <ul className="space-y-2.5">
                            {['home', 'about', 'gallery', 'contact', 'support'].map((link) => (
                                <li key={link}>
                                    <Link href={`/${link != "home" ? link : "/"}`} className="text-gray-300 hover:text-white transition-colors duration-200">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-3">
                        <h3 className="font-semibold text-lg text-white/90">Connect</h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="mailto:khelfoundationofficial@gmail.com" className="group flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                                    <span className="p-2 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">📧</span>
                                    <span>khelfoundationofficial@gmail.com</span>
                                </a>
                            </li>
                            <li>
                                <a href="tel:+918788987229" className="group flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                                    <span className="p-2 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">📱</span>
                                    <span>+91 87889 87229</span>
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-white/10 mt-12 pt-6 text-center text-xs text-gray-400">
                    <p>© {currentYear} Khel Foundation. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}