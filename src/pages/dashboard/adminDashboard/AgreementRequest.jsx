import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { useContext } from "react";
import { AuthContext } from "../../../provider/AuthProvider";
import { motion, AnimatePresence } from "framer-motion";
import {
    FiFileText,
    FiUser,
    FiMail,
    FiHome,
    FiLayers,
    FiDollarSign,
    FiCalendar,
    FiCheckCircle,
    FiXCircle,
    FiClock,
    FiLoader
} from "react-icons/fi";

const fetchAgreements = async (user) => {
    if (!user) throw new Error("User not authenticated");

    const token = await user.accessToken;

    const res = await fetch("https://apartment-server-five.vercel.app/agreements", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        throw new Error("Failed to fetch agreements");
    }

    return res.json();
};

const AgreementRequest = () => {
    const { user } = useContext(AuthContext);
    const queryClient = useQueryClient();

    const { data: agreements = [], isLoading, isError } = useQuery({
        queryKey: ["agreements"],
        queryFn: () => fetchAgreements(user),
        enabled: !!user,
    });

    const acceptMutation = useMutation({
        mutationFn: async (id) => {
            const res = await fetch(`https://apartment-server-five.vercel.app/agreements/accept/${id}`, {
                method: "PATCH",
            });
            return res.json();
        },
        onSuccess: () => {
            Swal.fire({
                icon: "success",
                title: "Accepted",
                text: "Agreement accepted and user role updated.",
                timer: 1500,
                showConfirmButton: false,
                background: '#f8fafc',
            });
            queryClient.invalidateQueries({ queryKey: ["agreements"] });
        },
    });

    const rejectMutation = useMutation({
        mutationFn: async (id) => {
            const res = await fetch(`https://apartment-server-five.vercel.app/agreements/reject/${id}`, {
                method: "PATCH",
            });
            return res.json();
        },
        onSuccess: () => {
            Swal.fire({
                icon: "info",
                title: "Rejected",
                text: "Agreement rejected and marked as checked.",
                timer: 1500,
                showConfirmButton: false,
                background: '#f8fafc',
            });
            queryClient.invalidateQueries({ queryKey: ["agreements"] });
        },
    });

    const handleAccept = (id) => {
        Swal.fire({
            title: "Accept Agreement?",
            text: "The user will become a member.",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Yes, Accept",
            background: '#f8fafc',
        }).then((result) => {
            if (result.isConfirmed) {
                acceptMutation.mutate(id);
            }
        });
    };

    const handleReject = (id) => {
        Swal.fire({
            title: "Reject Agreement?",
            text: "The request will be marked checked but the user will remain as is.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, Reject",
            background: '#f8fafc',
        }).then((result) => {
            if (result.isConfirmed) {
                rejectMutation.mutate(id);
            }
        });
    };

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
                <h3 className="text-xl font-semibold text-gray-600">Error Loading Agreements</h3>
                <p className="text-gray-500 mt-2">Failed to fetch agreement requests</p>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="container mx-auto p-4"
        >
            {/* Background elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
                <div className="absolute left-10 top-1/4 w-64 h-64 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float-slow"></div>
                <div className="absolute right-20 top-1/3 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float-medium"></div>
            </div>

            <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold flex items-center">
                                <FiFileText className="mr-3" />
                                Agreement Requests
                            </h2>
                            <p className="text-blue-100 mt-1">Review and manage rental agreement requests</p>
                        </div>
                        <div className="bg-white/20 p-3 rounded-full">
                            <FiFileText className="text-xl" />
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    {agreements.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="bg-blue-50 p-8 rounded-xl text-center"
                        >
                            <div className="text-indigo-500 text-5xl mb-4">
                                <FiFileText className="inline" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-600">No Pending Requests</h3>
                            <p className="text-gray-500 mt-2">There are currently no agreement requests to review.</p>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden: { opacity: 0 },
                                visible: {
                                    opacity: 1,
                                    transition: {
                                        staggerChildren: 0.1
                                    }
                                }
                            }}
                            className="overflow-x-auto"
                        >
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            <div className="flex items-center">
                                                <FiUser className="mr-2" />
                                                Name
                                            </div>
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            <div className="flex items-center">
                                                <FiMail className="mr-2" />
                                                Email
                                            </div>
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            <div className="flex items-center">
                                                <FiLayers className="mr-2" />
                                                Floor
                                            </div>
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            <div className="flex items-center">
                                                <FiHome className="mr-2" />
                                                Block
                                            </div>
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            <div className="flex items-center">
                                                <FiHome className="mr-2" />
                                                Room
                                            </div>
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            <div className="flex items-center">
                                                <FiDollarSign className="mr-2" />
                                                Rent
                                            </div>
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            <div className="flex items-center">
                                                <FiCalendar className="mr-2" />
                                                Request Date
                                            </div>
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-100">
                                    <AnimatePresence>
                                        {agreements.map((agreement) => (
                                            <motion.tr
                                                key={agreement._id}
                                                variants={{
                                                    hidden: { opacity: 0, y: 10 },
                                                    visible: { opacity: 1, y: 0 }
                                                }}
                                                whileHover={{ scale: 1.01 }}
                                                className="hover:bg-gray-50 transition-colors"
                                            >
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                                                            <FiUser className="text-indigo-600" />
                                                        </div>
                                                        <div className="ml-4">
                                                            <div className="text-sm font-medium text-gray-900">
                                                                {agreement.username}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {agreement.userEmail}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {agreement.floor}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {agreement.block}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {agreement.apartmentNo}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    ৳ {agreement.rent}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    <div className="flex items-center">
                                                        <FiClock className="mr-1" />
                                                        {new Date(agreement.date).toLocaleDateString()}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                                    <motion.button
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        onClick={() => handleAccept(agreement._id)}
                                                        disabled={acceptMutation.isPending}
                                                        className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-5 font-medium rounded-md text-white bg-green-600 hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                    >
                                                        {acceptMutation.isPending ? (
                                                            <>
                                                                <FiLoader className="animate-spin mr-1" />
                                                                Accepting...
                                                            </>
                                                        ) : (
                                                            <>
                                                                <FiCheckCircle className="mr-1" />
                                                                Accept
                                                            </>
                                                        )}
                                                    </motion.button>
                                                    <motion.button
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        onClick={() => handleReject(agreement._id)}
                                                        disabled={rejectMutation.isPending}
                                                        className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-5 font-medium rounded-md text-white bg-red-600 hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                    >
                                                        {rejectMutation.isPending ? (
                                                            <>
                                                                <FiLoader className="animate-spin mr-1" />
                                                                Rejecting...
                                                            </>
                                                        ) : (
                                                            <>
                                                                <FiXCircle className="mr-1" />
                                                                Reject
                                                            </>
                                                        )}
                                                    </motion.button>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        </motion.div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default AgreementRequest;