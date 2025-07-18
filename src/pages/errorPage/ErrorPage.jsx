import React from 'react';
import { IoWarningOutline } from 'react-icons/io5';
import { Link } from 'react-router';
import { motion } from 'framer-motion';

const ErrorPage = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className='bg-gradient-to-br from-gray-50 to-blue-50 flex justify-center items-center min-h-screen p-4'
        >
            <div className="max-w-md w-full">
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
                >
                    {/* Header */}
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-center">
                        <motion.h2
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 200 }}
                            className="text-2xl font-bold text-white"
                        >
                            Oops! Page Not Found
                        </motion.h2>
                    </div>

                    {/* Body */}
                    <div className="p-8 text-center">
                        <motion.div
                            animate={{
                                rotate: [0, 10, -10, 0],
                                scale: [1, 1.1, 1]
                            }}
                            transition={{
                                repeat: Infinity,
                                repeatType: "mirror",
                                duration: 2
                            }}
                            className="mb-6 inline-block"
                        >
                            <IoWarningOutline size={80} className="text-red-500" />
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="text-gray-700 text-lg mb-2 font-medium"
                        >
                            We couldn't find what you're looking for
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-gray-500 mb-6"
                        >
                            The page may have been moved or doesn't exist
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            <Link
                                to="/"
                                className="inline-block px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:from-indigo-600 hover:to-purple-600"
                            >
                                Return to Homepage
                            </Link>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Footer Note */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="text-center text-gray-400 text-sm mt-6"
                >
                    Need help? Contact our support team
                </motion.p>
            </div>
        </motion.div>
    );
};

export default ErrorPage;