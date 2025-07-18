import { Outlet, Link, useLocation } from 'react-router';
import { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiHome, FiUser, FiBell, FiMenu, FiLogOut,
    FiDollarSign, FiClock,
    FiUsers, FiFileText, FiMessageSquare,
    FiTag, FiPieChart, FiSettings
} from 'react-icons/fi';
import { AuthContext } from '../../../provider/AuthProvider';
import { RiAdminFill } from 'react-icons/ri';

const UserDashboardLayout = () => {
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
                const token = await user.accessToken;
                const res = await fetch(`https://apartment-server-five.vercel.app/users/${user.email}`, {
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
            // { path: "/dashboard/reports", name: "Reports", icon: <FiPieChart /> },
            // { path: "/dashboard/settings", name: "System Settings", icon: <FiSettings /> }
        );
    }

    if (roleLoading) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-center items-center h-screen bg-gradient-to-br from-indigo-50 to-blue-100"
            >
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0]
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="p-6 bg-white rounded-xl shadow-lg"
                >
                    <p className="text-gray-600 font-medium">Loading your dashboard...</p>
                    <div className="mt-4 h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-indigo-500 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </div>
                </motion.div>
            </motion.div>
        );
    }

    const sidebarVariants = {
        open: { width: "15rem" },
        closed: { width: "4rem" }
    };

    const mobileSidebarVariants = {
        open: { x: 0 },
        closed: { x: "-100%" }
    };

    const navItemVariants = {
        hover: {
            scale: 1.02,
            backgroundColor: "rgba(255, 255, 255, 0.1)"
        },
        tap: { scale: 0.98 }
    };

    return (
        <div className="flex h-screen bg-gradient-to-br from-gray-50 to-blue-50 font-sans overflow-hidden">
            {/* Desktop Sidebar */}
            <motion.div
                className={`hidden md:flex flex-col bg-gradient-to-b from-indigo-600 to-indigo-800 text-white shadow-xl`}
                initial={sidebarOpen ? "open" : "closed"}
                animate={sidebarOpen ? "open" : "closed"}
                variants={sidebarVariants}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
                <div className="p-4 flex justify-between items-center border-b border-indigo-500/30">
                    <Link to="/">
                        <motion.h1
                            className="text-xl font-bold flex items-center"
                            whileHover={{ scale: 1.05 }}
                        >
                            {sidebarOpen ? (
                                <>
                                    <span className="text-white">Living</span>
                                    <span className="text-blue-300">ly</span>
                                </>
                            ) : (
                                <span className="text-blue-300">L</span>
                            )}
                        </motion.h1>
                    </Link>
                    <motion.button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-1 rounded-full hover:bg-indigo-500/50"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        {sidebarOpen ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M15.707 15.707a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10.293 15.707a1 1 0 010-1.414L14.586 10l-4.293-4.293a1 1 0 111.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z" clipRule="evenodd" />
                            </svg>
                        )}
                    </motion.button>
                </div>

                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    {navItems.map((item, index) => (
                        <motion.div
                            key={index}
                            variants={navItemVariants}
                            whileHover="hover"
                            whileTap="tap"
                        >
                            <Link
                                to={item.path}
                                className={`flex items-center p-3 rounded-lg transition-colors ${location.pathname === item.path
                                    ? 'bg-white/10 shadow-md'
                                    : 'hover:bg-white/5'
                                    }`}
                            >
                                <motion.span
                                    animate={location.pathname === item.path ? { scale: 1.1 } : { scale: 1 }}
                                >
                                    {item.icon}
                                </motion.span>
                                {sidebarOpen && (
                                    <motion.span
                                        className="ml-3"
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                    >
                                        {item.name}
                                    </motion.span>
                                )}
                            </Link>
                        </motion.div>
                    ))}
                </nav>

                <div className="p-4 border-t border-indigo-500/30">
                    <motion.button
                        className="flex items-center justify-center w-full p-2 rounded-lg bg-indigo-700 hover:bg-indigo-600 transition-colors"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <FiLogOut className={sidebarOpen ? "mr-2" : ""} />
                        {sidebarOpen && "Logout"}
                    </motion.button>
                </div>
            </motion.div>

            {/* Mobile Sidebar Backdrop */}
            <AnimatePresence>
                {mobileSidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setMobileSidebarOpen(false)}
                        className="fixed inset-0 z-20 bg-black/50 md:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Mobile Sidebar */}
            <AnimatePresence>
                {mobileSidebarOpen && (
                    <motion.div
                        className="fixed z-30 top-0 left-0 h-full w-64 bg-gradient-to-b from-indigo-600 to-indigo-800 text-white shadow-2xl md:hidden"
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={mobileSidebarVariants}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    >
                        <div className="p-4 flex justify-between items-center border-b border-indigo-500/30">
                            <Link to="/">
                                <h1 className="text-xl font-bold">
                                    <span className="text-white">Living</span>
                                    <span className="text-blue-300">ly</span>
                                </h1>
                            </Link>
                            <button
                                onClick={() => setMobileSidebarOpen(false)}
                                className="p-1 rounded-full hover:bg-indigo-500/50"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                            </button>
                        </div>

                        <nav className="flex-1 p-4 space-y-2">
                            {navItems.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <Link
                                        to={item.path}
                                        className={`flex items-center p-3 rounded-lg transition-colors ${location.pathname === item.path
                                            ? 'bg-white/10 shadow-md'
                                            : 'hover:bg-white/5'
                                            }`}
                                        onClick={() => setMobileSidebarOpen(false)}
                                    >
                                        <span>{item.icon}</span>
                                        <span className="ml-3">{item.name}</span>
                                    </Link>
                                </motion.div>
                            ))}
                        </nav>

                        <div className="p-4 border-t border-indigo-500/30">
                            <button className="flex items-center justify-center w-full p-2 rounded-lg bg-indigo-700 hover:bg-indigo-600 transition-colors">
                                <FiLogOut className="mr-2" />
                                Logout
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top Bar */}
                <motion.header
                    className="bg-white shadow-sm lg:hidden p-4 flex items-center justify-between"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                >
                    <button
                        onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                        <FiMenu className="text-indigo-600" />
                    </button>
                    <motion.h1
                        className="text-xl font-semibold text-gray-800"
                        key={location.pathname}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {navItems.find(item => item.path === location.pathname)?.name || "Dashboard"}
                    </motion.h1>
                    <div className="flex items-center space-x-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="p-2 rounded-full bg-indigo-100 text-indigo-600"
                        >
                            <FiBell />
                        </motion.button>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-medium"
                        >
                            {user?.email?.charAt(0).toUpperCase()}
                        </motion.div>
                    </div>
                </motion.header>

                {/* Main Content Area */}
                <motion.main
                    className="flex-1  overflow-y-auto bg-gradient-to-br from-gray-50 to-blue-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <Outlet />
                </motion.main>
            </div>
        </div>
    );
};

export default UserDashboardLayout;