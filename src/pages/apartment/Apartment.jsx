import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router";
import ReactPaginate from "react-paginate";
import { toast } from "react-toastify";
import axios from "axios";
import Swal from "sweetalert2";
import { AuthContext } from "../../provider/AuthProvider";
import { motion } from "framer-motion";
import { FaSearch, FaHome, FaMoneyBillWave, FaArrowRight, FaArrowLeft } from "react-icons/fa";

const Apartment = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [apartments, setApartments] = useState([]);
    const [filteredApartments, setFilteredApartments] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 6;

    const [minRent, setMinRent] = useState("");
    const [maxRent, setMaxRent] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                when: "beforeChildren"
            }
        }
    };

    const cardVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        },
        hover: {
            y: -5,
            boxShadow: "0 10px 20px rgba(0,0,0,0.1)"
        }
    };

    const buttonVariants = {
        hover: {
            scale: 1.03,
            transition: {
                duration: 0.2
            }
        },
        tap: {
            scale: 0.98
        }
    };

    // Fetch apartments on mount
    useEffect(() => {
        const fetchApartments = async () => {
            try {
                setIsLoading(true);
                const res = await axios.get("https://apartment-server-five.vercel.app/apartments");
                setApartments(res.data);
                setFilteredApartments(res.data);
                setIsLoading(false);
            } catch (error) {
                console.error(error);
                toast.error("Failed to fetch apartments.");
                setIsLoading(false);
            }
        };
        fetchApartments();
    }, []);

    // Handle pagination
    const handlePageClick = (data) => {
        setCurrentPage(data.selected);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Handle rent range filter
    const handleSearch = () => {
        const min = parseInt(minRent, 10) || 0;
        const max = parseInt(maxRent, 10) || Number.MAX_SAFE_INTEGER;

        if (min > max) {
            toast.error("Minimum rent cannot be greater than maximum rent.");
            return;
        }

        const filtered = apartments.filter(
            (apt) => apt.rent >= min && apt.rent <= max
        );
        setFilteredApartments(filtered);
        setCurrentPage(0);
    };

    // Handle agreement request
    const handleAgreement = async (apartment) => {
        if (!user) {
            toast.info("Please login to request agreement.");
            navigate("/login");
            return;
        }

        const agreementData = {
            username: user.displayName || user.email,
            userEmail: user.email,
            floor: apartment.floor,
            block: apartment.block,
            apartmentNo: apartment.apartmentNo,
            rent: apartment.rent,
            status: "pending"
        };

        try {
            await axios.post("https://apartment-server-five.vercel.app/agreements", agreementData);
            Swal.fire({
                title: "Request Sent!",
                text: "Wait for admin approval.",
                icon: "success",
                confirmButtonColor: "#3085d6",
                background: '#f8fafc',
                backdrop: `
                    rgba(0,0,123,0.4)
                    url("/images/nyan-cat.gif")
                    left top
                    no-repeat
                `
            });
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "You have already applied for an apartment",
                background: '#f8fafc'
            });
        }
    };

    // Pagination logic
    const offset = currentPage * itemsPerPage;
    const currentItems = filteredApartments.slice(offset, offset + itemsPerPage);
    const pageCount = Math.ceil(filteredApartments.length / itemsPerPage);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8"
        >
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-5xl">
                        Find Your Perfect Home
                    </h2>
                    <p className="mt-5 max-w-xl mx-auto text-lg text-gray-500">
                        Browse through our available apartments and book your dream space today.
                    </p>
                </motion.div>

                {/* Rent Filter */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white p-6 rounded-xl shadow-md mb-12"
                >
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                        <div className="relative w-full md:w-auto">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FaMoneyBillWave className="text-gray-400" />
                            </div>
                            <input
                                type="number"
                                placeholder="Min Rent (৳)"
                                value={minRent}
                                onChange={(e) => setMinRent(e.target.value)}
                                className="pl-10 border-2 border-gray-200 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <span className="text-gray-500 hidden md:block">to</span>
                        <div className="relative w-full md:w-auto">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FaMoneyBillWave className="text-gray-400" />
                            </div>
                            <input
                                type="number"
                                placeholder="Max Rent (৳)"
                                value={maxRent}
                                onChange={(e) => setMaxRent(e.target.value)}
                                className="pl-10 border-2 border-gray-200 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <motion.button
                            onClick={handleSearch}
                            whileHover="hover"
                            whileTap="tap"
                            variants={buttonVariants}
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition flex items-center gap-2 w-full md:w-auto justify-center"
                        >
                            <FaSearch />
                            <span>Search</span>
                        </motion.button>
                    </div>
                </motion.div>

                {/* Loading State */}
                {isLoading && (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                    </div>
                )}

                {/* Apartments Grid */}
                {!isLoading && (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="mb-12"
                    >
                        {currentItems.length === 0 ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center py-12 bg-white rounded-xl shadow-sm"
                            >
                                <FaHome className="mx-auto text-5xl text-gray-300 mb-4" />
                                <h3 className="text-2xl font-medium text-gray-700">No apartments found</h3>
                                <p className="mt-2 text-gray-500">Try adjusting your search filters</p>
                            </motion.div>
                        ) : (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {currentItems.map((apartment) => (
                                    <motion.div
                                        key={apartment._id}
                                        variants={cardVariants}
                                        whileHover="hover"
                                        className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100"
                                    >
                                        <div className="relative h-56 overflow-hidden">
                                            <img
                                                src={apartment.image || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"}
                                                alt="Apartment"
                                                className="w-full h-full object-cover transition duration-500 hover:scale-105"
                                            />
                                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                                                <span className="text-white font-bold text-xl">{apartment.rent} $</span>
                                                <span className="text-white/80 block">per month</span>
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h3 className="text-xl font-bold text-gray-900">
                                                        {apartment.block} Block
                                                    </h3>
                                                    <p className="text-gray-600">Floor {apartment.floor}, Apt: {apartment.apartmentNo}</p>
                                                </div>
                                                <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                                                    Available
                                                </span>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4 mb-6">
                                                <div className="flex items-center">
                                                    <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                                                    </svg>
                                                    <span className="text-sm text-gray-600">Floor {apartment.floor}</span>
                                                </div>
                                                <div className="flex items-center">
                                                    <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                                                    </svg>
                                                    <span className="text-sm text-gray-600">{apartment.block} Block</span>
                                                </div>
                                            </div>

                                            <motion.button
                                                onClick={() => handleAgreement(apartment)}
                                                whileHover="hover"
                                                whileTap="tap"
                                                variants={buttonVariants}
                                                className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2"
                                            >
                                                Request Agreement
                                                <FaArrowRight />
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </motion.div>
                )}

                {/* Pagination */}
                {pageCount > 1 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="mt-10 flex justify-center"
                    >
                        <ReactPaginate
                            previousLabel={<FaArrowLeft />}
                            nextLabel={<FaArrowRight />}
                            pageCount={pageCount}
                            onPageChange={handlePageClick}
                            containerClassName="flex items-center space-x-2"
                            pageClassName="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 hover:bg-gray-100"
                            activeClassName="bg-blue-600 text-white border-blue-600"
                            previousClassName="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 hover:bg-gray-100"
                            nextClassName="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 hover:bg-gray-100"
                            disabledClassName="opacity-50 cursor-not-allowed hover:bg-transparent"
                            breakLabel="..."
                            breakClassName="px-2"
                            marginPagesDisplayed={1}
                            pageRangeDisplayed={3}
                        />
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};

export default Apartment;