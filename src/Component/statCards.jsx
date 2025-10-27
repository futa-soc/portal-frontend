import React from "react";

export function WelcomeStatCard() {
  return (
    <div className="p-6 bg-[#8317ef] text-white rounded-2xl shadow-lg">
      <h1 className="text-2xl md:text-3xl font-bold mb-2">Hi, John</h1>
      <p className="text-sm md:text-base">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>
    </div>
  );
}

export function ActiveElectionStatCard() {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg">
      <h1 className="text-xl md:text-2xl font-semibold mb-2">
        Active Election
      </h1>
      <p className="text-gray-600 mb-8 text-sm md:text-base">
        Participate in ongoing elections and make your voice heard
      </p>
      <div className="space-y-12">
        <div className="flex flex-col sm:flex-col justify-between border-2 border-gray-200 rounded-2xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 rounded-lg">
            <h4 className="font-medium">Acoms Executives</h4>
            <button className="mt-2 sm:mt-0 px-3 py-1 bg-[#8317ef] text-white rounded-full text-sm">
              Active
            </button>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 rounded-2xl">
            <p>Vote for next set of Acoms excos</p>
            <button className="mt-2 sm:mt-0 px-3 py-1 bg-[#8317ef] text-white rounded-2xl text-sm">
              Vote Now
            </button>
          </div>
        </div>
        <div className="border-2 border-gray-200 p-3 rounded-2xl">
          <div className="flex justify-between items-center mb-5">
            <h4 className="font-medium">Nacoss Executives </h4>
            <button className="bg-red-500 text-white rounded-2xl text-sm px-3 py-1">
              Ending soon
            </button>
          </div>
          <p className="text-gray-700">Vote for next set of Nacoss excos</p>
        </div>
      </div>
      <button className="mt-4 px-4 py-2 font-semibold border-2 border-gray-200 text-gray-400 rounded-lg w-full sm:w-full">
        View All Elections
      </button>
    </div>
  );
}

export function PaymentStatusStatCard() {
  const progress = 70;
  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg">
      <h1 className="text-xl md:text-2xl font-semibold mb-2">Payment Status</h1>
      <p className="text-gray-600 mb-4 text-sm md:text-base">
        Track your faculty dues and payment history
      </p>
      <div className="border-2 border-gray-200 p-1 mb-3 rounded-2xl">
        <h4 className="font-semibold">Payment Progress</h4>
        <div
          style={{
            background: "#eee",
            borderRadius: "10px",
            overflow: "hidden",
            height: "20px",
            margin: "10px 0",
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              background: "#28a745",
              height: "100%",
              transition: "width 0.5s", 
            }}
          />
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex flex-col sm:flex-row justify-between border-2 border-gray-200 items-start sm:items-center p-3 rounded-2xl">
          <p className="font-semibold">Faculty Dues</p>
          <button className="mt-2 sm:mt-0 px-3 py-1 bg-[#8317ef] text-white rounded-full text-sm">
            Paid
          </button>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-2 border-gray-200 p-3 rounded-2xl">
          <p className="font-semibold">Registration Fee</p>
          <button className="mt-2 sm:mt-0 px-3 py-1 bg-[#8317ef] text-white rounded-full text-sm">
            Paid
          </button>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-2 border-gray-200 p-3 rounded-2xl">
          <p className="font-semibold">Departmental Dues</p>
          <button className="mt-2 sm:mt-0 px-3 py-1 bg-[#8317ef] text-white rounded-full text-sm">
            Paid
          </button>
        </div>
      </div>
      <div className="flex justify-between mt-4 font-semibold px-4 py-2 border-2 border-gray-200 text-gray-400 rounded-lg w-full sm:w-auto">
        Manage Payments
        <button className="font-semibold border-[#ededed] border-2 rounded-2xl">
          pending
        </button>
      </div>
    </div>
  );
}

export function ActivitiesStatCard() {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg">
      <h1 className="text-xl md:text-2xl font-semibold mb-4">Activities</h1>
      <div className="space-y-2 text-sm md:text-base text-gray-700">
        <div className="border-2 p-3 rounded-lg border-l-amber-500 border-l-4 rounded-l-none border-[#ededed]">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor
          </p>
        </div>
        <div className="border-2 p-3 rounded-lg border-l-amber-500 border-l-4 rounded-l-none border-[#ededed]">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit</p>
        </div>
      </div>
    </div>
  );
}

export default function StatCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <WelcomeStatCard />
      <ActiveElectionStatCard />
      <PaymentStatusStatCard />
      <ActivitiesStatCard />
    </div>
  );
}
