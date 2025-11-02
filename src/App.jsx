import React from "react";
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import DashBoard from './Pages/dashboard'
import AdminLayout from './Layout/adminlayout'

function App() {
  return (
    <div>
      {/* <AdminLayout> */}
        <Routes>
          <Route path="/" element={<DashBoard />} />
        </Routes>
      {/* </AdminLayout> */}
    </div>
  );
}

export default App;
