import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import LandscaperProgressPage from "./pages/LandscaperProgressPage";
import HomePage from "./pages/HomePage";
import CustomerProgressPage from "./pages/CustomerProgressPage";
import UpdateProgressPage from "./pages/UpdateProgressPage";
import CreateProgressPage from "./pages/CreateProgressPage";
import AddProgressPage from "./pages/AddProgressPage";

import toast from "react-hot-toast";
import axios from "axios";


export const App = () => {
  return (
    <div data-theme="cupcake">
      <toast position="top-center" reverseOrder={false} /> {}
      <Navbar />
      <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/landscaperprogress/:id" element={<LandscaperProgressPage />} />
      <Route path="/customerprogress" element={<CustomerProgressPage />} />
      <Route path="/updateprogress/:id" element={<UpdateProgressPage />} />
      <Route path="/createprogress" element={<CreateProgressPage />} />
      <Route path="/addprogress" element={<AddProgressPage />} />
      
    </Routes>
    </div>
  );
};

export default App;