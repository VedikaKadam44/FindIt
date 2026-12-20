import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';


import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import FoundItems from './pages/FoundItems';
import LostItems from './pages/LostItems';
import ReportItem from './pages/ReportItems';
import Signup from './pages/Signup';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import MyReports from './pages/MyReports';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/LostItems" element={<LostItems />} />
      <Route path="/FoundItems" element={<FoundItems />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/ReportItem" element={<ReportItem />} />
        <Route path="/my-reports" element={<MyReports />} />
      </Route>
      
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>

  </BrowserRouter>
);
