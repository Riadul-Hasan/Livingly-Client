import React, { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { AuthContext } from "../../../provider/AuthProvider";
import { FiUser, FiMail, FiCalendar, FiHome, FiLayers, FiDollarSign } from "react-icons/fi";

const fetchAgreement = async (email) => {
    const res = await fetch(`https://apartment-server-five.vercel.app/agreements/user/${email}`);
    if (!res.ok) {
        console.error("Failed to fetch agreement:", res.status);
        return null;
    }
    const data = await res.json();
    console.log("Fetched Agreement:", data);
    return data;
};

const MyProfile = () => {
    const { user } = useContext(AuthContext);
    console.log("User in MyProfile:", user);

    const { data: agreement, isLoading } = useQuery({
        queryKey: ["agreement", user?.email],
        queryFn: () => fetchAgreement(user?.email),
        enabled: !!user?.email,
    });

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-50">
                <div className="w-16 h-16 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin" />
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-50">
                <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center animate-pulse">
                    <FiUser className="text-indigo-600 text-2xl" />
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden"
            >
                {/* Profile Header with Gradient */}
                <div className="relative h-40 bg-gradient-to-r from-indigo-500 to-purple-600">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                    <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
                        <motion.img
                            initial={{ scale: 0.95 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.3 }}
                            src={user?.photoURL || "https://via.placeholder.com/150"}
                            alt={user?.displayName || "User"}
                            className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl"
                        />
                    </div>
                </div>

                {/* Profile Content */}
                <div className="pt-20 pb-8 px-6 sm:px-10 text-center">
                    <h2 className="text-3xl font-bold text-gray-800">
                        {user?.displayName || "N/A"}
                    </h2>
                    <p className="text-indigo-600 mt-2 flex items-center justify-center">
                        <FiMail className="mr-2" />
                        {user?.email || "N/A"}
                    </p>
                </div>

                {/* Agreement Information */}
                <div className="px-6 sm:px-10 pb-10">
                    <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center justify-center">
                        <FiHome className="mr-2 text-indigo-500" />
                        Apartment Details
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Agreement Date */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.1 }}
                            className="bg-indigo-50 rounded-xl p-6"
                        >
                            <div className="flex items-center mb-4">
                                <div className="bg-indigo-100 p-3 rounded-lg mr-4">
                                    <FiCalendar className="text-indigo-600 text-xl" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-700">Agreement Date</h4>
                                    <p className="text-sm text-gray-500">When you joined</p>
                                </div>
                            </div>
                            <p className="text-2xl font-bold text-indigo-600">
                                {agreement?.agreementAcceptDate
                                    ? new Date(agreement.agreementAcceptDate).toLocaleDateString()
                                    : "None"}
                            </p>
                        </motion.div>

                        {/* Rent */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.2 }}
                            className="bg-green-50 rounded-xl p-6"
                        >
                            <div className="flex items-center mb-4">
                                <div className="bg-green-100 p-3 rounded-lg mr-4">
                                    <FiDollarSign className="text-green-600 text-xl" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-700">Monthly Rent</h4>
                                    <p className="text-sm text-gray-500">Payment amount</p>
                                </div>
                            </div>
                            <p className="text-2xl font-bold text-green-600">
                                {agreement?.rent ? `৳ ${agreement.rent}` : "None"}
                            </p>
                        </motion.div>

                        {/* Apartment Details */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.3 }}
                            className="bg-blue-50 rounded-xl p-6 md:col-span-2"
                        >
                            <div className="flex items-center mb-4">
                                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                                    <FiLayers className="text-blue-600 text-xl" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-700">Apartment Information</h4>
                                    <p className="text-sm text-gray-500">Your living space details</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <p className="text-sm text-gray-500">Block</p>
                                    <p className="font-semibold">{agreement?.block ?? "None"}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Floor</p>
                                    <p className="font-semibold">{agreement?.floor ?? "None"}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Room No</p>
                                    <p className="font-semibold">{agreement?.apartmentNo ?? "None"}</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default MyProfile;