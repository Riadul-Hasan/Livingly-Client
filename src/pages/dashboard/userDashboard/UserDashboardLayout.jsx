import { Outlet, Link, useLocation } from 'react-router';
import { useState, useEffect, useContext } from 'react';
import {
    FiHome, FiUser, FiBell, FiMenu, FiLogOut,
    FiDollarSign, FiClock,
    FiUsers, FiFileText, FiMessageSquare,
    FiTag, FiPieChart, FiSettings
} from 'react-icons/fi';
import { AuthContext } from '../../../provider/AuthProvider';
import { RiAdminFill } from 'react-icons/ri';

const DashboardLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [role, setRole] = useState(null);
    const [roleLoading, setRoleLoading] = useState(true);
    const location = useLocation();
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchRole = async () => {
            if (!user?.email) return;
            try {
                const token = await user.getIdToken();
                const res = await fetch(`http://localhost:3000/users/${user.email}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                if (!res.ok) {
                    console.error("Failed to fetch user role, status:", res.status);
                    return;
                }
                const data = await res.json();
                console.log("Fetched role:", data.role);
                setRole(data.role);
            } catch (err) {
                console.error("Failed to fetch user role:", err);
            } finally {
                setRoleLoading(false);
            }
        };
        fetchRole();
    }, [user]);

    const navItems = [];

    if (role === "user") {
        navItems.push(
            { path: "/dashboard/my-profile", name: "My Profile", icon: <FiUser /> },
            { path: "/dashboard/announcements", name: "Announcements", icon: <FiBell /> }
        );
    }

    if (role === "member") {
        navItems.push(
            { path: "/dashboard/my-profileMember", name: "My Profile", icon: <FiUser /> },
            { path: "/dashboard/make-payment", name: "Make Payment", icon: <FiDollarSign /> },
            { path: "/dashboard/payment-history", name: "Payment History", icon: <FiClock /> },
            { path: "/dashboard/announcements", name: "Announcements", icon: <FiBell /> },
        );
    }

    if (role === "admin") {
        navItems.push(
            { path: "/dashboard/admin-profile", name: "Admin Profile", icon: <RiAdminFill /> },
            { path: "/dashboard/manage-members", name: "Manage Members", icon: <FiUsers /> },
            { path: "/dashboard/make-announcement", name: "Make Announcement", icon: <FiFileText /> },
            { path: "/dashboard/agreement-requests", name: "Agreement Requests", icon: <FiMessageSquare /> },
            { path: "/dashboard/manage-coupons", name: "Manage Coupons", icon: <FiTag /> },
            { path: "/dashboard/reports", name: "Reports", icon: <FiPieChart /> },
            { path: "/dashboard/settings", name: "System Settings", icon: <FiSettings /> }
        );
    }

    if (roleLoading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <p className="text-gray-500">Loading dashboard...</p>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-gray-50 font-sans">
            {/* Sidebar */}
            <div className={`hidden md:flex flex-col bg-gradient-to-b from-indigo-700 to-indigo-900 text-white transition-all ${sidebarOpen ? 'w-60' : 'w-16'}`}>
                <div className="p-4 flex justify-between items-center">
                    <Link to="/">
                        <h1 className="text-lg font-bold">{sidebarOpen ? "Livingly" : "DB"}</h1>
                    </Link>
                    <button onClick={() => setSidebarOpen(!sidebarOpen)}>{sidebarOpen ? "<" : ">"}</button>
                </div>

                <nav className="flex-1 p-2 space-y-1">
                    {navItems.map((item, index) => (
                        <Link
                            key={index}
                            to={item.path}
                            className={`flex items-center p-3 rounded-lg transition-colors ${location.pathname === item.path
                                ? 'bg-indigo-600 text-white'
                                : 'hover:bg-indigo-500/50 text-indigo-100'
                                }`}
                        >
                            <span>{item.icon}</span>
                            {sidebarOpen && <span className="ml-3">{item.name}</span>}
                        </Link>
                    ))}
                </nav>

                <div className="p-4">
                    <button className="flex items-center w-full p-2 bg-indigo-600 rounded hover:bg-indigo-500">
                        <FiLogOut className="mr-2" /> {sidebarOpen && "Logout"}
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top Bar */}
                <header className="bg-white shadow-sm p-4 flex items-center justify-between">
                    <button
                        onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
                        className="md:hidden p-2 rounded hover:bg-gray-100"
                    >
                        <FiMenu />
                    </button>
                    <h1 className="text-lg font-semibold">
                        {navItems.find(item => item.path === location.pathname)?.name || "Dashboard"}
                    </h1>
                </header>

                {/* Main */}
                <main className="flex-1 p-4 overflow-y-auto bg-gray-50">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
