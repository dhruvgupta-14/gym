import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './shared/auth/login'
import Home from './shared/home'
import Signup from './shared/auth/Signup'
import User from './page/User'


const App = () => {
  return (
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/user" element={<User />} />
  </Routes>
</BrowserRouter>
  )
}

export default App