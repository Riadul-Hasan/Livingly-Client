import { useQuery } from "@tanstack/react-query";
import { useContext } from "react";
import { AuthContext } from "../../../provider/AuthProvider";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiCalendar, FiHome, FiLayers, FiDollarSign } from "react-icons/fi";

const MyMemberProfile = () => {
    const { user } = useContext(AuthContext);

    const fetchProfile = async () => {
        if (!user) throw new Error("User not authenticated");

        try {
            const token = await user.accessToken; // force refresh to ensure token validity

            const res = await fetch(`https://apartment-server-five.vercel.app/users/${user.email}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                const errorData = await res.json().catch(() => ({}));
                console.error("Failed to fetch profile", res.status, errorData);
                throw new Error(`Failed to fetch profile: ${res.status} ${errorData.message || ""}`);
            }

            return res.json();
        } catch (error) {
            console.error("Profile fetch error:", error);
            throw error;
        }
    };

    const fetchAgreement = async () => {
        if (!user) throw new Error("User not authenticated");

        try {
            const token = await user.getIdToken(true);

            const res = await fetch(`https://apartment-server-five.vercel.app/agreements/user/${user.email}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                const errorData = await res.json().catch(() => ({}));
                console.error("Failed to fetch agreement", res.status, errorData);
                throw new Error(`Failed to fetch agreement: ${res.status} ${errorData.message || ""}`);
            }

            return res.json();
        } catch (error) {
            console.error("Agreement fetch error:", error);
            throw error;
        }
    };

    const {
        data: profile,
        isLoading: loadingProfile,
        isError: isErrorProfile,
        error: errorProfile,
    } = useQuery({
        queryKey: ["profile", user?.email],
        queryFn: fetchProfile,
        enabled: !!user?.email,
        retry: false,
    });

    const {
        data: agreement,
        isLoading: loadingAgreement,
        isError: isErrorAgreement,
        error: errorAgreement,
    } = useQuery({
        queryKey: ["agreement", user?.email],
        queryFn: fetchAgreement,
        enabled: !!user?.email,
        retry: false,
    });

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5
            }
        }
    };

    // Loading state
    if (loadingProfile || loadingAgreement) {
        return (
            <div className="flex justify-center items-center h-64">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full"
                />
            </div>
        );
    }

    // Error state
    if (isErrorProfile || isErrorAgreement) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md mx-auto p-6 bg-red-50 rounded-lg shadow-sm"
            >
                <div className="text-center">
                    <div className="text-red-500 text-5xl mb-4">⚠️</div>
                    <h3 className="text-xl font-semibold text-red-600 mb-2">Error Loading Profile</h3>
                    <p className="text-red-500">{errorProfile?.message || errorAgreement?.message}</p>
                </div>
            </motion.div>
        );
    }

    // No profile state
    if (!profile || !profile.email) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm text-center"
            >
                <div className="text-gray-400 text-5xl mb-4">👤</div>
                <h3 className="text-xl font-semibold text-gray-600">No Profile Found</h3>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="max-w-4xl mx-auto p-4"
        >
            <motion.div
                variants={itemVariants}
                className="bg-gradient-to-br from-indigo-50 to-blue-50 shadow-xl rounded-2xl overflow-hidden"
            >
                {/* Profile Header */}
                <div className="relative bg-gradient-to-r from-indigo-500 to-blue-600 p-6 text-white">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10">
                        <div className="pattern-dots pattern-blue-500 pattern-bg-transparent pattern-size-6 pattern-opacity-100 w-full h-full" />
                    </div>

                    <motion.div
                        whileHover={{ scale: 1.03 }}
                        className="flex flex-col items-center relative z-10"
                    >
                        <motion.img
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 200 }}
                            src={profile.photoURL || "https://via.placeholder.com/150"}
                            alt={profile.name}
                            referrerPolicy="no-referrer"
                            className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                        />
                        <motion.h2
                            whileHover={{ scale: 1.02 }}
                            className="text-2xl font-bold mt-4 text-center"
                        >
                            {profile.name || "N/A"}
                        </motion.h2>
                        <div className="flex items-center mt-2 text-blue-100">
                            <FiMail className="mr-2" />
                            <p>{profile.email}</p>
                        </div>
                    </motion.div>
                </div>

                {/* Agreement Information */}
                <motion.div
                    variants={itemVariants}
                    className="p-6"
                >
                    <motion.h3
                        whileHover={{ x: 5 }}
                        className="text-xl font-semibold mb-4 text-indigo-700 flex items-center"
                    >
                        <FiHome className="mr-2" />
                        Residence Information
                    </motion.h3>

                    <motion.div
                        variants={containerVariants}
                        className="grid md:grid-cols-2 gap-4"
                    >
                        {/* Agreement Status */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                            className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-indigo-400"
                        >
                            <div className="flex items-center text-gray-600 mb-1">
                                <FiCalendar className="mr-2" />
                                <span className="font-medium">Agreement Date</span>
                            </div>
                            <p className="text-lg font-semibold">
                                {agreement?.status === "checked"
                                    ? new Date(agreement?.date).toLocaleDateString()
                                    : "N/A"}
                            </p>
                        </motion.div>

                        {/* Floor */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                            className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-400"
                        >
                            <div className="flex items-center text-gray-600 mb-1">
                                <FiLayers className="mr-2" />
                                <span className="font-medium">Floor No</span>
                            </div>
                            <p className="text-lg font-semibold">{agreement?.floor || "N/A"}</p>
                        </motion.div>

                        {/* Block */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                            className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-purple-400"
                        >
                            <div className="flex items-center text-gray-600 mb-1">
                                <FiHome className="mr-2" />
                                <span className="font-medium">Block Name</span>
                            </div>
                            <p className="text-lg font-semibold">{agreement?.block || "N/A"}</p>
                        </motion.div>

                        {/* Room */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                            className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-green-400"
                        >
                            <div className="flex items-center text-gray-600 mb-1">
                                <FiUser className="mr-2" />
                                <span className="font-medium">Room No</span>
                            </div>
                            <p className="text-lg font-semibold">{agreement?.apartmentNo || "N/A"}</p>
                        </motion.div>

                        {/* Rent */}
                        <motion.div
                            variants={itemVariants}
                            whileHover={{ scale: 1.02 }}
                            className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-yellow-400 md:col-span-2"
                        >
                            <div className="flex items-center text-gray-600 mb-1">
                                <FiDollarSign className="mr-2" />
                                <span className="font-medium">Monthly Rent</span>
                            </div>
                            <p className="text-2xl font-bold text-indigo-600">
                                ৳ {agreement?.rent ? agreement.rent.toLocaleString() : "N/A"}
                            </p>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

export default MyMemberProfile;