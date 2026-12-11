import React from 'react'
import { NavLink } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faUser, faHeart } from '@fortawesome/free-solid-svg-icons'

export default function Navbar() {
    return (
        <>

            <nav className="bg-[#161616] fixed w-full z-20 top-0 start-s-0 border-b">
                <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4 ">
                    <NavLink to="" className="flex items-center space-x-3 rtl:space-x-reverse gap-3">
                        <img src="https://flowbite.com/docs/images/logo.svg" className="h-12" alt="Flowbite Logo" />
                        <div>
                            <h3 className=" text-white ">عدسة</h3>
                            <h3 className=" text-[#BD6809] ">عالم التصوير الفوتوغرافي</h3>
                        </div>
                    </NavLink>
                    <div className="inline-flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
                        <button type="button" className=" border hover:border-white/20 rounded-2xl py-2 px-4 font-bold mx-2 hover:bg-[#161616] group"> <span ><i className="fa-solid fa-magnifying-glass text-white/20 transition-colors duration-300 group-hover:text-[#FF6900]"></i></span> </button>


                        <div>
                            <NavLink to="blog">
                                <button type="button" className="text-white  bg-[#EE5F0F] rounded-4xl px-5 py-3 font-bold"> ابدأ القراءة </button>
                            </NavLink>
                        </div>



                        <button data-collapse-toggle="navbar-cta" type="button" className="inline-flex items-center p-2 w-9 h-9 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" aria-controls="navbar-cta" aria-expanded="false">
                            <span className="sr-only">Open main menu</span>
                            <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth={2} d="M5 7h14M5 12h14M5 17h14" /></svg>
                        </button>
                    </div>
                    <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1" id="navbar-cta">
                        <ul className=" flex gap-6 border border-white/10 rounded-3xl px-4 py-1">
                            <li>
                                <NavLink to="" className="block py-2 px-3 text-white/50 hover:text-white rounded"> الرئيسية </NavLink>
                            </li>
                            <li>
                                <NavLink to="blog" className="block py-2 px-3 text-white/50 hover:text-white rounded"> مدونة </NavLink>
                            </li>
                            <li>
                                <NavLink to="about" className="block py-2 px-3 text-white/50 hover:text-white rounded "> من نحن </NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

        </>
    )
}
