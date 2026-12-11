import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faUser, faHeart } from '@fortawesome/free-solid-svg-icons'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Componants/Layout/Layout'
import Home from './Componants/Home/Home'
import About from './Componants/About/About'
import Blog from './Componants/Blog/Blog'
import Navbar from './Componants/Navbar/Navbar'
import NotFound from './Componants/NotFound/NotFound'
import '@fortawesome/react-fontawesome'
import '@fortawesome/fontawesome-svg-core'



const router = createBrowserRouter([
  {
    path: "/", element: <Layout />, children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "blog", element: <Blog /> },
      { path: "start-read", element: <Blog /> },
      { path: "*", element: <NotFound /> },
    ]
  },
  { path: "*", element: <NotFound /> }

])



function App() {

  return (
    <>
      {/* <Navbar /> */}
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
