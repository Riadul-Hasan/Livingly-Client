import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router";
import ReactPaginate from "react-paginate";
import { toast } from "react-toastify";
import axios from "axios";

import { AuthContext } from "../../provider/AuthProvider";
import Swal from "sweetalert2";

const Apartment = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [apartments, setApartments] = useState([]);
    const [filteredApartments, setFilteredApartments] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 6;

    const [minRent, setMinRent] = useState("");
    const [maxRent, setMaxRent] = useState("");

    // 👉 Fetch all apartments
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get("http://localhost:3000/apartments");
                setApartments(res.data);
                setFilteredApartments(res.data);
            } catch (error) {
                toast.error("Failed to fetch apartments");
            }
        };

        fetchData();
    }, []);

    // 👉 Handle pagination
    const handlePageClick = (data) => {
        setCurrentPage(data.selected);
    };

    // 👉 Filter apartments by rent range
    const handleSearch = () => {
        const min = parseInt(minRent, 10);
        const max = parseInt(maxRent, 10);

        if (!min || !max || min > max) {
            toast.error("Please enter a valid rent range.");
            return;
        }

        const filtered = apartments.filter(
            (apt) => apt.rent >= min && apt.rent <= max
        );
        setFilteredApartments(filtered);
        setCurrentPage(0);
    };

    // 👉 Handle agreement request
    const handleAgreement = async (apartment) => {
        if (!user) {
            navigate("/login");
            return;
        }

        const agreementData = {
            username: user.displayName,
            userEmail: user.email,
            floor: apartment.floor,
            block: apartment.block,
            apartmentNo: apartment.apartmentNo,
            rent: apartment.rent,
            status: "pending"
        };

        try {
            const res = await axios.post("http://localhost:3000/agreements", agreementData);
            Swal.fire({
                title: "Request Done! Wait for admin approval",
                icon: "success",
                draggable: true
            });
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Already applied!",

            });
        }
    };

    // Pagination logic
    const offset = currentPage * itemsPerPage;
    const currentItems = filteredApartments.slice(offset, offset + itemsPerPage);
    const pageCount = Math.ceil(filteredApartments.length / itemsPerPage);

    return (
        <div className="p-6 max-w-screen-xl mx-auto">
            <h2 className="text-3xl font-bold mb-4 text-center text-gray-800">Available Apartments</h2>

            {/* Rent Range Filter */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
                <input
                    type="number"
                    placeholder="Min Rent"
                    value={minRent}
                    onChange={(e) => setMinRent(e.target.value)}
                    className="border px-4 py-2 rounded w-40"
                />
                <input
                    type="number"
                    placeholder="Max Rent"
                    value={maxRent}
                    onChange={(e) => setMaxRent(e.target.value)}
                    className="border px-4 py-2 rounded w-40"
                />
                <button
                    onClick={handleSearch}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Search
                </button>
            </div>

            {/* Apartment Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentItems.map((apartment) => (
                    <div
                        key={apartment._id}
                        className="shadow-md border border-gray-200 rounded-xl overflow-hidden transition-transform hover:scale-[1.01]"
                    >
                        <img
                            src={apartment.image}
                            alt="Apartment"
                            className="w-full h-48 object-cover"
                        />
                        <div className="p-4 space-y-2">
                            <p><strong>Floor:</strong> {apartment.floor}</p>
                            <p><strong>Block:</strong> {apartment.block}</p>
                            <p><strong>Apartment No:</strong> {apartment.apartmentNo}</p>
                            <p><strong>Rent:</strong> {apartment.rent} ৳</p>
                            <button
                                onClick={() => handleAgreement(apartment)}
                                className="mt-2 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
                            >
                                Request Agreement
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            {pageCount > 1 && (
                <div className="mt-10 flex justify-center">
                    <ReactPaginate
                        previousLabel="← Prev"
                        nextLabel="Next →"
                        pageCount={pageCount}
                        onPageChange={handlePageClick}
                        containerClassName="flex space-x-2"
                        pageClassName="px-3 py-1 border rounded"
                        activeClassName="bg-blue-500 text-white"
                        disabledClassName="opacity-50"
                    />
                </div>
            )}
        </div>
    );
};

export default Apartment;
