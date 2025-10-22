import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import User from "./page/User";
import Rule from "./page/Rule";
import Notice from "./page/Notice";
import Contact from "./page/Contact";
import Home from "./page/Home";
import ChangePassword from "./page/ChangePassword";
import Login from "./page/auth/login";
import Signup from "./page/auth/Signup";
import ScrollToSection from "./shared/ScrollToSection";

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToSection />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/user/editProfile" element={<User />} />
        <Route path="/rules&regulation" element={<Rule />} />
        <Route path="/notice" element={<Notice />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/user/changePassword" element={<ChangePassword />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
