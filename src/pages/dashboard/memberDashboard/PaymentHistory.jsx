import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { FiDollarSign, FiCalendar, FiHome, FiLayers, FiCreditCard, FiCheckCircle, FiXCircle } from "react-icons/fi";

const PaymentHistory = () => {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const auth = getAuth();
        let unsubscribe = () => { };

        const fetchPayments = async (currentUser) => {
            try {
                const token = await currentUser.accessToken;
                const email = currentUser.email;

                const res = await fetch(`https://apartment-server-five.vercel.app/payments?email=${email}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!res.ok) {
                    throw new Error("Failed to fetch payment history");
                }

                const data = await res.json();
                setPayments(data);
            } catch (error) {
                console.error(error);
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "Failed to fetch payment history. Please try again.",
                });
            } finally {
                setLoading(false);
            }
        };

        unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                fetchPayments(currentUser);
            } else {
                setPayments([]);
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, []);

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
            className="p-4 container py-20 mx-auto"
        >
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="mb-8 text-center"
            >
                <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center">
                    <FiCreditCard className="mr-3 text-indigo-600" />
                    My Payment History
                </h2>
                <p className="text-gray-500">View all your past rent payments</p>
            </motion.div>

            {payments.length === 0 ? (
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white p-8 rounded-xl shadow-sm text-center"
                >
                    <div className="text-gray-400 text-5xl mb-4">📄</div>
                    <h3 className="text-xl font-semibold text-gray-600">No Payment Records Found</h3>
                    <p className="text-gray-500 mt-2">You haven't made any payments yet.</p>
                </motion.div>
            ) : (
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100"
                >
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gradient-to-r from-indigo-50 to-blue-50">
                                <tr>
                                    {[
                                        { name: "#", width: "w-12" },
                                        { name: "Month", icon: <FiCalendar className="mr-1" /> },
                                        { name: "Amount", icon: <FiDollarSign className="mr-1" /> },
                                        { name: "Discount" },
                                        { name: "Coupon" },
                                        { name: "Floor", icon: <FiLayers className="mr-1" /> },
                                        { name: "Block", icon: <FiHome className="mr-1" /> },
                                        { name: "Apartment", icon: <FiHome className="mr-1" /> },
                                        { name: "Date", icon: <FiCalendar className="mr-1" /> },
                                        { name: "Status" }
                                    ].map((header, idx) => (
                                        <motion.th
                                            key={idx}
                                            variants={item}
                                            className={`px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase ${header.width || ""}`}
                                        >
                                            <div className="flex items-center">
                                                {header.icon}
                                                {header.name}
                                            </div>
                                        </motion.th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-100">
                                <AnimatePresence>
                                    {payments.map((payment, index) => (
                                        <motion.tr
                                            key={payment._id}
                                            variants={item}
                                            whileHover={{ scale: 1.01 }}
                                            className="hover:bg-gray-50 transition-colors"
                                        >
                                            <td className="px-4 py-4 text-sm font-medium text-gray-700">
                                                {index + 1}
                                            </td>
                                            <td className="px-4 py-4 text-sm text-gray-600">
                                                {payment.month}
                                            </td>
                                            <td className="px-4 py-4 text-sm font-semibold text-gray-800">
                                                $ {payment.rent}
                                            </td>
                                            <td className="px-4 py-4 text-sm text-gray-600">
                                                {payment.discountPercentage || 0}%
                                            </td>
                                            <td className="px-4 py-4 text-sm text-gray-600">
                                                {payment.couponCode || "N/A"}
                                            </td>
                                            <td className="px-4 py-4 text-sm text-gray-600">
                                                {payment.floor}
                                            </td>
                                            <td className="px-4 py-4 text-sm text-gray-600">
                                                {payment.block}
                                            </td>
                                            <td className="px-4 py-4 text-sm text-gray-600">
                                                {payment.apartmentNo}
                                            </td>
                                            <td className="px-4 py-4 text-sm text-gray-600">
                                                {new Date(payment.paymentDate).toLocaleDateString()}
                                            </td>
                                            <td className="px-4 py-4">
                                                <motion.span
                                                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${payment.status === "paid"
                                                        ? "bg-green-100 text-green-800"
                                                        : "bg-red-100 text-red-800"
                                                        }`}
                                                    whileHover={{ scale: 1.05 }}
                                                >
                                                    {payment.status === "paid" ? (
                                                        <FiCheckCircle className="mr-1" />
                                                    ) : (
                                                        <FiXCircle className="mr-1" />
                                                    )}
                                                    {payment.status}
                                                </motion.span>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            )}
        </motion.div>
    );
};

export default PaymentHistory;