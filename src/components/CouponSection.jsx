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
                const response = await fetch("http://localhost:3000/coupons");

                if (!response.ok) {
                    throw new Error(`Failed to fetch: ${response.status}`);
                }

                const data = await response.json();

                if (!Array.isArray(data)) {
                    throw new Error("API did not return an array");
                }

                setCoupons(data);
                setError(null);
            } catch (err) {
                console.error(err);
                setError(err.message || "Error fetching coupons.");
                setCoupons([]);
            } finally {
                setLoading(false);
            }
        };

        fetchCoupons();
    }, []);

    const container = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } },
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    const couponHover = { scale: 1.02, transition: { duration: 0.3 } };
    const couponTap = { scale: 0.98, transition: { duration: 0.2 } };

    return (
        <section className="container mx-auto px-4 py-12 min-h-screen">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center mb-8"
            >
                <h2 className="text-3xl sm:text-4xl font-bold text-gradient bg-gradient-to-r from-indigo-500 to-purple-600 text-transparent bg-clip-text">
                    Exclusive Coupons & Deals
                </h2>
                <p className="text-gray-600 mt-2">
                    Unlock limited-time discounts for your rentals
                </p>
            </motion.div>

            {loading && (
                <div className="flex justify-center py-12">
                    <div className="animate-spin h-10 w-10 border-4 border-indigo-400 border-t-transparent rounded-full"></div>
                </div>
            )}

            {error && (
                <div className="text-center text-red-500 py-6">
                    <p>{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                        Retry
                    </button>
                </div>
            )}

            {!loading && !error && coupons.length === 0 && (
                <div className="text-center text-gray-500 py-6">
                    <p>No coupons available right now. Please check back later.</p>
                </div>
            )}

            {!loading && !error && coupons.length > 0 && (
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    <AnimatePresence>
                        {coupons.map((coupon) => (
                            <motion.div
                                key={coupon._id || coupon.code}
                                variants={item}
                                whileHover={couponHover}
                                whileTap={couponTap}
                                className="bg-white rounded-xl shadow-md p-6 relative overflow-hidden flex flex-col"
                            >
                                <div className="flex items-center mb-3">
                                    <RiCoupon2Fill className="text-purple-500 text-2xl mr-2" />
                                    <h3 className="font-bold text-lg text-gray-800">
                                        {coupon.code || "COUPON"}
                                    </h3>
                                </div>
                                <p className="text-gray-600 mb-4 flex-grow">
                                    {coupon.description || "Exclusive discount available now."}
                                </p>
                                <div className="flex justify-between items-center text-sm text-gray-700 mb-2">
                                    <div className="flex items-center">
                                        <FaPercentage className="mr-1 text-indigo-500" />
                                        {coupon.discount ? `${coupon.discount}% off` : "Discount available"}
                                    </div>
                                    <div className="flex items-center">
                                        <FaCalendarAlt className="mr-1 text-gray-500" />
                                        {coupon.expiryDate
                                            ? new Date(coupon.expiryDate).toLocaleDateString()
                                            : "No expiry"}
                                    </div>
                                </div>
                                <div className="absolute top-0 right-0 bg-yellow-300 text-xs font-bold px-2 py-1 rounded-bl-xl">
                                    HOT DEAL
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            )}
        </section>
    );
};

export default CouponSection;
