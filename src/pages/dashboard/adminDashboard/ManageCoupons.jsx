import React, { useEffect, useState, useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../../../provider/AuthProvider";
import { motion, AnimatePresence } from "framer-motion";
import { FiTag, FiPercent, FiToggleLeft, FiToggleRight, FiLoader, FiPlus, FiEdit2 } from "react-icons/fi";

const ManageCoupon = () => {
    const { user } = useContext(AuthContext);
    const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchCoupons = async () => {
        if (!user) return;
        setLoading(true);
        try {
            const token = await user.accessToken;
            const res = await fetch("https://apartment-server-five.vercel.app/coupons", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            if (!res.ok) throw new Error("Failed to fetch coupons");
            const data = await res.json();
            setCoupons(data);
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: error.message,
                background: '#f8fafc',
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCoupons();
    }, [user]);

    const toggleCouponAvailability = async (coupon) => {
        const { _id, isActive } = coupon;

        const result = await Swal.fire({
            title: isActive
                ? "Deactivate Coupon?"
                : "Activate Coupon?",
            text: isActive
                ? "This coupon will no longer be usable."
                : "This coupon will become available for use.",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: isActive ? "Deactivate" : "Activate",
            background: '#f8fafc',
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch(`https://apartment-server-five.vercel.app/coupons/${_id}`, {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${await user.accessToken}`,
                    },
                    body: JSON.stringify({ isActive: !isActive }),
                });

                if (!res.ok) {
                    const errorData = await res.json();
                    throw new Error(errorData.message || "Failed to update coupon status");
                }

                Swal.fire({
                    icon: "success",
                    title: "Success",
                    text: `Coupon has been ${!isActive ? "activated" : "deactivated"}.`,
                    timer: 1500,
                    showConfirmButton: false,
                    background: '#f8fafc',
                });

                fetchCoupons();
            } catch (error) {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: error.message,
                    background: '#f8fafc',
                });
            }
        }
    };

    const handleAddCoupon = async () => {
        const { value: formValues } = await Swal.fire({
            title: 'Create New Coupon',
            html:
                `<div class="text-left mb-4">
                    <label class="block text-gray-700 text-sm font-medium mb-1">Coupon Code</label>
                    <input id="coupon-code" class="swal2-input w-full" placeholder="SUMMER20" required>
                </div>
                <div class="text-left mb-4">
                    <label class="block text-gray-700 text-sm font-medium mb-1">Discount Percentage</label>
                    <input id="discount" class="swal2-input w-full" type="number" min="1" max="100" placeholder="20" required>
                </div>
                <div class="text-left">
                    <label class="block text-gray-700 text-sm font-medium mb-1">Description</label>
                    <textarea id="description" class="swal2-textarea w-full" placeholder="Summer special discount" rows="3"></textarea>
                </div>`,
            focusConfirm: false,
            showCancelButton: true,
            confirmButtonText: 'Create Coupon',
            cancelButtonText: 'Cancel',
            background: '#f8fafc',
            preConfirm: () => {
                return {
                    code: document.getElementById('coupon-code').value.trim(),
                    discount: parseInt(document.getElementById('discount').value),
                    description: document.getElementById('description').value.trim(),
                    isActive: true
                }
            },
            validationMessage: 'Please fill all required fields',
            didOpen: () => {
                document.getElementById('coupon-code').focus();
            }
        });

        if (formValues) {
            try {
                if (!formValues.code || isNaN(formValues.discount)) {
                    throw new Error("Please provide valid coupon code and discount");
                }

                const token = await user.accessToken;
                const res = await fetch("https://apartment-server-five.vercel.app/coupons", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(formValues),
                });

                if (!res.ok) {
                    const errorData = await res.json();
                    throw new Error(errorData.message || "Failed to add coupon");
                }

                Swal.fire({
                    icon: "success",
                    title: "Success!",
                    text: "Coupon created successfully",
                    timer: 1500,
                    showConfirmButton: false,
                    background: '#f8fafc',
                });

                fetchCoupons();
            } catch (error) {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: error.message,
                    background: '#f8fafc',
                });
            }
        }
    };

    if (loading) {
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

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="container mx-auto p-4"
        >
            {/* Background elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
                <div className="absolute right-10 top-1/3 w-64 h-64 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float-medium"></div>
            </div>

            <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold flex items-center">
                                <FiTag className="mr-3" />
                                Coupons Manager
                            </h2>
                            <p className="text-blue-100 mt-1">Manage discount coupons for your platform</p>
                        </div>
                        <div className="flex items-center space-x-3">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleAddCoupon}
                                className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg flex items-center transition-colors"
                            >
                                <FiPlus className="mr-2" />
                                Add Coupon
                            </motion.button>
                            <div className="bg-white/20 p-3 rounded-full">
                                <FiTag className="text-xl" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    {coupons.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="bg-blue-50 p-8 rounded-xl text-center"
                        >
                            <div className="text-indigo-500 text-5xl mb-4">
                                <FiTag className="inline" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-600">No Coupons Found</h3>
                            <p className="text-gray-500 mt-2">Start by adding your first coupon</p>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleAddCoupon}
                                className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center mx-auto transition-colors"
                            >
                                <FiPlus className="mr-2" />
                                Add Coupon
                            </motion.button>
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
                                                <FiTag className="mr-2" />
                                                Code
                                            </div>
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            <div className="flex items-center">
                                                <FiPercent className="mr-2" />
                                                Discount
                                            </div>
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Description
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            <div className="flex items-center">
                                                <FiToggleRight className="mr-2" />
                                                Status
                                            </div>
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-100">
                                    <AnimatePresence>
                                        {coupons.map((coupon) => (
                                            <motion.tr
                                                key={coupon._id}
                                                variants={{
                                                    hidden: { opacity: 0, y: 10 },
                                                    visible: { opacity: 1, y: 0 }
                                                }}
                                                whileHover={{ scale: 1.01 }}
                                                className="hover:bg-gray-50 transition-colors"
                                            >
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {coupon.code}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {coupon.discount ? `${coupon.discount}%` : "-"}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-500">
                                                    {coupon.description || "No description"}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${coupon.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                        {coupon.isActive ? 'Active' : 'Inactive'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                    <motion.button
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        onClick={() => toggleCouponAvailability(coupon)}
                                                        className={`inline-flex items-center px-3 py-1 border border-transparent text-sm leading-5 font-medium rounded-md text-white ${coupon.isActive ? 'bg-red-600 hover:bg-red-500 focus:ring-red-500' : 'bg-green-600 hover:bg-green-500 focus:ring-green-500'} focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors`}
                                                    >
                                                        {coupon.isActive ? (
                                                            <>
                                                                <FiToggleLeft className="mr-1" />
                                                                Deactivate
                                                            </>
                                                        ) : (
                                                            <>
                                                                <FiToggleRight className="mr-1" />
                                                                Activate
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

export default ManageCoupon;