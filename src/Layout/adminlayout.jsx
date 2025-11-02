import NavBar from "../Component/navBar";
import SideBar from "../Component/sideBar";
import React from "react";

export default function AdminLayout({ children }) {
  return (
    <div >
      <NavBar/>
      <div className="flex min-h-screen bg-gray-100 pt-10 ">
        <SideBar />
        <main className="flex-1 w-[90%] p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
