import React, { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { MdNotificationsNone } from "react-icons/md";
function NavBar() {
  const [name, setName] = useState("Zaynab");
  const [notificationCount, setNotificationCount] = useState(5);
  return (
    <>
      <div className="flex bg-white justify-between items-center  h-[71px] px-[70px]">
        <div className="flex items-center gap-40">
          <h1 className="font-['Merriweather_Sans'] font-bold text-2xl text-[#6A0DAD]">
            School of Computing
          </h1>
          <div className="flex items-center gap-4">
            <img
              src="https://i.pravatar.cc/40"
              alt="profile"
              className="w-[50px] h-[50px] rounded-full"
            />
            <h1 className="font-['Merriweather_Sans'] font-bold text-2xl">
              Welcome, {name}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-3xl">
            <CiSearch />
          </div>
          <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-3xl relative ">
            <MdNotificationsNone />
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center">
              {notificationCount}
            </span>
          </div>
          <div className="h-10 w-10 flex items-center justify-center bg-gray-100 rounded-full">
            <img
              src="https://i.pravatar.cc/40"
              alt="profile"
              className="w-8 h-8 rounded-full"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default NavBar;
