import React from 'react'

function SignUp() {
  return (
    <div>
      <form className="flex flex-col gap-6">
        <div className="flex gap-8">
        <div className="flex flex-col gap-1">
            <label htmlFor="firstname" className="font-['Inter'] font-medium">First Name</label>
            <input type="text" id="firstname" name="firstname" className="w-full px-2 py-1 border-[#A493B1] border focus:outline-none focus:ring-2 focus:ring-blue-400" />
        </div>
        <div className="flex flex-col gap-1">
            <label htmlFor="lastname" className="font-['Inter'] font-medium">Last Name</label>
            <input type="text" id="lastname" name="lastname" className="w-full px-2 py-1 border-[#A493B1] border focus:outline-none focus:ring-2 focus:ring-blue-400" /> 
        </div>
        </div>
        <div className="flex flex-col gap-1">
            <label htmlFor="email" className="font-['Inter'] font-medium">Email Address</label>
            <input type="email" id="email" name="email" className="w-full px-2 py-1 border-[#A493B1] border focus:outline-none focus:ring-2 focus:ring-blue-400" />
        </div>
        <div className="flex flex-col gap-1">
            <label htmlFor="password" className="font-['Inter'] font-medium">Password</label>
            <input type="password" id="password" name="password"  className="w-full px-2 py-1 border-[#A493B1] border focus:outline-none focus:ring-2 focus:ring-blue-400"/>
        </div>
        <div className="flex flex-col gap-1">
            <label htmlFor="confirmPassword" className="font-['Inter'] font-medium">Confirm Password</label>
            <input type="password" id="confirmPassword" name="confirmPassword" className="w-full px-2 py-1 border-[#A493B1] border focus:outline-none focus:ring-2 focus:ring-blue-400" />
        </div>
        <div className="flex justify-end text-[#B89DD8]">
            <p><a href="#">Forgot Password? Get it here</a></p>
        </div>
        <button type="submit" className="w-full px-2 py-2 text-[#FCB902] bg-[#6A0DAD] rounded-lg border-[#A493B1] font-['Inter'] font-medium border focus:outline-none focus:ring-2 focus:ring-blue-400">Sign Up</button>
      </form>
    </div>
  )
}

export default SignUp
