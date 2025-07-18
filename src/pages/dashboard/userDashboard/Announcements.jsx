import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { AuthContext } from "../../../provider/AuthProvider";
import { useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiBell, FiUser, FiClock, FiAlertCircle } from "react-icons/fi";

const Announcements = () => {
    const { user } = useContext(AuthContext);

    const fetchAnnouncements = async () => {
        if (!user) throw new Error("User not authenticated");

        const token = await user.accessToken;

        const res = await fetch("https://apartment-server-five.vercel.app/announcements", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        if (!res.ok) {
            throw new Error("Failed to fetch announcements");
        }
        return res.json();
    };

    const { data: announcements = [], isLoading, isError } = useQuery({
        queryKey: ["announcements"],
        queryFn: fetchAnnouncements,
        enabled: !!user,
    });

    // Color variants for cards
    const colorVariants = [
        'from-purple-600 to-indigo-600',
        'from-rose-600 to-pink-600',
        'from-amber-600 to-orange-600',
        'from-emerald-600 to-teal-600',
        'from-blue-600 to-cyan-600'
    ];

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full"
                />
            </div>
        );
    }

    if (isError) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-md mx-auto p-6 bg-gradient-to-br from-red-100 to-rose-100 rounded-2xl shadow-lg text-center border border-red-200 relative overflow-hidden"
            >
                {/* Background effect */}
                <div className="absolute -right-20 -top-20 w-64 h-64 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
                <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

                <div className="relative z-10">
                    <div className="text-red-500 text-5xl mb-4">
                        <FiAlertCircle className="inline" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">Failed to Load</h3>
                    <p className="text-gray-600 mt-2">Couldn't fetch announcements. Please refresh.</p>
                </div>
            </motion.div>
        );
    }

    if (announcements.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-md mx-auto p-8 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-2xl shadow-lg text-center border border-indigo-200 relative overflow-hidden"
            >
                {/* Background effect */}
                <div className="absolute -right-20 -top-20 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
                <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

                <div className="relative z-10">
                    <div className="text-indigo-500 text-5xl mb-4">
                        <FiBell className="inline" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">No Announcements</h3>
                    <p className="text-gray-600 mt-2">Check back later for updates</p>
                </div>
            </motion.div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative overflow-hidden">
            {/* Floating background elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute left-10 top-1/4 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float-slow"></div>
                <div className="absolute right-20 top-1/3 w-80 h-80 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float-medium"></div>
                <div className="absolute left-1/3 bottom-1/4 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float-fast"></div>
            </div>

            {/* Header with animated gradient */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-12 text-center relative z-10"
            >
                <motion.h2
                    className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 mb-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    Community Updates
                </motion.h2>
                <motion.p
                    className="text-lg text-gray-500 max-w-2xl mx-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    Important notices and announcements from management
                </motion.p>
            </motion.div>

            {/* Timeline-style layout */}
            <div className="relative z-10">
                {/* Vertical line */}
                <div className="hidden md:block absolute left-1/2 h-full w-0.5 bg-gradient-to-b from-purple-200 via-pink-200 to-indigo-200 transform -translate-x-1/2"></div>

                <div className="space-y-8 md:space-y-12">
                    <AnimatePresence>
                        {announcements
                            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                            .map((announcement, index) => {
                                const colorClass = colorVariants[index % colorVariants.length];
                                return (
                                    <motion.div
                                        key={announcement._id}
                                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                                    >
                                        {/* Date bubble */}
                                        <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-1/2 z-10">
                                            <div className="bg-white p-2 rounded-full shadow-lg border border-gray-200">
                                                <div className={`bg-gradient-to-br ${colorClass} text-white w-12 h-12 rounded-full flex items-center justify-center font-bold`}>
                                                    {format(new Date(announcement.createdAt), "dd")}
                                                </div>
                                                <div className="text-xs text-center mt-1 text-gray-500">
                                                    {format(new Date(announcement.createdAt), "MMM")}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Announcement card */}
                                        <motion.div
                                            whileHover={{ scale: 1.02 }}
                                            className={`w-full md:w-5/12 p-6 rounded-2xl shadow-lg border border-gray-200 bg-white relative overflow-hidden ${index % 2 === 0 ? 'md:mr-auto md:ml-4' : 'md:ml-auto md:mr-4'}`}
                                        >
                                            {/* Background effect for card */}
                                            <div className={`absolute -right-10 -bottom-10 w-40 h-40 ${colorClass.replace('from-', 'bg-').replace('to-', 'from-')} rounded-full mix-blend-multiply filter blur-xl opacity-10`}></div>

                                            {/* Gradient accent */}
                                            <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${colorClass}`}></div>

                                            <div className="pl-5 relative z-10">
                                                <div className="flex items-center mb-3">
                                                    <div className={`bg-gradient-to-br ${colorClass} text-white p-2 rounded-lg mr-3`}>
                                                        <FiBell />
                                                    </div>
                                                    <h3 className="text-xl font-bold text-gray-800">{announcement.title}</h3>
                                                </div>
                                                <p className="text-gray-600 mb-4 pl-10">{announcement.description}</p>
                                                <div className="flex items-center justify-between text-sm text-gray-500 border-t border-gray-100 pt-3">
                                                    <div className="flex items-center">
                                                        <FiUser className="mr-2" />
                                                        <span>{announcement.author || "Management"}</span>
                                                    </div>
                                                    <div className="flex items-center">
                                                        <FiClock className="mr-2" />
                                                        <span>
                                                            {format(new Date(announcement.createdAt), "h:mm a")}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </motion.div>
                                );
                            })}
                    </AnimatePresence>
                </div>
            </div>


        </div>
    );
};

export default Announcements;