import React from 'react'
import "./App.css"
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './components/Home';
import Product from './components/Product';
import ContactUs from './components/ContactUs';
import MainLayout from './MainLayout';
import Infinity from './components/Infinity';

export default function App() {
  const router = createBrowserRouter([
    {
      element: <MainLayout />,
      children: [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "/products",
          element: <Product />
        },
        {
          path: "/contact",
          element: <ContactUs />
        },
        {
          path: "/infinity",
          element: <Infinity />
        }
      ]
    }
  ])

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}
