import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkAuth } from "./store/authSlice";  // Import your checkAuth thunk
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Home from "./pages/MainPage";
import Inventory from "./pages/InventoryPage";
import AboutUsPage from "./pages/AboutUSPage";
import ContactUsPage from "./pages/Contactuspage";
import RegistrationPage from "./pages/RegistrationPage";
import LoginPage from "./pages/LoginPage";
import Autobody from "./pages/AutobodyPage";
import RootLayout from "./pages/Root";
import TiresAndWheelPage from "./pages/TiresAndWheelPage";
import ErrorPage from "./pages/ErrorPage";
import MechanicRepairProcess from "./pages/MechanicPage";

const App = () => {
  const dispatch = useDispatch();

  // Access authentication status and loading state from Redux
  const { isAuthenticated, loading } = useSelector((state) => state.auth);

  // Effect to check authentication on load
  useEffect(() => {
    // Dispatch the checkAuth action to verify if the user is authenticated
    dispatch(checkAuth());
  }, [dispatch]);

  // If loading is true, don't render the main components yet
  if (loading) {
    return <div>Loading...</div>; // Show a loading indicator while authentication is being checked
  }

  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      errorElement: <ErrorPage />,
      children: [
        { index: true, element: <Home /> },
        {
          path: "signup",
          // Only allow access to signup if the user is authenticated
          element: isAuthenticated ? <RegistrationPage /> : <Navigate to="/login" />,
        },
        {
          path: "inventory",
          element: <Inventory />,
        },
        {
          path: "aboutus",
          element: <AboutUsPage />,
        },
        {
          path: "contactus",
          element: <ContactUsPage />,
        },
        {
          path: "autobody",
          element: <Autobody />,
        },
        {
          path: "mechanic",
          element: <MechanicRepairProcess />,
        },
        {
          path: "login",
          element: <LoginPage />,
        },
         {
          path: "tires",
          element: <TiresAndWheelPage />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
