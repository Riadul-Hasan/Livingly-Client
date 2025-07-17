import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import { FcGoogle } from 'react-icons/fc';
import { motion, AnimatePresence } from 'framer-motion';
import { FiLogIn, FiMail, FiLock, FiEye, FiEyeOff, FiUser } from 'react-icons/fi';
import { AuthContext } from '../../provider/AuthProvider';

const Login = () => {
    const { signInUser, setUser, googlePopUp, saveUserToDB } = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSignIn = (e) => {
        e.preventDefault();
        setIsLoading(true);
        signInUser(email, password)
            .then(result => {
                setUser(result.user);
                Swal.fire({
                    title: "Welcome back!",
                    text: "Login successful",
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500,
                    background: '#f8fafc',
                });
                navigate("/");
            })
            .catch(error => {
                console.log(error);
                setError("Invalid email or password");
                Swal.fire({
                    title: "Login Failed",
                    text: "Please check your credentials",
                    icon: "error",
                    confirmButtonColor: '#3b82f6',
                    background: '#f8fafc'
                });
            })
            .finally(() => setIsLoading(false));
    };

    const handleGoogleSignIn = () => {
        setIsLoading(true);
        googlePopUp()
            .then(result => {
                const userNow = result.user;
                saveUserToDB(userNow)
                Swal.fire({
                    title: "Welcome!",
                    text: "Google login successful",
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1500,
                    background: '#f8fafc',
                });
                navigate("/");
                setUser(userNow);
            })
            .catch(error => {
                console.log(error);
                setError("Google login failed");
            })
            .finally(() => setIsLoading(false));
    };

    // Floating geometric shapes for background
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
                initial={{
                    x: initialX,
                    y: initialY,
                    rotate: 0,
                    scale: 0.8
                }}
                animate={{
                    y: [initialY, initialY - 50, initialY],
                    rotate: rotate,
                    x: [initialX, initialX + (Math.random() * 40 - 20), initialX],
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
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center p-4 overflow-hidden relative">
            {/* Background geometric shapes */}
            {[...Array(12)].map((_, i) => (
                <GeometricShape
                    key={i}
                    shape={['triangle', 'circle', 'square'][i % 3]}
                    color={i % 2 === 0 ? '#3b82f6' : '#10b981'}
                    size={40 + Math.random() * 80}
                    initialX={Math.random() * 100}
                    initialY={Math.random() * 100}
                    rotate={Math.random() * 360}
                    duration={15 + Math.random() * 15}
                    delay={Math.random() * 5}
                />
            ))}

            {/* Floating bubbles */}
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={`bubble-${i}`}
                    initial={{
                        x: Math.random() * 100,
                        y: Math.random() * 100,
                        scale: 0.5 + Math.random() * 0.5
                    }}
                    animate={{
                        y: [0, -100, -200, -300],
                        x: [0, Math.random() * 40 - 20, Math.random() * 40 - 20, 0],
                        opacity: [0.3, 0.6, 0.3, 0]
                    }}
                    transition={{
                        duration: 15 + Math.random() * 15,
                        repeat: Infinity,
                        repeatDelay: Math.random() * 5,
                        ease: "linear"
                    }}
                    className="absolute rounded-full bg-blue-200 opacity-30"
                    style={{
                        width: 20 + Math.random() * 30,
                        height: 20 + Math.random() * 30,
                    }}
                />
            ))}

            <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 z-10">
                {/* Left Column - Visual */}
                <motion.div
                    className="hidden lg:flex flex-col justify-center p-8 relative overflow-hidden rounded-3xl"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-teal-400 opacity-10 rounded-3xl"></div>
                    <div className="relative z-10">
                        <motion.h1
                            className="text-5xl font-bold text-gray-800 mb-6"
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">Livingly</span>
                        </motion.h1>
                        <motion.p
                            className="text-xl text-gray-600 mb-8"
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            Your perfect home awaits. Sign in to explore our exclusive community.
                        </motion.p>
                        <motion.div
                            className="relative h-64"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.7 }}
                        >
                            <motion.img
                                src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
                                alt="Luxury Apartment"
                                className="absolute top-0 left-0 w-64 h-64 object-cover rounded-2xl shadow-xl border-4 border-white"
                                initial={{ y: 0, rotate: -5 }}
                                animate={{ y: [0, -10, 0], rotate: [-5, 0, -5] }}
                                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                            />
                            <motion.img
                                src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
                                alt="Modern Interior"
                                className="absolute top-16 left-40 w-64 h-64 object-cover rounded-2xl shadow-xl border-4 border-white"
                                initial={{ y: 0, rotate: 5 }}
                                animate={{ y: [0, 10, 0], rotate: [5, 0, 5] }}
                                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                            />
                        </motion.div>
                    </div>
                </motion.div>

                {/* Right Column - Form */}
                <motion.div
                    className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border border-white/20 p-10"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        className="h-2 bg-gradient-to-r from-blue-500 to-teal-400 mb-8"
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                    />

                    <motion.div
                        className="flex flex-col items-center mb-8"
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <motion.div
                            className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4 shadow-inner border-4 border-white"
                            whileHover={{ rotate: 10 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FiUser className="text-blue-600 text-2xl" />
                        </motion.div>
                        <h2 className="text-3xl font-bold text-gray-800">Sign In</h2>
                    </motion.div>

                    <form onSubmit={handleSignIn}>
                        <div className="space-y-5">
                            {/* Email Field */}
                            <motion.div
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.3 }}
                            >
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <div className="relative">
                                    <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="your@email.com"
                                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white/50 backdrop-blur-sm"
                                        required
                                    />
                                </div>
                            </motion.div>

                            {/* Password Field */}
                            <motion.div
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.4 }}
                            >
                                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                                <div className="relative">
                                    <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full pl-10 pr-10 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white/50 backdrop-blur-sm"
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <FiEyeOff /> : <FiEye />}
                                    </button>
                                </div>
                            </motion.div>

                            {/* Forgot Password */}
                            <motion.div
                                className="flex justify-end"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                            >
                                <Link
                                    to="/forget-password"
                                    className="text-sm text-blue-600 hover:text-blue-500 hover:underline"
                                >
                                    Forgot password?
                                </Link>
                            </motion.div>

                            {/* Error Message */}
                            <AnimatePresence>
                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="text-red-500 text-sm p-3 bg-red-50 rounded-lg border border-red-100"
                                    >
                                        {error}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Submit Button */}
                            <motion.button
                                type="submit"
                                className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-teal-500 text-white font-medium rounded-lg shadow-md flex items-center justify-center relative overflow-hidden group"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                disabled={isLoading}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                            >
                                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-teal-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                                <span className="relative z-10 flex items-center">
                                    {isLoading ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Signing In...
                                        </>
                                    ) : (
                                        <>
                                            <FiLogIn className="mr-2" />
                                            Sign In
                                        </>
                                    )}
                                </span>
                            </motion.button>
                        </div>
                    </form>

                    {/* Divider */}
                    <motion.div
                        className="relative my-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7 }}
                    >
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">
                                Or continue with
                            </span>
                        </div>
                    </motion.div>

                    {/* Google Sign In */}
                    <motion.button
                        onClick={handleGoogleSignIn}
                        className="w-full flex items-center justify-center px-4 py-3 border border-gray-200 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 relative overflow-hidden group"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={isLoading}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                    >
                        <span className="absolute inset-0 bg-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                        <span className="relative z-10 flex items-center">
                            <FcGoogle className="h-5 w-5 mr-2" />
                            Sign in with Google
                        </span>
                    </motion.button>

                    {/* Sign Up Link */}
                    <motion.div
                        className="mt-6 text-center text-sm text-gray-600"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                    >
                        Don't have an account?{' '}
                        <Link
                            to="/register"
                            className="font-medium text-blue-600 hover:text-blue-500 hover:underline"
                        >
                            Create account
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;