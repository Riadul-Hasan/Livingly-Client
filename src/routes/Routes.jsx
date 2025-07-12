import {
    createBrowserRouter,
    RouterProvider,
} from "react-router";
import RootLayout from "../layout/RootLayout";
import Home from "../pages/Home/Home";
import Login from "../pages/authentication/Login";
import Apartment from "../pages/apartment/Apartment";
import UserDashboardLayout from "../pages/dashboard/userDashboard/UserDashboardLayout";
import MyProfile from "../pages/dashboard/userDashboard/MyProfile";
import Announcements from "../pages/dashboard/userDashboard/Announcements";
import Register from "../pages/authentication/Register";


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
                path: "/register",
                Component: Register
            },
            {
                path: "/apartment",
                Component: Apartment

            }
        ]
    },
    {
        path: "/dashboard",
        Component: UserDashboardLayout,
        children: [
            {
                path: "profile",
                Component: MyProfile
            },
            {
                path: "announcements",
                Component: Announcements
            }
        ]
    },
    {
        path: "*",
        element: <p>Eroor....</p>
    }
]);