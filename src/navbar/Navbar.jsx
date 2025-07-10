import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import { AuthContext } from '../provider/AuthProvider';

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
        <nav className="bg-base-300 shadow-sm sticky py-2 top-0 z-50 border-b border-gray-100">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo and website name */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="flex items-center space-x-2">
                            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold text-xl">
                                LN
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                                LuxuryNest
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:ml-6 md:flex md:items-center md:space-x-8">
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                `px-1 pt-1 border-b-2 text-sm font-medium transition-colors duration-200 ${isActive
                                    ? 'border-blue-500 text-gray-900'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`
                            }
                        >
                            Home
                        </NavLink>
                        <NavLink
                            to="/apartment"
                            className={({ isActive }) =>
                                `px-1 pt-1 border-b-2 text-sm font-medium transition-colors duration-200 ${isActive
                                    ? 'border-blue-500 text-gray-900'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`
                            }
                        >
                            Apartment
                        </NavLink>

                        {/* User dropdown */}
                        {user ? (
                            <div className="ml-4 relative">
                                <div className="dropdown dropdown-end">
                                    <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                                        <div className="w-10 rounded-full ring-2 ring-blue-500 ring-offset-2">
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
                                            <div className="text-xs text-gray-500">Welcome back!</div>
                                        </li>
                                        <li>
                                            <NavLink
                                                to="/dashboard"
                                                className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                                </svg>
                                                Dashboard
                                            </NavLink>
                                        </li>
                                        <li>
                                            <button
                                                onClick={handleLogout}
                                                className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors w-full text-left"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                                </svg>
                                                Logout
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        ) : (
                            <NavLink
                                to="/login"
                                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
                            >
                                Login
                            </NavLink>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        {user && (
                            <div className="dropdown dropdown-end mr-2">
                                <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                                    <div className="w-10 rounded-full ring-2 ring-blue-500">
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
                                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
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
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            <span className="sr-only">Open main menu</span>
                            {mobileMenuOpen ? (
                                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu (show/hide based on menu state) */}
            <div className={`md:hidden ${mobileMenuOpen ? 'block' : 'hidden'}`}>
                <div className="pt-2 pb-3 space-y-1 px-2">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${isActive
                                ? 'border-blue-500 text-blue-700 bg-blue-50'
                                : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-gray-300'
                            }`
                        }
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/apartment"
                        className={({ isActive }) =>
                            `block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${isActive
                                ? 'border-blue-500 text-blue-700 bg-blue-50'
                                : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50 hover:border-gray-300'
                            }`
                        }
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Apartment
                    </NavLink>
                </div>
                {!user && (
                    <div className="px-4 pt-2 pb-3 space-y-1">
                        <NavLink
                            to="/login"
                            className="block w-full text-center px-4 py-2 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Login
                        </NavLink>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;