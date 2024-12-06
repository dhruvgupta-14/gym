import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './shared/auth/login'
import Home from './shared/home'
import Signup from './shared/auth/Signup'
import User from './page/User'
import Rule from './page/Rule'
import Notice from './page/Notice'
import ImportantInfo from './page/ImportantInfo'
import Contact from './page/Contact'


const App = () => {
  return (
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/user/editProfile" element={<User />} />
    <Route path="/rules&regulation" element={<Rule/>} />
    <Route path="/notice" element={<Notice/>} />
    <Route path="/importantInfo" element={<ImportantInfo/>} />
    <Route path="/contact" element={<Contact/>} />
  </Routes>
</BrowserRouter>
  )
}

export default App