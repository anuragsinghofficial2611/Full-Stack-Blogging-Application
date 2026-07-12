import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Login from './pages/auth/login.jsx'
import Register from './pages/auth/register.jsx';
import Home from './pages/home.jsx'
import Profile from './pages/user/profile.jsx';
import Public from './pages/public/public.jsx'

const App = () => {
  return (
    <Routes>
      <Route path = "/login" element = {<Login />} />
      <Route path = "/register" element = {<Register />} />
      <Route path = "/" element = {<Home />} />
      <Route path = "/profile" element = {<Profile />} />
      <Route path = "/login" element = {<Login />} />
      <Route path = "/public" element = {<Public />} />

    </Routes>
  )
}

export default App;