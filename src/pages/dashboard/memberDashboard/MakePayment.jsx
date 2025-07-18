import { useContext, useState } from "react";
import { AuthContext } from "../../../provider/AuthProvider";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import {
    FiDollarSign, FiCalendar, FiHome, FiMail, FiCreditCard, FiUser
} from "react-icons/fi";

const fetchAgreement = async (email, token) => {
    const res = await fetch(`https://apartment-server-five.vercel.app/agreements/user/${email}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    if (!res.ok) throw new Error('Failed to fetch agreement');
    return res.json();
};

const MakePayment = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [month, setMonth] = useState("");

    const { data: agreement, isLoading, isError, error, refetch } = useQuery({
        queryKey: ["agreement", user?.email],
        queryFn: async () => {
            const token = await user.accessToken;
            return fetchAgreement(user.email, token);
        },
        enabled: !!user?.email,
        retry: 2,
    });

    const handlePay = () => {
        if (!month) {
            alert("Please select the month you want to pay rent for.");
            return;
        }

        navigate("/dashboard/payment-checkout", {
            state: {
                email: user.email,
                name: user.displayName,
                floor: agreement?.floor,
                block: agreement?.block,
                apartmentNo: agreement?.apartmentNo,
                rent: agreement?.rent,
                month,
            },
        });

        // Reset month input after navigating so another payment can be made
        setMonth("");
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-screen">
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
                className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-sm text-center"
            >
                <div className="text-red-500 text-5xl mb-4">⚠️</div>
                <h3 className="text-xl font-semibold text-gray-600">Error Loading Agreement</h3>
                <p className="text-gray-500 mt-2">{error.message}</p>
            </motion.div>
        );
    }

    if (!agreement) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-sm text-center"
            >
                <div className="text-gray-400 text-5xl mb-4">📄</div>
                <h3 className="text-xl font-semibold text-gray-600">No Agreement Found</h3>
                <p className="text-gray-500 mt-2">You don't have any active rental agreement for payment.</p>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-3xl mx-auto p-4 md:p-6"
        >
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-blue-500 p-6 text-white">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                        <div className="mb-4 md:mb-0">
                            <h1 className="text-2xl font-bold flex items-center">
                                <FiCreditCard className="mr-3" />
                                Make Payment
                            </h1>
                            <p className="text-blue-100 mt-1">Complete your rent payment securely</p>
                        </div>
                        <div className="flex items-center">
                            <div className="bg-white/20 p-3 rounded-full mr-3">
                                <FiDollarSign className="text-xl" />
                            </div>
                            <span className="font-medium">৳{agreement.rent.toLocaleString()}</span>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="p-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Tenant Info */}
                        <motion.div
                            whileHover={{ y: -2 }}
                            className="bg-gray-50 p-5 rounded-lg border border-gray-200"
                        >
                            <div className="flex items-center mb-4">
                                <div className="bg-indigo-100 p-2 rounded-lg mr-3">
                                    <FiUser className="text-indigo-600" />
                                </div>
                                <h2 className="font-semibold text-gray-700">Tenant Information</h2>
                            </div>
                            <div className="ml-11 space-y-2">
                                <div className="flex items-center text-gray-600">
                                    <FiMail className="mr-2 text-gray-400" />
                                    <span>{user.email}</span>
                                </div>
                                {user.displayName && (
                                    <div className="flex items-center text-gray-600">
                                        <FiUser className="mr-2 text-gray-400" />
                                        <span>{user.displayName}</span>
                                    </div>
                                )}
                            </div>
                        </motion.div>

                        {/* Property Info */}
                        <motion.div
                            whileHover={{ y: -2 }}
                            className="bg-gray-50 p-5 rounded-lg border border-gray-200"
                        >
                            <div className="flex items-center mb-4">
                                <div className="bg-blue-100 p-2 rounded-lg mr-3">
                                    <FiHome className="text-blue-600" />
                                </div>
                                <h2 className="font-semibold text-gray-700">Property Details</h2>
                            </div>
                            <div className="ml-11 grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-gray-500">Floor</p>
                                    <p className="font-medium">{agreement.floor}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Block</p>
                                    <p className="font-medium">{agreement.block}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Apartment</p>
                                    <p className="font-medium">{agreement.apartmentNo}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Rent</p>
                                    <p className="font-medium">৳{agreement.rent.toLocaleString()}</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Payment Form */}
                        <motion.div
                            whileHover={{ y: -2 }}
                            className="md:col-span-2 bg-gray-50 p-5 rounded-lg border border-gray-200"
                        >
                            <div className="flex items-center mb-4">
                                <div className="bg-green-100 p-2 rounded-lg mr-3">
                                    <FiCalendar className="text-green-600" />
                                </div>
                                <h2 className="font-semibold text-gray-700">Payment Details</h2>
                            </div>
                            <div className="ml-11 space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Select Payment Month
                                    </label>
                                    <div className="relative">
                                        <FiCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                        <input
                                            type="month"
                                            value={month}
                                            onChange={(e) => setMonth(e.target.value)}
                                            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                                            required
                                        />
                                    </div>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={handlePay}
                                    className="w-full bg-gradient-to-r from-indigo-600 to-blue-500 text-white py-3 px-4 rounded-lg font-medium shadow-md hover:shadow-lg transition-all flex items-center justify-center"
                                >
                                    <FiCreditCard className="mr-2" />
                                    Proceed to Payment
                                </motion.button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default MakePayment;
