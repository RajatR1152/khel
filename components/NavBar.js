'use client'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import logo from '@/app/assets/imgs/logo2.png'
import Link from 'next/link'
import { IoMenuSharp } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";

export default function NavBar() {

    const [show, setShow] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    function logOut() {
        localStorage.removeItem("IA");
        window.location.reload();
    }

    useEffect(() => {
        let ia = localStorage.getItem("IA");
        setIsAdmin(ia);
    }, [])

    return (
        <nav className="w-full flex md:flex-row flex-col px-8 py-2 bg-[#215150] text-white fixed top-0 z-50">

            <div className="text-xl font-bold flex items-center wfo gap-2">
                <IoMenuSharp size={25} className='cursor-pointer md:hidden' onClick={() => { setShow(true) }} />
                <Image alt='' src={logo} className=' h-10 md:h-12 w-auto' />
            </div>

            <div className="hidden container w-fit ms-auto me-5 items-center md:flex gap-6 ">
                <Link href={'/'} className="hover:text-orange-400 cursor-pointer capitalize">home</Link>
                <Link href={'/about'} className="hover:text-orange-400 cursor-pointer capitalize">about</Link>
                <Link href={'/#programs'} className="hover:text-orange-400 cursor-pointer capitalize">program</Link>
                <Link href={'/#mission'} className="hover:text-orange-400 cursor-pointer capitalize">mission</Link>
                <Link href={'/gallery'} className="hover:text-orange-400 cursor-pointer capitalize">gallery</Link>
                <Link href={'/contact'} className="hover:text-orange-400 cursor-pointer capitalize">contact</Link>
                <Link href={'/login'} className="hover:text-orange-400 cursor-pointer capitalize">admin</Link>
                {isAdmin && <Link href={'/create'} className=" hover:text-orange-400 px-4 py-2 rounded-lg text-sm font-semibold">
                    Add Event
                </Link>}
                <Link href={'/support'} className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg text-sm font-semibold">
                    Donate
                </Link>

                {isAdmin && <button onClick={() => { logOut() }} className="bg-orange-500 w-fit hover:bg-orange-600 px-4 py-2 rounded-lg text-sm font-semibold">
                    log out
                </button>}
            </div>
            {
                show &&
                <div className="flex flex-col container w-full md:hidden gap-3 ">
                    <RxCross2 onClick={() => { setShow(false) }} size={20} className="cursor-pointer ms-auto" />
                    <Link href={'/'} className="hover:text-orange-400 cursor-pointer capitalize">home</Link>
                    <Link href={'/about'} className="hover:text-orange-400 cursor-pointer capitalize">about</Link>
                    <Link href={'/#programs'} className="hover:text-orange-400 cursor-pointer capitalize">program</Link>
                    <Link href={'/#mission'} className="hover:text-orange-400 cursor-pointer capitalize">mission</Link>
                    <Link href={'/gallery'} className="hover:text-orange-400 cursor-pointer capitalize">gallery</Link>
                    <Link href={'/contact'} className="hover:text-orange-400 cursor-pointer capitalize">contact</Link>
                    <Link href={'/login'} className="hover:text-orange-400 cursor-pointer capitalize">admin</Link>
                    {isAdmin && <Link href={'/create'} className=" hover:text-orange-400 py-2 rounded-lg text-sm font-semibold">
                        Add Event
                    </Link>}
                    <Link href={'/support'} className="bg-orange-500 w-fit px-8 hover:bg-orange-600 py-2 rounded-lg text-sm font-semibold">
                        Donate
                    </Link>

                    {
                        isAdmin && <button onClick={() => { logOut() }} className="bg-orange-500 w-fit hover:bg-orange-600 px-4 py-2 rounded-lg text-sm font-semibold">
                            log out
                        </button>
                    }
                </div>}
        </nav>
    )
}