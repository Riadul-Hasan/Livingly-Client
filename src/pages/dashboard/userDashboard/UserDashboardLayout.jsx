import { Outlet, Link, useLocation } from 'react-router';
import { FiHome, FiUser, FiBell, FiDollarSign, FiClock, FiUsers, FiFileText, FiTag, FiMenu, FiLogOut, FiSettings, FiPieChart, FiCalendar, FiMapPin, FiMessageSquare } from 'react-icons/fi';
import { useState } from 'react';

const DashboardLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const location = useLocation();

    // Mock user data
    const user = {
        name: "Alex Johnson",
        email: "alex@example.com",
        avatar: "AJ",
        role: "member" // Can be 'user', 'member', or 'admin'
    };

    // All navigation items
    const navItems = [
        // Common items
        { path: "/dashboard/home", name: "Dashboard", icon: <FiHome /> },
        { path: "/dashboard/my-profile", name: "My Profile", icon: <FiUser /> },

        // User/Member items
        { path: "/dashboard/announcements", name: "Announcements", icon: <FiBell /> },
        { path: "/dashboard/make-payment", name: "Make Payment", icon: <FiDollarSign /> },
        { path: "/dashboard/payment-history", name: "Payment History", icon: <FiClock /> },
        { path: "/dashboard/my-apartment", name: "My Apartment", icon: <FiMapPin /> },

        // Admin items
        { path: "/dashboard/manage-members", name: "Manage Members", icon: <FiUsers /> },
        { path: "/dashboard/make-announcement", name: "Make Announcement", icon: <FiFileText /> },
        { path: "/dashboard/agreement-requests", name: "Agreement Requests", icon: <FiMessageSquare /> },
        { path: "/dashboard/manage-coupons", name: "Manage Coupons", icon: <FiTag /> },
        { path: "/dashboard/reports", name: "Reports", icon: <FiPieChart /> },
        { path: "/dashboard/settings", name: "System Settings", icon: <FiSettings /> }
    ];

    return (
        <div className="flex h-screen bg-gray-50 font-sans">
            {/* Desktop Sidebar */}
            <div className={`hidden md:flex flex-col bg-gradient-to-b from-indigo-700 to-indigo-900 text-white transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'}`}>
                <div className="p-4 flex items-center justify-between border-b border-indigo-600">
                    {sidebarOpen ? (
                        <h1 className="text-xl font-bold whitespace-nowrap">ApartmentHub</h1>
                    ) : (
                        <h1 className="text-xl font-bold">AH</h1>
                    )}
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-1 rounded-full hover:bg-indigo-600 transition-colors"
                    >
                        {sidebarOpen ? '«' : '»'}
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto py-4">
                    <nav className="space-y-1 px-2">
                        {navItems.map((item, index) => (
                            <Link
                                key={index}
                                to={item.path}
                                className={`flex items-center p-3 rounded-lg transition-colors ${location.pathname === item.path
                                        ? 'bg-indigo-600 text-white shadow-md'
                                        : 'hover:bg-indigo-600/50 text-indigo-100'
                                    }`}
                            >
                                <span className="text-lg">{item.icon}</span>
                                {sidebarOpen && (
                                    <span className="ml-3 whitespace-nowrap">{item.name}</span>
                                )}
                            </Link>
                        ))}
                    </nav>
                </div>

                {sidebarOpen && (
                    <div className="p-4 border-t border-indigo-600">
                        <div className="flex items-center">
                            <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-medium">
                                {user.avatar}
                            </div>
                            <div className="ml-3">
                                <div className="font-medium">{user.name}</div>
                                <div className="text-xs text-indigo-200 capitalize">{user.role}</div>
                            </div>
                        </div>
                        <button className="mt-3 w-full flex items-center justify-center p-2 text-sm rounded-lg bg-indigo-600 hover:bg-indigo-500 transition-colors">
                            <FiLogOut className="mr-2" /> {sidebarOpen && 'Logout'}
                        </button>
                    </div>
                )}
            </div>

            {/* Mobile Sidebar Backdrop */}
            {mobileSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-20 md:hidden"
                    onClick={() => setMobileSidebarOpen(false)}
                />
            )}

            {/* Mobile Sidebar */}
            <div className={`fixed md:hidden z-30 h-full bg-gradient-to-b from-indigo-700 to-indigo-900 text-white shadow-lg w-64 transition-transform duration-300 ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}>
                <div className="p-4 flex items-center justify-between border-b border-indigo-600">
                    <h1 className="text-xl font-bold">ApartmentHub</h1>
                    <button
                        onClick={() => setMobileSidebarOpen(false)}
                        className="p-1 rounded-full hover:bg-indigo-600 transition-colors"
                    >
                        ×
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto py-4">
                    <nav className="space-y-1 px-2">
                        {navItems.map((item, index) => (
                            <Link
                                key={index}
                                to={item.path}
                                onClick={() => setMobileSidebarOpen(false)}
                                className={`flex items-center p-3 rounded-lg transition-colors ${location.pathname === item.path
                                        ? 'bg-indigo-600 text-white shadow-md'
                                        : 'hover:bg-indigo-600/50 text-indigo-100'
                                    }`}
                            >
                                <span className="text-lg">{item.icon}</span>
                                <span className="ml-3">{item.name}</span>
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="p-4 border-t border-indigo-600">
                    <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-medium">
                            {user.avatar}
                        </div>
                        <div className="ml-3">
                            <div className="font-medium">{user.name}</div>
                            <div className="text-xs text-indigo-200 capitalize">{user.role}</div>
                        </div>
                    </div>
                    <button className="mt-3 w-full flex items-center justify-center p-2 text-sm rounded-lg bg-indigo-600 hover:bg-indigo-500 transition-colors">
                        <FiLogOut className="mr-2" /> Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top Navbar */}
                <header className="bg-white shadow-sm z-10">
                    <div className="flex items-center justify-between px-4 py-3">
                        <div className="flex items-center">
                            <button
                                onClick={() => setMobileSidebarOpen(true)}
                                className="md:hidden p-2 mr-2 rounded-md text-gray-700 hover:bg-gray-100"
                            >
                                <FiMenu className="text-xl" />
                            </button>
                            <button
                                onClick={() => setSidebarOpen(!sidebarOpen)}
                                className="hidden md:block p-2 mr-2 rounded-md text-gray-700 hover:bg-gray-100"
                            >
                                <FiMenu className="text-xl" />
                            </button>
                            <h1 className="text-lg font-semibold text-gray-800">
                                {navItems.find(item => item.path === location.pathname)?.name || 'Dashboard'}
                            </h1>
                        </div>

                        <div className="flex items-center space-x-4">
                            <button className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 relative">
                                <FiBell className="text-lg" />
                                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                            </button>
                            <div className="flex items-center space-x-2">
                                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-medium">
                                    {user.avatar}
                                </div>
                                <span className="hidden md:inline-block font-medium">{user.name}</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Content Area */}
                <main className="flex-1 overflow-y-auto p-4 bg-gray-50">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;