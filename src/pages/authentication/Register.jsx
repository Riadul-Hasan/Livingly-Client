import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import { FcGoogle } from 'react-icons/fc';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiImage } from 'react-icons/fi';
import { AuthContext } from '../../provider/AuthProvider';

const Register = () => {
    const { createUser, updateUser, setUser, googlePopUp, saveUserToDB } = useContext(AuthContext);
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleGoogleSignIn = () => {
        googlePopUp()
            .then((result) => {
                const user = result.user;
                saveUserToDB(user)
                Swal.fire({
                    title: "Welcome!",
                    text: "Registration successful",
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500,
                    background: '#f8fafc',
                });
                navigate("/");
            })
            .catch(error => {
                console.log(error);
            });
    };

    const handleRegister = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError("");

        const form = e.target;
        const formData = new FormData(form);
        const { email, password, name, photoUrl } = Object.fromEntries(formData.entries());

        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            setIsSubmitting(false);
            return;
        }

        if (!/^(?=.*[A-Z]).*$/.test(password)) {
            setError("Password must contain at least one uppercase letter");
            setIsSubmitting(false);
            return;
        }

        if (!/^(?=.*[a-z]).*$/.test(password)) {
            setError("Password must contain at least one lowercase letter");
            setIsSubmitting(false);
            return;
        }

        createUser(email, password)
            .then(result => {
                const user = result.user;
                updateUser({ displayName: name, photoURL: photoUrl })
                    .then(() => {
                        setUser({ ...user, displayName: name, photoURL: photoUrl });
                    })
                    .catch(error => {
                        console.log(error);
                        setUser(user);
                    });

                const userProfile = { name, email, photoURL: photoUrl };
                fetch('https://apartment-server-five.vercel.app/users', {
                    method: "POST",
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(userProfile)
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.inserted || data.updated) {
                            Swal.fire({
                                title: "Welcome!",
                                text: "Your account has been created",
                                icon: "success",
                                showConfirmButton: false,
                                timer: 2000,
                                background: '#f8fafc',
                            });
                            navigate("/");
                        }
                    })
                    .catch(error => {
                        console.error(error);
                        Swal.fire({
                            title: "Error",
                            text: "Failed to save user data",
                            icon: "error",
                            confirmButtonColor: "#7c3aed",
                            background: '#f8fafc'
                        });
                    })
                    .finally(() => {
                        setIsSubmitting(false);
                    });
            })
            .catch(error => {
                console.log(error);
                Swal.fire({
                    title: "Registration Failed",
                    text: error.message || "Please try again",
                    icon: "error",
                    confirmButtonColor: "#7c3aed",
                    background: '#f8fafc'
                });
                setIsSubmitting(false);
            });
    };

    const GeometricShape = ({ shape, color, size, initialX, initialY, rotate, duration, delay }) => {
        const getShape = () => {
            switch (shape) {
                case 'triangle':
                    return (
                        <svg viewBox="0 0 100 100">
                            <polygon points="50 15, 100 100, 0 100" fill={color} fillOpacity="0.1" />
                        </svg>
                    );
                case 'circle':
                    return (
                        <svg viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="45" fill={color} fillOpacity="0.1" />
                        </svg>
                    );
                default:
                    return (
                        <svg viewBox="0 0 100 100">
                            <rect x="5" y="5" width="90" height="90" fill={color} fillOpacity="0.1" />
                        </svg>
                    );
            }
        };

        return (
            <motion.div
                initial={{ x: initialX, y: initialY, rotate: 0, scale: 0.8 }}
                animate={{
                    y: [initialY, initialY - 30, initialY],
                    rotate: rotate,
                    x: [initialX, initialX + (Math.random() * 20 - 10), initialX],
                    scale: [0.8, 1, 0.8]
                }}
                transition={{
                    duration: duration,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                    delay: delay
                }}
                className="absolute pointer-events-none"
                style={{ width: size, height: size }}
            >
                {getShape()}
            </motion.div>
        );
    };

    return (
        <div className="min-h-[calc(100vh-200px)] bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background geometric shapes */}
            {[...Array(8)].map((_, i) => (
                <GeometricShape
                    key={i}
                    shape={['triangle', 'circle', 'square'][i % 3]}
                    color={i % 2 === 0 ? '#7c3aed' : '#8b5cf6'}
                    size={40 + Math.random() * 60}
                    initialX={Math.random() * 100}
                    initialY={Math.random() * 100}
                    rotate={Math.random() * 360}
                    duration={12 + Math.random() * 10}
                    delay={Math.random() * 3}
                />
            ))}

            <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 z-10">
                {/* Left Column - Visual (hidden on mobile) */}
                <motion.div
                    className="hidden lg:flex flex-col justify-center p-6 relative"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-400 opacity-10 rounded-2xl"
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.8 }}
                    />
                    <div className="relative z-10">
                        <motion.h1
                            className="text-4xl font-bold text-gray-800 mb-4"
                            initial={{ y: -10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            Join <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-500">Livingly</span>
                        </motion.h1>
                        <motion.p
                            className="text-lg text-gray-600 mb-6"
                            initial={{ y: -10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            Create your account and discover your perfect home today.
                        </motion.p>
                        <motion.div
                            className="relative h-48"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            <motion.img
                                src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-1.2.1&auto=format&fit=croll&w=500&q=80"
                                alt="Luxury Apartment"
                                className="absolute top-0 left-0 w-48 h-48 object-cover rounded-xl shadow-lg border-4 border-white"
                                initial={{ y: 0, rotate: -3 }}
                                animate={{ y: [0, -5, 0], rotate: [-3, 0, -3] }}
                                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                            />
                        </motion.div>
                    </div>
                </motion.div>

                {/* Right Column - Form */}
                <motion.div
                    className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden border border-white/20 p-6 sm:p-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <motion.div
                        className="h-1.5 bg-gradient-to-r from-indigo-500 to-purple-400 mb-6"
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 1, ease: "easeInOut" }}
                    />

                    <motion.div
                        className="flex flex-col items-center mb-6"
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <motion.div
                            className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center mb-3 shadow-inner border-4 border-white"
                            whileHover={{ rotate: 10 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FiUser className="text-indigo-600 text-xl" />
                        </motion.div>
                        <h2 className="text-2xl font-bold text-gray-800">Create Account</h2>
                    </motion.div>

                    <form onSubmit={handleRegister}>
                        <div className="space-y-4">
                            {/* Name Field */}
                            <motion.div
                                initial={{ x: -10, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.3 }}
                            >
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <div className="relative">
                                    <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                    <input
                                        name="name"
                                        type="text"
                                        required
                                        placeholder="John Doe"
                                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white/70"
                                    />
                                </div>
                            </motion.div>

                            {/* Email Field */}
                            <motion.div
                                initial={{ x: -10, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.4 }}
                            >
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <div className="relative">
                                    <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                    <input
                                        name="email"
                                        type="email"
                                        required
                                        placeholder="your@email.com"
                                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white/70"
                                    />
                                </div>
                            </motion.div>

                            {/* Photo URL Field */}
                            <motion.div
                                initial={{ x: -10, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.5 }}
                            >
                                <label className="block text-sm font-medium text-gray-700 mb-1">Photo URL</label>
                                <div className="relative">
                                    <FiImage className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                    <input
                                        name="photoUrl"
                                        type="text"
                                        required
                                        placeholder="https://example.com/photo.jpg"
                                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white/70"
                                    />
                                </div>
                            </motion.div>

                            {/* Password Field */}
                            <motion.div
                                initial={{ x: -10, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.6 }}
                            >
                                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                                <div className="relative">
                                    <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                    <input
                                        name="password"
                                        type="password"
                                        required
                                        placeholder="••••••••"
                                        className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white/70"
                                    />
                                </div>
                                {error && (
                                    <motion.p
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        className="mt-1 text-sm text-red-500"
                                    >
                                        {error}
                                    </motion.p>
                                )}
                                <p className="mt-1 text-xs text-gray-500">
                                    Password must be at least 6 characters
                                </p>
                            </motion.div>

                            {/* Submit Button */}
                            <motion.button
                                type="submit"
                                className="w-full py-2.5 px-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium rounded-lg shadow flex items-center justify-center relative overflow-hidden group mt-2"
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.98 }}
                                disabled={isSubmitting}
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 }}
                            >
                                <span className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                                <span className="relative z-10 flex items-center">
                                    {isSubmitting ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Creating Account...
                                        </>
                                    ) : (
                                        "Create Account"
                                    )}
                                </span>
                            </motion.button>
                        </div>
                    </form>

                    {/* Divider */}
                    <motion.div
                        className="relative my-5"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                    >
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">
                                Or sign up with
                            </span>
                        </div>
                    </motion.div>

                    {/* Google Sign In */}
                    <motion.button
                        onClick={handleGoogleSignIn}
                        className="w-full flex items-center justify-center px-4 py-2.5 border border-gray-200 rounded-lg shadow text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 relative overflow-hidden group"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={isSubmitting}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9 }}
                    >
                        <span className="absolute inset-0 bg-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                        <span className="relative z-10 flex items-center">
                            <FcGoogle className="h-4 w-4 mr-2" />
                            Sign up with Google
                        </span>
                    </motion.button>

                    {/* Login Link */}
                    <motion.div
                        className="mt-5 text-center text-sm text-gray-600"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.0 }}
                    >
                        Already have an account?{' '}
                        <Link
                            to="/login"
                            className="font-medium text-indigo-600 hover:text-indigo-500 hover:underline"
                        >
                            Log in
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default Register;