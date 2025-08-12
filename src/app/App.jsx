import {useState} from "react";
import Login from "../pages/login/login";
import Register from "../pages/register/reigster";
import Landing from "../pages/home/landing.jsx";
import FlexExample from "../components/flex";
import {createBrowserRouter, RouterProvider} from "react-router";
import { Toaster } from "react-hot-toast";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Login />,
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/register",
      element: <Register />,
    },
    {
      path: "/landing",
      element: <Landing />,
    },
    {
      path: "*",
      element: <span>404 Not Found</span>,
    },
  ]);

  return (
    <>
    <Toaster/>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
