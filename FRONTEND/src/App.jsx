import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/navbar";
import LandscaperProgressPage from "./pages/LandscaperProgressPage";
import HomePage from "./pages/HomePage";
import CustomerProgressPage from "./pages/CustomerProgressPage";
import UpdateProgressPage from "./pages/UpdateProgressPage";
import CreateProgressPage from "./pages/CreateProgressPage";
import AddProgressPage from "./pages/AddProgressPage";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import UserProfile from "./pages/auth/UserProfile";
import ForgotPassword from "./pages/auth/ForgotPassword";
import CustomerManagement from "./pages/admin/CustomerManagement";
import MaintenancePage from './pages/MaintenancePage';
import OrdersPage from './pages/OrdersPage';
import { Toaster } from "react-hot-toast";
import axios from "axios";


export const App = () => {
  const location = useLocation();

  const authRoutes = ['/login', '/register', '/forgot-password'];
  const hideNavbar = authRoutes.includes(location.pathname);


  return (
    <AuthProvider>
      <div data-theme="cupcake">
        <Toaster position="top-center" reverseOrder={false} />
       {!hideNavbar && <Navbar />}
        <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/landscaperprogress/:id" element={<LandscaperProgressPage />} />
        <Route path="/customerprogress" element={<CustomerProgressPage />} />
        <Route path="/updateprogress/:id" element={<UpdateProgressPage />} />
        <Route path="/createprogress" element={<CreateProgressPage />} />
        <Route path="/addprogress" element={<AddProgressPage />} />
        <Route path="/maintenance" element={<MaintenancePage />} />
        <Route path="/orders" element={<OrdersPage />} />
        
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/profile" element={<UserProfile />} />

         {/* Admin Protected Routes */}
         <Route path="/admin/customers" element={<CustomerManagement />} />


      </Routes>
      </div>
    </AuthProvider>
  );
};

export default App;