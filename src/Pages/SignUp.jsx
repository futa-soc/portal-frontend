import React,{useState} from 'react'

function SignUp() {
  const [userData, setUserData] = useState({
    firstname:"",
    lastname:"",
    email:"",
    password:"",
    confirmPassword:"",
    level:"",
    gender:"",
    matricNo:"",
    department:""
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const handleChange = (e)=>{
   setUserData({...userData,[e.target.name]: e.target.value})
   setErrorMessage("");
   setSuccessMessage("")
  }
  const departments = [
    {
    id:1,
    department:"Computer Science"
    },
    {
    id:2,
    department:"Cyber Security"
    },
    {
    id:3,
    department:"Data Science"
    },
    {
    id:4,
    department:"Information Systems"
    },
    {
    id:5,
    department:"Information Technology"
    },
    {
    id:6,
    department:"Software Engineering"
    }
  ]
const handleSubmit = async (e) => {
  e.preventDefault();

  setErrorMessage("");
  setSuccessMessage("")
  const strongPassword =  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
  if(!strongPassword.test(userData.password)){
    setErrorMessage("Password must be at least 8 characters, and include Uppercase, Lowercase, Number, and Special Character ");
    return;
  }
  if(userData.password !== userData.confirmPassword){
    setErrorMessage("Password do not match");
    return
  }

const payload = {
  first_name: userData.firstname,
  last_name: userData.lastname,
  email:userData.email,
  password:userData.password,
  level:userData.level,
  gender:userData.gender,
  matric_number:userData.matricNo,
  role:"student",
  department_id:userData.department
}

try {
  const response = await fetch("/users/",{
    method:"POST",
    headers:{
     "Content-Type":"application/json"
    },
    body:JSON.stringify(payload)
  })
const data = await response.json();
if(!response.ok){
  setErrorMessage(data.message || "Registration Failed")
  return;
}
 console.log("Success:", data);
setSuccessMessage("Account created successfully")

}
 catch (error) {
  setErrorMessage("Network Error. Please try again later.")
}


}
  return (
    <div>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        {errorMessage && <p className="text-red-500 text-xl self-center">{errorMessage}</p>}
      {successMessage && <p className="text-green-500 text-xl  self-center">{successMessage}</p>}
        <div className="flex gap-8">
        <div className="flex flex-col gap-1">
            <label htmlFor="firstname" className="font-['Inter'] font-medium">First Name</label>
            <input type="text" id="firstname" name="firstname"  onChange={handleChange} className="w-full px-2 py-1 border-[#A493B1] border focus:outline-none focus:ring-2 focus:ring-blue-400" />
        </div>
        <div className="flex flex-col gap-1">
            <label htmlFor="lastname" className="font-['Inter'] font-medium">Last Name</label>
            <input type="text" id="lastname" name="lastname" onChange={handleChange} className="w-full px-2 py-1 border-[#A493B1] border focus:outline-none focus:ring-2 focus:ring-blue-400" /> 
        </div>
        </div>
        <div className="flex flex-col gap-1">
            <label htmlFor="email" className="font-['Inter'] font-medium">Email Address</label>
            <input type="email" id="email" name="email" onChange={handleChange} className="w-full px-2 py-1 border-[#A493B1] border focus:outline-none focus:ring-2 focus:ring-blue-400" />
        </div>
        <div className="flex flex-col gap-1">
            <label htmlFor="password" className="font-['Inter'] font-medium">Password</label>
            <input type="password" id="password" name="password" onChange={handleChange} className="w-full px-2 py-1 border-[#A493B1] border focus:outline-none focus:ring-2 focus:ring-blue-400"/>
        </div>

        <div className="flex flex-col gap-1">
            <label htmlFor="confirmPassword" className="font-['Inter'] font-medium">Confirm Password</label>
            <input type="password" id="confirmPassword" onChange={handleChange} name="confirmPassword" className="w-full px-2 py-1 border-[#A493B1] border focus:outline-none focus:ring-2 focus:ring-blue-400" />
        </div>
        <div className="flex flex-col gap-1">
            <label htmlFor="matricNo" className="font-['Inter'] font-medium">Matric No</label>
            <input type="text" id="matricNo" name="matricNo" onChange={handleChange} className="w-full px-2 py-1 border-[#A493B1] border focus:outline-none focus:ring-2 focus:ring-blue-400"/>
        </div>

        <div className="flex flex-col gap-1">
            <label htmlFor="department" className="font-['Inter'] font-medium">Department</label>

            <select name="department" id="department" required onChange={handleChange} className="w-full px-2 py-1 border-[#A493B1] border focus:outline-none focus:ring-2 focus:ring-blue-400">
              <option value="" disabled selected>Select Department</option>
              {departments.map((department)=>(
                <option key={department.id} value={department.id}>
                  {department.department}
                </option>
              ))}
            </select>
        </div>
        
       <div className="flex flex-col gap-1">
            <label htmlFor="level" className="font-['Inter'] font-medium">Level</label>
           <select name="level" id="level" required onChange={handleChange} className="w-full px-2 py-1 border-[#A493B1] border focus:outline-none focus:ring-2 focus:ring-blue-400">
              <option value="" disabled selected>Select Level</option>
              <option value="100">100</option>
              <option value="200">200</option>
              <option value="300">300</option>
              <option value="400">400</option>
              <option value="500">500</option>
            </select>
        </div>
        <div className="flex flex-col gap-1">
            <label htmlFor="gender" className="font-['Inter'] font-medium">Level</label>
           <select name="gender" id="gender" required onChange={handleChange} className="w-full px-2 py-1 border-[#A493B1] border focus:outline-none focus:ring-2 focus:ring-blue-400">
              <option value="" disabled selected>Select Gender</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
            </select>
        </div>
        

        <div className="flex justify-end text-[#B89DD8]">
            <p><a href="#">Forgot Password? Get it here</a></p>
        </div>
        <button type="submit" className="w-full px-2 py-2 text-[#FCB902] cursor-pointer bg-[#6A0DAD] rounded-lg border-[#A493B1] font-['Inter'] font-medium border focus:outline-none focus:ring-2 focus:ring-blue-400">Sign Up</button>
      </form>
    </div>
  )
}

export default SignUp
