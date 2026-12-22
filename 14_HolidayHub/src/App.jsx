
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import MainLayout from "./routes/MainLayout";
import CarouselComponent from "./components/pages/Home";
import Trips from "./components/pages/Trips";
import TripDetails from "./components/pages/TripDetails";
import Auth from "./components/pages/Login";
import BookNow from "./components/pages/BookNow";
import ProtectedRoute from "./routes/ProtectedRoute";

import AuthContextProvider from "./context/AuthContext";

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
                    element: <Trips />,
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
            ],
        },
    ]);

    return (
        <AuthContextProvider>
            <RouterProvider router={router} />
        </AuthContextProvider>
    );
};

export default App;
