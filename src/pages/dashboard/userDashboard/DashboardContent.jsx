import { FiActivity, FiCalendar, FiCreditCard, FiDollarSign, FiTrendingUp, FiUsers, FiFileText, FiSettings, FiUser, FiBell, FiStar, FiAward, FiBarChart2, FiHome, FiClock, FiTag } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { use, useEffect, useState } from 'react';
import { AuthContext } from '../../../provider/AuthProvider';
import { Link } from 'react-router';

const DashboardContent = () => {
    const { user } = use(AuthContext)
    const [role, setRole] = useState(null);
    const [roleLoading, setRoleLoading] = useState(true);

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
                setRole(data.role);
            } catch (err) {
                console.error("Failed to fetch user role:", err);
            } finally {
                setRoleLoading(false);
            }
        };
        fetchRole();
    }, [user]);

    if (roleLoading) {
        return (
            <div className="flex justify-center items-center h-screen bg-gradient-to-br from-gray-50 to-blue-50">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
            </div>
        );
    }

    // Admin Dashboard
    if (role === "admin") {
        return (
            <div className="space-y-6 p-4 md:p-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
                {/* Welcome Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="relative overflow-hidden rounded-xl shadow-lg bg-gradient-to-r from-indigo-500 to-purple-600"
                >
                    <div className="p-6 text-white">
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-3xl font-bold mb-2">
                                    Admin Dashboard
                                </h1>
                                <p className="text-indigo-100">
                                    Manage your community efficiently
                                </p>
                            </div>
                            <FiAward className="text-yellow-300 text-4xl" />
                        </div>
                    </div>
                </motion.div>

                {/* Admin Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard
                        icon={<FiUsers className="text-indigo-600" size={24} />}
                        title="Total Members"
                        value="1,284"
                        trend="↑ 12% this month"
                        color="indigo"
                        delay={0.2}
                    />
                    <StatCard
                        icon={<FiDollarSign className="text-green-600" size={24} />}
                        title="Monthly Revenue"
                        value="$42,500"
                        trend="↑ 8% from last month"
                        color="green"
                        delay={0.3}
                    />
                    <StatCard
                        icon={<FiActivity className="text-blue-600" size={24} />}
                        title="Active Now"
                        value="327"
                        trend="12 new today"
                        color="blue"
                        delay={0.4}
                    />
                    <StatCard
                        icon={<FiStar className="text-yellow-600" size={24} />}
                        title="Satisfaction"
                        value="98%"
                        trend="↑ 2% this quarter"
                        color="yellow"
                        delay={0.5}
                    />
                </div>

                {/* Admin Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Recent Activities */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="lg:col-span-2 bg-white rounded-xl shadow-sm overflow-hidden"
                    >
                        <div className="p-6 border-b border-gray-100">
                            <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                                <FiBarChart2 className="mr-2 text-indigo-600" />
                                Recent Activities
                            </h2>
                        </div>
                        <div className="divide-y divide-gray-100">
                            {[1, 2, 3, 4].map((item) => (
                                <motion.div
                                    key={item}
                                    whileHover={{ backgroundColor: 'rgba(249, 250, 251, 1)' }}
                                    className="p-4 flex items-start"
                                >
                                    <div className="bg-indigo-100 p-2 rounded-lg mr-4">
                                        <FiUser className="text-indigo-600" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-medium text-gray-800">New member registration</h3>
                                        <p className="text-sm text-gray-500">Sarah Johnson joined the community</p>
                                    </div>
                                    <span className="text-xs text-gray-400">2 hours ago</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Quick Actions */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white rounded-xl shadow-sm overflow-hidden"
                    >
                        <div className="p-6 border-b border-gray-100">
                            <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                                <FiSettings className="mr-2 text-indigo-600" />
                                Quick Actions
                            </h2>
                        </div>
                        <div className="p-6 space-y-4">
                            <Link to="/dashboard/manage-members" className="block p-3 hover:bg-indigo-50 rounded-lg transition">
                                <div className="flex items-center">
                                    <FiUsers className="text-indigo-600 mr-3" />
                                    <span>Manage Members</span>
                                </div>
                            </Link>
                            <Link to="/dashboard/make-announcement" className="block p-3 hover:bg-indigo-50 rounded-lg transition">
                                <div className="flex items-center">
                                    <FiBell className="text-indigo-600 mr-3" />
                                    <span>Create Announcement</span>
                                </div>
                            </Link>
                            <Link to="/dashboard/manage-coupons" className="block p-3 hover:bg-indigo-50 rounded-lg transition">
                                <div className="flex items-center">
                                    <FiTag className="text-indigo-600 mr-3" />
                                    <span>Manage Coupons</span>
                                </div>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        );
    }

    // Member Dashboard
    if (role === "member") {
        return (
            <div className="space-y-6 p-4 md:p-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
                {/* Welcome Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="relative overflow-hidden rounded-xl shadow-lg bg-gradient-to-r from-blue-500 to-blue-600"
                >
                    <div className="p-6 text-white">
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-3xl font-bold mb-2">
                                    Welcome, {user?.displayName}!
                                </h1>
                                <p className="text-blue-100">
                                    Thank you for being a valued member of our community
                                </p>
                            </div>
                            <FiAward className="text-yellow-300 text-4xl" />
                        </div>
                    </div>
                </motion.div>

                {/* Member Quick Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Link to="/dashboard/make-payment" className="block">
                        <StatCard
                            icon={<FiDollarSign className="text-green-600" size={24} />}
                            title="Make Payment"
                            value="Pay Dues"
                            trend="Secure payment gateway"
                            color="green"
                            delay={0.2}
                        />
                    </Link>
                    <Link to="/dashboard/payment-history" className="block">
                        <StatCard
                            icon={<FiClock className="text-indigo-600" size={24} />}
                            title="Payment History"
                            value="View Records"
                            trend="Track your payments"
                            color="indigo"
                            delay={0.3}
                        />
                    </Link>
                    <Link to="/dashboard/my-profileMember" className="block">
                        <StatCard
                            icon={<FiUser className="text-blue-600" size={24} />}
                            title="My Profile"
                            value="Update Info"
                            trend="Manage your details"
                            color="blue"
                            delay={0.4}
                        />
                    </Link>
                    <Link to="/dashboard/announcements" className="block">
                        <StatCard
                            icon={<FiBell className="text-purple-600" size={24} />}
                            title="Announcements"
                            value="3 New"
                            trend="Community updates"
                            color="purple"
                            delay={0.5}
                        />
                    </Link>
                </div>

                {/* Member Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Upcoming Events */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="lg:col-span-2 bg-white rounded-xl shadow-sm overflow-hidden"
                    >
                        <div className="p-6 border-b border-gray-100">
                            <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                                <FiCalendar className="mr-2 text-indigo-600" />
                                Upcoming Events
                            </h2>
                        </div>
                        <div className="divide-y divide-gray-100">
                            {[
                                {
                                    title: "Community BBQ",
                                    date: "Aug 20, 2023",
                                    description: "Annual community gathering at the clubhouse",
                                    icon: <FiCalendar className="text-blue-600" />
                                },
                                {
                                    title: "Yoga Class",
                                    date: "Every Saturday",
                                    description: "Morning yoga sessions in the park",
                                    icon: <FiActivity className="text-green-600" />
                                }
                            ].map((event, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ backgroundColor: 'rgba(249, 250, 251, 1)' }}
                                    className="p-4 flex items-start"
                                >
                                    <div className="bg-blue-100 p-2 rounded-lg mr-4">
                                        {event.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-medium text-gray-800">{event.title}</h3>
                                        <p className="text-sm text-gray-500">{event.description}</p>
                                    </div>
                                    <span className="text-xs text-gray-400">{event.date}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Quick Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white rounded-xl shadow-sm overflow-hidden"
                    >
                        <div className="p-6 border-b border-gray-100">
                            <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                                <FiTrendingUp className="mr-2 text-green-600" />
                                Your Stats
                            </h2>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600">Last Payment</span>
                                <span className="font-medium">$350</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: 1 }}
                                    className="h-full bg-green-500 rounded-full"
                                />
                            </div>

                            <div className="flex justify-between items-center">
                                <span className="text-gray-600">Next Due</span>
                                <span className="font-medium">Sep 1, 2023</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "30%" }}
                                    transition={{ duration: 1, delay: 0.2 }}
                                    className="h-full bg-blue-500 rounded-full"
                                />
                            </div>

                            <div className="flex justify-between items-center">
                                <span className="text-gray-600">Community Rating</span>
                                <span className="font-medium">4.8/5</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "96%" }}
                                    transition={{ duration: 1, delay: 0.4 }}
                                    className="h-full bg-yellow-500 rounded-full"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        );
    }

    // Regular User Dashboard (default)
    return (
        <div className="space-y-6 p-4 md:p-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
            {/* Welcome Banner */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden rounded-xl shadow-lg bg-gradient-to-r from-indigo-500 to-indigo-600"
            >
                <div className="p-6 text-white">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-3xl font-bold mb-2">
                                Hello, {user?.displayName}!
                            </h1>
                            <p className="text-indigo-100">
                                Welcome to our community platform
                            </p>
                        </div>
                        <FiHome className="text-yellow-300 text-4xl" />
                    </div>
                </div>
            </motion.div>

            {/* User Quick Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Link to="/dashboard/my-profile" className="block">
                    <StatCard
                        icon={<FiUser className="text-indigo-600" size={24} />}
                        title="My Profile"
                        value="Update Info"
                        trend="Manage your details"
                        color="indigo"
                        delay={0.2}
                    />
                </Link>
                <Link to="/dashboard/announcements" className="block">
                    <StatCard
                        icon={<FiBell className="text-blue-600" size={24} />}
                        title="Announcements"
                        value="Community News"
                        trend="Stay updated"
                        color="blue"
                        delay={0.3}
                    />
                </Link>
                <Link to="/" className="block">
                    <StatCard
                        icon={<FiHome className="text-green-600" size={24} />}
                        title="Community"
                        value="Explore"
                        trend="Discover amenities"
                        color="green"
                        delay={0.4}
                    />
                </Link>
            </div>

            {/* User Content Area */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                        <FiStar className="mr-2 text-yellow-600" />
                        Getting Started
                    </h2>
                </div>
                <div className="p-6">
                    <div className="space-y-4">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="p-4 bg-indigo-50 rounded-lg"
                        >
                            <h3 className="font-medium text-indigo-800 mb-2">Complete Your Profile</h3>
                            <p className="text-gray-600 text-sm">Add your contact information and preferences to get the most out of our community.</p>
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="p-4 bg-blue-50 rounded-lg"
                        >
                            <h3 className="font-medium text-blue-800 mb-2">Explore Community Features</h3>
                            <p className="text-gray-600 text-sm">Discover all the amenities and services available to you as a community member.</p>
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            className="p-4 bg-green-50 rounded-lg"
                        >
                            <h3 className="font-medium text-green-800 mb-2">Stay Updated</h3>
                            <p className="text-gray-600 text-sm">Check announcements regularly for important community news and events.</p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Stat Card Component (Reused for all roles)
const StatCard = ({ icon, title, value, trend, color, delay = 0 }) => {
    const colorMap = {
        indigo: 'from-indigo-100 to-indigo-50 text-indigo-600',
        green: 'from-green-100 to-green-50 text-green-600',
        blue: 'from-blue-100 to-blue-50 text-blue-600',
        yellow: 'from-yellow-100 to-yellow-50 text-yellow-600',
        purple: 'from-purple-100 to-purple-50 text-purple-600'
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            whileHover={{ y: -5 }}
            className={`bg-gradient-to-br ${colorMap[color]} rounded-xl shadow-sm p-5 relative overflow-hidden`}
        >
            <div className="absolute top-0 right-0 w-16 h-16 rounded-full opacity-10 bg-current -mr-4 -mt-4"></div>
            <div className="relative z-10">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-sm font-medium opacity-80">{title}</p>
                        <p className="text-2xl font-bold mt-1">{value}</p>
                    </div>
                    <div className="p-2 rounded-lg bg-white bg-opacity-50 shadow-xs">
                        {icon}
                    </div>
                </div>
                <p className="text-xs mt-3 opacity-70">{trend}</p>
            </div>
        </motion.div>
    );
};

export default DashboardContent;