import React from "react";
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import DashBoard from './Pages/dashboard'
import AdminLayout from './Layout/adminlayout';
import PaymentDashboard from "./Pages/PaymentDashboard";
import AuthenticationLayout from "./Layout/AuthenticationLayout";

function App() {
  return (
    <div>
      {/* <AdminLayout> */}
        <Routes>
          <Route path="/" element={<DashBoard />} />
          <Route path="/payment" element={<PaymentDashboard/>} />
          <Route path="/signup" element={<AuthenticationLayout/>} />
        </Routes>
      {/* </AdminLayout> */}
    </div>
  );
}

export default App;
