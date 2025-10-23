import React from "react";
import { CiSearch } from "react-icons/ci";
import { IoMdNotificationsOutline } from "react-icons/io";

export default function NavBar() {
  return (
    <div className="flex justify-center">
      <h1>School of Computing</h1>
      <div className="flex ">
        <div>
          <h1>Welcome, John Doe</h1>
        </div>
        <div className="flex">
            <CiSearch/>
            <IoMdNotificationsOutline/>
        </div>
      </div>
    </div>
  );
}
