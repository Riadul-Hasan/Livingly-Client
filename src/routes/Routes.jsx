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
import ManageMembers from "../pages/dashboard/adminDashboard/ManageMembers";
import MakeAnnouncement from "../pages/dashboard/adminDashboard/MakeAnnouncement";
import AgreementRequest from "../pages/dashboard/adminDashboard/AgreementRequest";
import ManageCoupons from "../pages/dashboard/adminDashboard/ManageCoupons";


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
                path: "my-profile",
                Component: MyProfile
            },
            {
                path: "announcements",
                Component: Announcements
            },
            {
                path: "manage-members",
                Component: ManageMembers
            },
            {
                path: "make-announcement",
                Component: MakeAnnouncement
            },
            {
                path: "agreement-requests",
                Component: AgreementRequest
            },
            {
                path: "manage-coupons",
                Component: ManageCoupons
            },
        ]
    },
    {
        path: "*",
        element: <p>Eroor....</p>
    }
]);