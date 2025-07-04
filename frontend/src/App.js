import "./App.css";
import Home from "./pages/MainPage";
import Inventory from "./pages/InventoryPage";
import AboutUsPage from "./pages/AboutUSPage";
import ContactUsPage from "./pages/Contactuspage";
import RegistrationPage from "./pages/RegistrationPage";
import Autobody from "./pages/AutobodyPage";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./pages/Root";
import ErrorPage from "./pages/ErrorPage";
import MechanicRepairProcess from "./components/mechanic/mechanic";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "signup",
        element: <RegistrationPage />,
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
    ],
  },
]);

function App() {
  return (
    <RouterProvider router={router} />
    // <Router>
    //   <Navbar />
    //   <Routes>
    //     <Route path="/" exact element={<Home />} />
    //     <Route path="/signup" element={<RegistrationPage />} />
    //     <Route path="/aboutus" element={<AboutUs />} />
    //   </Routes>
    // </Router>
  );
}

export default App;
