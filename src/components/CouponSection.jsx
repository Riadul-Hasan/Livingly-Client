import React, { useEffect, useState, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPercentage } from "react-icons/fa";
import { RiCoupon2Fill } from "react-icons/ri";
import { AuthContext } from "../provider/AuthProvider";

const CouponSection = () => {
    const { user } = useContext(AuthContext);
    const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Same fetch logic as before
    useEffect(() => {
        const fetchCoupons = async () => {
            if (!user) {
                setError("Please login to view coupons");
                setLoading(false);
                return;
            }

            try {
                const token = await user.accessToken;
                const response = await fetch("https://apartment-server-five.vercel.app/coupons", {
                    headers: { Authorization: `Bearer ${token}` },
                });

                if (!response.ok) throw new Error(`Failed to fetch: ${response.status}`);

                const data = await response.json();
                setCoupons(Array.isArray(data) ? data : []);
                setError(null);
            } catch (err) {
                console.error(err);
                setError(err.message || "Error fetching coupons");
                setCoupons([]);
            } finally {
                setLoading(false);
            }
        };

        fetchCoupons();
    }, [user]);

    // Animation variants
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        },
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 10
            }
        },
    };

    return (
        <section className="py-16 bg-blue-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 ">
                {/* Header */}
                <div className="text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-4xl font-bold text-blue-900 mb-4"
                    >
                        Resident Benefits
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-blue-600 max-w-2xl mx-auto text-lg"
                    >
                        Exclusive savings for our valued residents
                    </motion.p>
                </div>

                {/* Content States */}
                {loading && (
                    <div className="flex justify-center gap-4 py-12 flex-wrap">
                        {[...Array(3)].map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="h-48 w-80 bg-white rounded-lg shadow-sm border border-blue-100"
                            >
                                <div className="h-4 bg-blue-100 rounded w-3/4 mt-6 mx-4"></div>
                                <div className="h-3 bg-blue-50 rounded w-1/2 mt-4 mx-4"></div>
                                <div className="h-8 bg-blue-100 rounded w-24 mt-8 mx-4"></div>
                            </motion.div>
                        ))}
                    </div>
                )}

                {error && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-12 bg-white rounded-xl max-w-md mx-auto p-6 shadow-sm"
                    >
                        <div className="text-blue-500 mb-4">
                            <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <p className="text-blue-800 mb-4">{error}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Refresh
                        </button>
                    </motion.div>
                )}

                {!loading && !error && coupons.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-12 bg-white rounded-xl max-w-md mx-auto p-8 shadow-sm"
                    >
                        <div className="text-blue-400 mb-4">
                            <RiCoupon2Fill className="text-4xl mx-auto" />
                        </div>
                        <h3 className="text-xl font-medium text-blue-900 mb-2">No Current Offers</h3>
                        <p className="text-blue-600">
                            New coupons are added regularly - please check back soon!
                        </p>
                    </motion.div>
                )}

                {/* New Card Layout */}
                {!loading && !error && coupons.length > 0 && (
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="flex flex-wrap justify-center gap-6"
                    >
                        <AnimatePresence>
                            {coupons.map((coupon) => (
                                <motion.div
                                    key={coupon._id || coupon.code}
                                    variants={item}
                                    whileHover={{ y: -5 }}
                                    className="w-80 bg-white rounded-xl shadow-sm border border-blue-100 overflow-hidden"
                                >
                                    <div className="p-6">
                                        <div className="flex items-start mb-4">
                                            <div className="bg-blue-100 p-3 rounded-lg mr-4 text-blue-600">
                                                <RiCoupon2Fill className="text-xl" />
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-semibold text-blue-900">
                                                    {coupon.code || "RESIDENT SPECIAL"}
                                                </h3>
                                                <div className="flex items-center mt-1">
                                                    <FaPercentage className="text-blue-400 mr-1" />
                                                    <span className="text-blue-600 font-medium">
                                                        {coupon.discount}% OFF
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <p className="text-gray-600 mb-6">
                                            {coupon.description || "Special discount for residents"}
                                        </p>

                                        <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors">
                                            Claim Offer
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>
        </section>
    );
};

export default CouponSection;