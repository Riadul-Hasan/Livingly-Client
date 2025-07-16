import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import { AuthContext } from '../provider/AuthProvider';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHome, FiLogIn, FiLogOut, FiMenu, FiX, FiUser, FiSettings } from 'react-icons/fi';

const Navbar = () => {
    const { user, logOut } = React.useContext(AuthContext);
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logOut()
            .then(() => {
                Swal.fire({
                    icon: "success",
                    title: "Logged Out Successfully",
                    showConfirmButton: false,
                    timer: 1500,
                    background: '#f8fafc',
                });
                navigate("/login");
                setMobileMenuOpen(false);
            })
            .catch(error => {
                console.log(error);
            });
    };

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo and website name - Updated with perfect positioning */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="flex items-center space-x-2">
                            <motion.div
                                className="flex items-center justify-center w-10 h-10"
                                whileHover={{ scale: 1.05 }}
                            >
                                <img
                                    src="https://i.ibb.co/Q7pGRKJd/logo1.png"
                                    alt="Livingly Logo"
                                    className="h-full w-full object-contain"
                                />
                            </motion.div>
                            <motion.span
                                className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
                                whileHover={{ scale: 1.02 }}
                            >
                                Livingly
                            </motion.span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:ml-6 md:flex md:items-center md:space-x-8">
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                `px-1 pt-1 text-sm font-medium transition-colors duration-200 ${isActive
                                    ? 'text-indigo-600'
                                    : 'text-gray-500 hover:text-gray-900'
                                }`
                            }
                        >
                            <div className="flex items-center">
                                <FiHome className="mr-2" />
                                Home
                            </div>
                        </NavLink>
                        <NavLink
                            to="/apartment"
                            className={({ isActive }) =>
                                `px-1 pt-1 text-sm font-medium transition-colors duration-200 ${isActive
                                    ? 'text-indigo-600'
                                    : 'text-gray-500 hover:text-gray-900'
                                }`
                            }
                        >
                            Apartments
                        </NavLink>

                        {/* User dropdown */}
                        {user ? (
                            <div className="ml-4 relative">
                                <div className="dropdown dropdown-end">
                                    <motion.label
                                        tabIndex={0}
                                        whileHover={{ scale: 1.05 }}
                                        className="btn btn-ghost btn-circle avatar"
                                    >
                                        <div className="w-10 rounded-full ring-2 ring-indigo-500 ring-offset-2">
                                            <img
                                                src={user.photoURL || 'https://i.pravatar.cc/300'}
                                                alt="Profile"
                                                referrerPolicy="no-referrer"
                                                className="object-cover"
                                            />
                                        </div>
                                    </motion.label>
                                    <ul tabIndex={0} className="mt-3 p-2 shadow-lg menu menu-sm dropdown-content bg-white rounded-box w-52 border border-gray-100">
                                        <li className="px-4 py-3 border-b border-gray-100">
                                            <div className="font-medium text-gray-900 truncate">{user.displayName || 'User'}</div>
                                            <div className="text-xs text-gray-500">Welcome back!</div>
                                        </li>
                                        <li>
                                            <NavLink
                                                to="/dashboard"
                                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg transition-colors"
                                            >
                                                <FiUser className="mr-2" />
                                                Dashboard
                                            </NavLink>
                                        </li>
                                        <li>
                                            <button
                                                onClick={handleLogout}
                                                className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors w-full text-left"
                                            >
                                                <FiLogOut className="mr-2" />
                                                Logout
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        ) : (
                            <motion.div whileHover={{ scale: 1.05 }}>
                                <NavLink
                                    to="/login"
                                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200"
                                >
                                    <FiLogIn className="mr-2" />
                                    Login
                                </NavLink>
                            </motion.div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        {user && (
                            <div className="dropdown dropdown-end mr-2">
                                <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                                    <div className="w-10 rounded-full ring-2 ring-indigo-500">
                                        <img
                                            src={user.photoURL || 'https://i.pravatar.cc/300'}
                                            alt="Profile"
                                            referrerPolicy="no-referrer"
                                            className="object-cover"
                                        />
                                    </div>
                                </label>
                                <ul tabIndex={0} className="mt-3 p-2 shadow-lg menu menu-sm dropdown-content bg-white rounded-box w-52 border border-gray-100">
                                    <li className="px-4 py-3 border-b border-gray-100">
                                        <div className="font-medium text-gray-900 truncate">{user.displayName || 'User'}</div>
                                    </li>
                                    <li>
                                        <NavLink
                                            to="/dashboard"
                                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 rounded-lg transition-colors"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            Dashboard
                                        </NavLink>
                                    </li>
                                    <li>
                                        <button
                                            onClick={handleLogout}
                                            className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors w-full text-left"
                                        >
                                            Logout
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        )}
                        <button
                            type="button"
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            <span className="sr-only">Open main menu</span>
                            {mobileMenuOpen ? (
                                <FiX className="h-6 w-6" />
                            ) : (
                                <FiMenu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden overflow-hidden"
                    >
                        <div className="pt-2 pb-3 space-y-1 px-2 bg-white">
                            <NavLink
                                to="/"
                                className={({ isActive }) =>
                                    `block pl-3 pr-4 py-3 border-l-4 text-base font-medium ${isActive
                                        ? 'border-indigo-500 text-indigo-700 bg-indigo-50'
                                        : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                                    }`
                                }
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <div className="flex items-center">
                                    <FiHome className="mr-3" />
                                    Home
                                </div>
                            </NavLink>
                            <NavLink
                                to="/apartment"
                                className={({ isActive }) =>
                                    `block pl-3 pr-4 py-3 border-l-4 text-base font-medium ${isActive
                                        ? 'border-indigo-500 text-indigo-700 bg-indigo-50'
                                        : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                                    }`
                                }
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Apartments
                            </NavLink>
                        </div>
                        {!user && (
                            <div className="px-4 pt-2 pb-4 space-y-1 bg-gray-50">
                                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                    <NavLink
                                        to="/login"
                                        className="block w-full text-center px-4 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        <div className="flex items-center justify-center">
                                            <FiLogIn className="mr-2" />
                                            Login
                                        </div>
                                    </NavLink>
                                </motion.div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;