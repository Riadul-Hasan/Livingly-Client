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
import MyMemberProfile from "../pages/dashboard/memberDashboard/MyMemberProfile";
import MakePayment from "../pages/dashboard/memberDashboard/MakePayment";
import PaymentHistory from "../pages/dashboard/memberDashboard/PaymentHistory";
import MyApartment from "../pages/dashboard/memberDashboard/MyApartment";
import PaymentCheckout from "../pages/dashboard/memberDashboard/PaymentCheckout";
import AdminProfile from "../pages/dashboard/adminDashboard/AdminProfile";
import DashboardContent from "../pages/dashboard/userDashboard/DashboardContent";
import PrivateRoute from "../provider/PrivateRoute";
import ErrorPage from "../pages/errorPage/ErrorPage";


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
        element: <PrivateRoute><UserDashboardLayout></UserDashboardLayout></PrivateRoute>,
        children: [
            {
                index: true,
                Component: DashboardContent
            },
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
                path: "admin-profile",
                Component: AdminProfile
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
            {
                path: "my-profileMember",
                Component: MyMemberProfile
            },
            {
                path: "make-payment",
                Component: MakePayment
            },
            {
                path: "payment-checkout",
                Component: PaymentCheckout
            },
            {
                path: "payment-history",
                Component: PaymentHistory
            },
            {
                path: "my-apartment",
                Component: MyApartment
            },
            {
                path: "announcements",
                Component: Announcements
            },
        ]
    },
    {
        path: "*",
        Component: ErrorPage
    }
]);