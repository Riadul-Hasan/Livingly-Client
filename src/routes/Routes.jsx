import {
    createBrowserRouter,
    RouterProvider,
} from "react-router";
import RootLayout from "../layout/RootLayout";
import Home from "../pages/Home/Home";
import Login from "../pages/authentication/Login";
import Apartment from "../pages/apartment/Apartment";


export const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: "/login",
                Component: Login
            },
            {
                path: "/apartment",
                Component: Apartment

            }
        ]
    },
    {
        path: "*",
        element: <p>Eroor....</p>
    }
]);