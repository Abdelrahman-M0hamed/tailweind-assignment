import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return <>

    <nav className="bg-[#2c3e50] text-white py-6 fixed top-0 left-0 w-full z-[1000]">
      <div className="w-[90%] max-w-[1140px] mx-auto flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-bold tracking-wide"> START FRAMEWORK</NavLink>

        <ul className="flex gap-6 list-none">
          <li>
            <NavLink to="/" className='font-bold tracking-wide text-base px-3 py-2'>HOME</NavLink>
          </li>
          <li>
            <NavLink to="/about" className='font-bold tracking-wide text-base px-3 py-2' > ABOUT</NavLink>
          </li>
          <li>
            <NavLink to="/portfolio" className='font-bold tracking-wide text-base px-3 py-2'>PORTFOLIO</NavLink>
          </li>
          <li>
            <NavLink to="/contact" className='font-bold tracking-wide text-base px-3 py-2'>CONTACT</NavLink>
          </li>
        </ul>
      </div>
    </nav>


  </>

}
