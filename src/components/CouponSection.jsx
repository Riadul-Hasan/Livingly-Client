import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTicketAlt, FaPercentage, FaCalendarAlt } from "react-icons/fa";
import { RiCoupon2Fill } from "react-icons/ri";

const CouponSection = () => {
    const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCoupons = async () => {
            try {
                console.log("Starting to fetch coupons..."); // Debug log
                const response = await fetch("http://localhost:3000/coupons");

                console.log("Response received:", response); // Debug log

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                console.log("Data received:", data); // Debug log

                if (!Array.isArray(data)) {
                    throw new Error("Received data is not an array");
                }

                setCoupons(data);
                setError(null);
            } catch (err) {
                console.error("Error fetching coupons:", err);
                setError(err.message);
                setCoupons([]); // Ensure coupons is empty array on error
            } finally {
                setLoading(false);
            }
        };

        fetchCoupons();
    }, []);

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
        show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const couponHover = {
        scale: 1.03,
        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        transition: { duration: 0.3, ease: "easeOut" }
    };

    const couponTap = {
        scale: 0.98,
        transition: { duration: 0.2 }
    };

    // Debug information
    console.log("Current state:", { loading, error, coupons }); // Debug log

    return (
        <section className="container mx-auto py-16 px-4 min-h-screen">
            {/* Debug overlay - remove in production */}
            {process.env.NODE_ENV === 'development' && (
                <div className="fixed bottom-4 left-4 bg-black bg-opacity-80 text-white p-3 rounded-lg text-xs z-50">
                    <div>Loading: {loading.toString()}</div>
                    <div>Error: {error || 'null'}</div>
                    <div>Coupons count: {coupons.length}</div>
                </div>
            )}

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center mb-12"
            >
                <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">
                    Exclusive Coupons & Deals
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Unlock amazing discounts with these limited-time offers
                </p>
            </motion.div>

            {loading ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-12"
                >
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="h-12 w-12 rounded-full border-4 border-indigo-500 border-t-transparent mb-4"
                    />
                    <motion.p
                        animate={{ opacity: [0.6, 1, 0.6] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="text-gray-600"
                    >
                        Loading amazing deals...
                    </motion.p>
                </motion.div>
            ) : error ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center bg-gradient-to-br from-red-50 to-pink-50 p-6 rounded-xl shadow-sm max-w-md mx-auto"
                >
                    <div className="text-red-500 text-5xl mb-4">⚠️</div>
                    <h3 className="text-xl font-semibold text-red-600 mb-2">Oops! Something went wrong</h3>
                    <p className="text-red-500 mb-4">{error}</p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => window.location.reload()}
                        className="px-6 py-2 bg-gradient-to-r from-red-400 to-pink-500 text-white rounded-full shadow-md hover:shadow-lg transition-all"
                    >
                        Try Again
                    </motion.button>
                </motion.div>
            ) : coupons.length > 0 ? (
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence>
                        {coupons.map((coupon) => (
                            <motion.div
                                key={coupon._id || coupon.code}
                                variants={item}
                                whileHover={couponHover}
                                whileTap={couponTap}
                                className="relative overflow-hidden rounded-2xl shadow-xl bg-white"
                            >
                                {/* Coupon Ribbon */}
                                <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-8 transform rotate-45 translate-x-8 translate-y-4 bg-yellow-400 flex items-center justify-center">
                                        <span className="text-xs font-bold text-gray-900">HOT DEAL</span>
                                    </div>
                                </div>

                                {/* Coupon Content */}
                                <div className="p-6 flex flex-col h-full">
                                    <div className="flex items-center mb-4">
                                        <RiCoupon2Fill className="text-3xl text-purple-500 mr-3" />
                                        <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">
                                            {coupon.code || 'COUPON'}
                                        </h3>
                                    </div>

                                    <p className="text-gray-600 mb-5 flex-grow">
                                        {coupon.description || 'Special discount offer'}
                                    </p>

                                    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg mb-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <FaPercentage className="text-indigo-500 mr-2" />
                                                <span className="font-bold text-indigo-600">Discount:</span>
                                            </div>
                                            <span className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">
                                                {coupon.discount || '10'}%
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center text-sm text-gray-500">
                                        <FaCalendarAlt className="mr-2" />
                                        <span>
                                            Expires: {coupon.expiryDate ?
                                                new Date(coupon.expiryDate).toLocaleDateString() :
                                                'No expiration'}
                                        </span>
                                    </div>
                                </div>

                                {/* Coupon Cutout Effect */}
                                <div className="absolute bottom-0 left-0 right-0 h-6 flex justify-between px-4">
                                    {[...Array(10)].map((_, i) => (
                                        <div key={i} className="w-6 h-6 rounded-full bg-gray-100 -mb-3 border-4 border-white" />
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            ) : (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center bg-gradient-to-br from-gray-50 to-blue-50 p-8 rounded-2xl shadow-inner max-w-2xl mx-auto"
                >
                    <div className="text-6xl mb-4">😕</div>
                    <h3 className="text-2xl font-semibold text-gray-700 mb-2">No Coupons Available</h3>
                    <p className="text-gray-500 mb-6">We don't have any active coupons right now, but check back soon!</p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-6 py-3 bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700 rounded-full shadow-sm font-medium"
                    >
                        Notify Me When Available
                    </motion.button>
                </motion.div>
            )}
        </section>
    );
};

export default CouponSection;