import React from 'react'
import reactLogo from './assets/avatar.svg'
import viteLogo from '/vite.svg'
import './App.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Layout from './pages/Layout'
import NotFound from './pages/NotFound'
import Portfolio from './pages/Portfolio'
import { Children } from "react";
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const routers = createBrowserRouter([

  {
    path: "/", element: <Layout />, children: [
      { index: true, element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/portfolio", element: <Portfolio /> },
      { path: "/contact", element: <Contact /> },
      { path: "*", element: <NotFound /> }
    ]
  }

])
export default function App() {
  return<> 
 <RouterProvider router={routers}></RouterProvider>
  </>
}
