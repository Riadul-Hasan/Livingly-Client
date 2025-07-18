import React, { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { AuthContext } from "../../../provider/AuthProvider";
import { motion } from "framer-motion";
import { FiUsers, FiHome, FiPercent, FiUser, FiPieChart } from "react-icons/fi";

const fetchAdminSummary = async (user) => {
    if (!user) throw new Error("User not authenticated");

    const token = await user.accessToken;

    const { data } = await axios.get("https://apartment-server-five.vercel.app/admin/summary", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return data;
};

const AdminProfile = () => {
    const { user } = useContext(AuthContext);

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["adminSummary", user?.email],
        queryFn: () => fetchAdminSummary(user),
        enabled: !!user,
    });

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
                className="max-w-md mx-auto p-6 bg-red-50 rounded-xl text-center"
            >
                <div className="text-red-500 text-5xl mb-4">⚠️</div>
                <h3 className="text-xl font-semibold text-gray-600">Error Loading Data</h3>
                <p className="text-gray-500 mt-2">Failed to load admin summary.</p>
            </motion.div>
        );
    }

    // Animation variants
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto p-4"
        >
            <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                {/* Header */}
                <div className="bg-blue-500 p-6 text-white text-center">
                    <motion.div
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="flex flex-col items-center"
                    >
                        <img
                            src={user?.photoURL || "https://via.placeholder.com/150"}
                            alt="Admin"
                            className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                        />
                        <motion.h2
                            whileHover={{ scale: 1.02 }}
                            className="text-2xl font-bold mt-4"
                        >
                            {user?.displayName || "Admin"}
                        </motion.h2>
                        <p className="text-blue-100 mt-1">{user?.email}</p>
                    </motion.div>
                </div>

                {/* Stats Grid */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="p-6"
                >
                    <motion.h3
                        whileHover={{ x: 5 }}
                        className="text-xl font-semibold mb-6 text-indigo-700 flex items-center"
                    >
                        <FiPieChart className="mr-2" />
                        Dashboard Summary
                    </motion.h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Total Rooms */}
                        <motion.div
                            variants={item}
                            whileHover={{ scale: 1.03 }}
                            className="bg-blue-50 p-5 rounded-xl shadow-sm "
                        >
                            <div className="flex items-center mb-3">
                                <div className="bg-blue-50 p-2 rounded-lg mr-3">
                                    <FiHome className="text-blue-600" />
                                </div>
                                <h4 className="font-medium text-gray-700">Total Rooms</h4>
                            </div>
                            <p className="text-3xl font-bold text-gray-800 ml-11">{data.totalRooms}</p>
                        </motion.div>

                        {/* Available Rooms */}
                        <motion.div
                            variants={item}
                            whileHover={{ scale: 1.03 }}
                            className="bg-blue-50 p-5 rounded-xl shadow-sm "
                        >
                            <div className="flex items-center mb-3">
                                <div className="bg-green-100 p-2 rounded-lg mr-3">
                                    <FiPercent className="text-green-600" />
                                </div>
                                <h4 className="font-medium text-gray-700">Available Rooms</h4>
                            </div>
                            <p className="text-3xl font-bold text-gray-800 ml-11">{data.availablePercentage}%</p>
                        </motion.div>

                        {/* Unavailable Rooms */}
                        <motion.div
                            variants={item}
                            whileHover={{ scale: 1.03 }}
                            className="bg-blue-50 p-5 rounded-xl shadow-sm "
                        >
                            <div className="flex items-center mb-3">
                                <div className="bg-amber-100 p-2 rounded-lg mr-3">
                                    <FiPercent className="text-amber-600" />
                                </div>
                                <h4 className="font-medium text-gray-700">Unavailable Rooms</h4>
                            </div>
                            <p className="text-3xl font-bold text-gray-800 ml-11">{data.unavailablePercentage}%</p>
                        </motion.div>

                        {/* Total Users */}
                        <motion.div
                            variants={item}
                            whileHover={{ scale: 1.03 }}
                            className="bg-blue-50 p-5 rounded-xl shadow-sm "
                        >
                            <div className="flex items-center mb-3">
                                <div className="bg-purple-100 p-2 rounded-lg mr-3">
                                    <FiUsers className="text-purple-600" />
                                </div>
                                <h4 className="font-medium text-gray-700">Total Users</h4>
                            </div>
                            <p className="text-3xl font-bold text-gray-800 ml-11">{data.totalUsers}</p>
                        </motion.div>

                        {/* Total Members */}
                        <motion.div
                            variants={item}
                            whileHover={{ scale: 1.03 }}
                            className="bg-blue-50 p-5 rounded-xl shadow-sm "
                        >
                            <div className="flex items-center mb-3">
                                <div className="bg-indigo-100 p-2 rounded-lg mr-3">
                                    <FiUser className="text-indigo-600" />
                                </div>
                                <h4 className="font-medium text-gray-700">Total Members</h4>
                            </div>
                            <p className="text-3xl font-bold text-gray-800 ml-11">{data.totalMembers}</p>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default AdminProfile;