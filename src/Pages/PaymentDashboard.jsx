import AdminLayout from "../Layout/adminlayout"
function PaymentDashboard() {
const fees = [
  {
    title:"Registration Fee",
    status:"Pending",
    description:"Lorem, ipsum dolor sit amet consectetur adipisicing",
    action:"Pay Now"
  }, 
   {
    title:"Deparmental Fee",
    status:"Overdue",
    description:"Lorem, ipsum dolor sit amet consectetur adipisicing",
    action:"Pay Now"
  } , 
  {
    title:"Faculty Fee",
    status:"Pending",
    description:"Lorem, ipsum dolor sit amet consectetur adipisicing",
    action:"Pay Now"
  }  ,
  {
    title:"Biometrics Fee",
    status:"Pending",
    description:"Lorem, ipsum dolor sit amet consectetur adipisicing",
    action:"Pay Now"
  }
]
  return (
    <>
    <AdminLayout>
     <div>
      <h1 className="font-['Merriweather_Sans'] font-bold text-4xl text-[#6A0DAD] mb-10">Faculty Payments</h1>
      <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Adipisci molestias ipsam placeat recusandae, mollitia possimus quisquam aut illo distinctio maxime!</p>
      </div> 
      <div className="flex justify-between text-white mb-8 mt-20">
      <div className="bg-[#6A0DAD] w-[295px] h-[110px] rounded-lg flex  flex-col justify-center p-4">
        <p>Total Due</p>
        <h1 className="font-['Merriweather_Sans'] font-bold text-2xl pt-2">#2500</h1>
      </div>
       <div className="bg-[#28A745] w-[295px] h-[110px] rounded-lg flex  flex-col justify-center p-4">
        <p>Paid</p>
        <h1 className="font-['Merriweather_Sans'] font-bold text-2xl pt-2">#1000</h1>
      </div>
       <div className="bg-[#DC3545] w-[295px] h-[110px] rounded-lg flex  flex-col justify-center p-4">
        <p>Overdue</p>
        <h1 className="font-['Merriweather_Sans'] font-bold text-2xl pt-2">#1500</h1>
      </div>
      </div>
      <div className="bg-white h-20 p-4 rounded-lg">
        <h1 className="font-['Merriweather_Sans'] font-bold text-lg text-[#1F2937]
">Payment Progress</h1>
        <div className="h-2 bg-gray-100 rounded-sm mt-2"><div className="bg-[#6A0DAD] h-full w-[70%] rounded-l-sm"></div></div>
      </div>
      <div>
      {fees.map((fee,index)=>(
        <div key={index} className="min-h-[150px] bg-white flex  flex-col mt-4 rounded-lg p-8">
        <div className="flex gap-4.5 items-center">
         <h1 className="font-['Merriweather_Sans'] font-bold text-m text-[ #1F2937]">{fee.title}</h1>
         <button className={` text-center  px-2 py-1 rounded-2xl ${fee.status === "Overdue" ? "bg-[#DC3545]" : "bg-gray-100"}`}>{fee.status}</button>
        </div>
         <p className="pt-5">{fee.description}</p>
         <div><button className={`font-semibold rounded mt-4 text-white  flex justify-self-end items-center p-2 ${fee.status === "Overdue" ? "bg-[#DC3545]" : "bg-[#6A0DAD]"}`}>{fee.action}</button></div>
         
          </div>
        
      ))}
      </div>
    </AdminLayout>
    </>
  ) 
}

export default PaymentDashboard
