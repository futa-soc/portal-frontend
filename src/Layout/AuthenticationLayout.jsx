import { useState } from 'react';
import LoginForm from '../Pages/LoginForm';
import SignUp from '../Pages/SignUp';
import image from "../assets/authentication.png"

function AuthenticationLayout() {
    const [activeTab, setActiveTab] = useState("login");
  return (
    // <div className="flex items-center justify-center min-h-screen bg-amber-300 " style={{backgroundImage:`url(${image})`, backgroundRepeat:"no-repeat", backgroundPosition:"center", backgroundSize:"contain"}}>
    <div className="flex items-center justify-center h-screen bg-cover bg-no-repeat bg-center" style={{backgroundImage:`url(${image})`}}>
      <div className='bg-white p-12 rounded-2xl w-[500px] '>
        <div className='flex items-center justify-center pb-5 font-medium text-2xl'>
            <h2>Login to Your Account or Sign Up</h2>
        </div>
      <div className="flex mb-6 bg-[#F0F0F0] p-2 rounded-xl">
        <button className={` flex-1 rounded-lg  py-1 text-xl font-['Inter'] ${activeTab === "login" ? "bg-white " : "bg-[#F0F0F0] text-[#A493B1]"}`} onClick={()=>{setActiveTab("login")}}>Login</button>
        <button className={` flex-1 rounded-lg text-xl py-1 font-['Inter'] ${activeTab === "signup" ? "bg-white " : "bg-[#F0F0F0] text-[#A493B1]"}`} onClick={()=>{setActiveTab("signup")}}>Sign Up</button>
      </div>
      {activeTab === "login" ? <LoginForm/> : <SignUp/>}
      </div>
    </div>
  )
}

export default AuthenticationLayout
