import { Link } from 'react-router-dom'
import React from 'react';
import { RxDashboard } from 'react-icons/rx'
import { FaVoteYea } from "react-icons/fa";         
import { IoLogOutOutline } from "react-icons/io5"; 
import { BsNewspaper } from 'react-icons/bs';
import { MdOutlineCreditCard } from "react-icons/md";

export default function SideBar() {
  const navItem = [
    { name: "Dashboard", to: '/dashboard', icon: <RxDashboard /> },
    { name: "Voting", to: '/voting', icon: <FaVoteYea /> },
    { name: "Payment", to: '/payment', icon: <MdOutlineCreditCard /> },
    { name: "News", to: '/news', icon: <BsNewspaper /> },
    { name: "Logout", to: '/logout', icon: <IoLogOutOutline /> },
  ]

  return (
    <div className="bg-white min-h-screen sm:w-[80px] md:w-[20%] lg:w-[13%] shadow-md lg:px-6 py-4 sm:p-2 flex flex-col gap-6 text-black">
      <nav className="flex flex-col gap-2">
        {navItem.map((item, index) => (
          <Link
            key={index}
            to={item.to}
            className="flex items-center gap-2 py-2 px-2 rounded-lg hover:bg-[#8317ef] focus:bg-[#8317ef] focus:text-white hover:text-white transition duration-200"
          >
            <span className="text-lg">{item.icon}</span>
            <span className="hidden md:inline text-sm lg:text-base">
              {item.name}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
