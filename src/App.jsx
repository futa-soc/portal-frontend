import React from "react";
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import DashBoard from './Pages/dashboard'
import AdminLayout from './Layout/adminlayout'

function App() {
  return (
    <div>
      <AdminLayout>
        <Routes>
          <Route index element={<DashBoard />} />
          {/* <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/staffs" element={<Staffs />} />
          <Route path="/addDoctors" element={<AddDoctors />} />
          <Route path="/addStaffs" element={<AddStaffs />} />
          <Route path="/addPatients" element={<AddPatients />} />
          <Route path="/addAppointments" element={<AddAppointments />} />
          <Route path="/dashboard" element={<DashBoard />} />
          <Route path="/patients" element={<PatientsPage />} />
          <Route path="/appointments" element={<Appointments />} /> */}
        </Routes>
      </AdminLayout>
    </div>
  );
}

export default App;
