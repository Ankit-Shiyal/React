import { createBrowserRouter } from "react-router-dom";

import { RouterProvider } from "react-router-dom";
import MainLayout from "./routes/MainLayout";
import CarouselComponent from "./components/pages/Home";
import Trips from "./components/pages/Trips";
import TripDetails from "./components/pages/TripDetails";
import Auth from "./components/pages/Login"

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <CarouselComponent />,
        },
        {
          path: "trips",
          element: <Trips />
        },
        {
          path:"login",
          element:<Auth/>
        },
        {
          path: "trips/:id",
          element: <TripDetails />
        }
      ],
    },
  ]);

  return <RouterProvider router={router}></RouterProvider>;
};

export default App;