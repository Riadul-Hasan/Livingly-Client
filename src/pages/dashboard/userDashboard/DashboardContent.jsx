import { FiActivity, FiCalendar, FiCreditCard, FiDollarSign, FiTrendingUp, FiUsers, FiFileText, FiSettings, FiUser, FiBell, FiStar, FiAward, FiBarChart2 } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { use } from 'react';
import { AuthContext } from '../../../provider/AuthProvider';

const DashboardContent = () => {
    const { user } = use(AuthContext)
    return (
        <div className="space-y-6 p-4 md:p-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
            {/* Welcome Banner with Animated Gradient */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden rounded-xl shadow-lg"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 opacity-90"></div>
                <div className="relative z-10 p-6 text-white">
                    <div className="flex justify-between items-start">
                        <div>
                            <motion.h1
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="text-3xl font-bold mb-2"
                            >
                                Welcome Back, <span className="text-yellow-300">{user?.displayName}!</span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="text-indigo-100"
                            >
                                Here's what's happening with your community today.
                            </motion.p>
                        </div>
                        <motion.div
                            animate={{
                                rotate: [0, 10, -10, 0],
                                scale: [1, 1.05, 1]
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                repeatType: "reverse"
                            }}
                        >
                            <FiAward className="text-yellow-300 text-4xl" />
                        </motion.div>
                    </div>
                </div>
            </motion.div>

            {/* Stats Grid with Floating Animation */}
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

            {/* Main Content Area */}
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
                            Quick Stats
                        </h2>
                    </div>
                    <div className="p-6 space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">New Members</span>
                            <span className="font-medium">24</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "65%" }}
                                transition={{ duration: 1 }}
                                className="h-full bg-indigo-500 rounded-full"
                            />
                        </div>

                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Payments Processed</span>
                            <span className="font-medium">$12,450</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "82%" }}
                                transition={{ duration: 1, delay: 0.2 }}
                                className="h-full bg-green-500 rounded-full"
                            />
                        </div>

                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Announcements</span>
                            <span className="font-medium">3</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "45%" }}
                                transition={{ duration: 1, delay: 0.4 }}
                                className="h-full bg-blue-500 rounded-full"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Announcements with Parallax Effect */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="relative overflow-hidden rounded-xl shadow-lg mt-6"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 opacity-5"></div>
                <div className="relative z-10">
                    <div className="p-6 border-b border-blue-100">
                        <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                            <FiBell className="mr-2 text-blue-600" />
                            Community Announcements
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-white p-5 rounded-lg shadow-md border border-blue-50"
                        >
                            <div className="flex items-center mb-3">
                                <div className="bg-blue-100 p-2 rounded-full mr-3">
                                    <FiCalendar className="text-blue-600" />
                                </div>
                                <h3 className="font-medium text-blue-800">Community BBQ</h3>
                            </div>
                            <p className="text-gray-600 mb-4">
                                Join us for our annual community BBQ event on August 20th at the clubhouse!
                            </p>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-blue-500">Aug 20, 2023</span>
                                <button className="text-blue-600 font-medium">Read More</button>
                            </div>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-white p-5 rounded-lg shadow-md border border-blue-50"
                        >
                            <div className="flex items-center mb-3">
                                <div className="bg-purple-100 p-2 rounded-full mr-3">
                                    <FiSettings className="text-purple-600" />
                                </div>
                                <h3 className="font-medium text-purple-800">Maintenance Notice</h3>
                            </div>
                            <p className="text-gray-600 mb-4">
                                Water will be temporarily shut off on August 5th from 9AM to 3PM for maintenance.
                            </p>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-purple-500">Aug 5, 2023</span>
                                <button className="text-purple-600 font-medium">Read More</button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

// Enhanced Stat Card Component
const StatCard = ({ icon, title, value, trend, color, delay = 0 }) => {
    const colorMap = {
        indigo: 'from-indigo-100 to-indigo-50 text-indigo-600',
        green: 'from-green-100 to-green-50 text-green-600',
        blue: 'from-blue-100 to-blue-50 text-blue-600',
        yellow: 'from-yellow-100 to-yellow-50 text-yellow-600'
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