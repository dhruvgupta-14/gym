import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Home from "./page/Home";
import Rule from "./page/Rule";
import Notice from "./page/Notice";
import Contact from "./page/Contact";
import User from "./page/User";
import ChangePassword from "./page/ChangePassword";
import ComingSoon from "./page/ComingSoon";
import NotFound from "./page/NotFound";
import Login from "./page/auth/Login";
import Signup from "./page/auth/Signup";
import ScrollManager from "./shared/ScrollManager";

const App = () => (
  <BrowserRouter>
    <ScrollManager />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/rules" element={<Rule />} />
      <Route path="/notice" element={<Notice />} />
      <Route path="/contact" element={<Contact />} />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/user" element={<Navigate to="/user/editProfile" replace />} />
      <Route path="/user/editProfile" element={<User />} />
      <Route path="/user/changePassword" element={<ChangePassword />} />
      <Route path="/user/membership/semester" element={<ComingSoon title="Semester Membership" />} />
      <Route path="/user/membership/annual" element={<ComingSoon title="Annual Membership" />} />
      <Route path="/user/printCard" element={<ComingSoon title="Print iCard" />} />
      <Route path="/user/slotChange" element={<ComingSoon title="Slot Change" />} />

      {/* Legacy route */}
      <Route path="/rules&regulation" element={<Navigate to="/rules" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
