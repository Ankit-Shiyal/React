import { createBrowserRouter, RouterProvider } from "react-router-dom";

import MainLayout from "./routes/MainLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import CarouselComponent from "./components/pages/Home";
import Trips from "./components/pages/Trips";
import TripDetails from "./components/pages/TripDetails";
import Auth from "./components/pages/Login";
import BookNow from "./components/pages/BookNow";
import MyBooking from "./components/pages/MyBooking";
import SavedTrips from "./components/pages/SavedTrips";
import NotFound from "./components/pages/NotFound";

import AuthContextProvider from "./context/AuthContext";
import { WishlistProvider } from "./context/WishlistContext";
import { ToastProvider } from "./context/ToastContext";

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
        element: <Trips />,
      },
      {
        path: "saved",
        element: (
          <ProtectedRoute>
            <SavedTrips />
          </ProtectedRoute>
        ),
      },
      {
        path: "auth",
        element: <Auth />,
      },
      {
        path: "trips/:id",
        element: <TripDetails />,
      },
      {
        path: "book-now/:id",
        element: (
          <ProtectedRoute>
            <BookNow />
          </ProtectedRoute>
        ),
      },
      {
        path: "my-bookings",
        element: (
          <ProtectedRoute>
            <MyBooking />
          </ProtectedRoute>
        ),
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

const App = () => {
  return (
    <AuthContextProvider>
      <WishlistProvider>
        <ToastProvider>
          <RouterProvider router={router} />
        </ToastProvider>
      </WishlistProvider>
    </AuthContextProvider>
  );
};

export default App;
