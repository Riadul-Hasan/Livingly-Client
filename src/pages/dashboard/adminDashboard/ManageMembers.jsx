import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { useContext } from "react";
import { AuthContext } from "../../../provider/AuthProvider";
import { motion, AnimatePresence } from "framer-motion";
import { FiUser, FiMail, FiTrash2, FiLoader, FiUsers } from "react-icons/fi";

const fetchMembers = async (token) => {
    const res = await fetch("https://apartment-server-five.vercel.app/users", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    if (!res.ok) throw new Error("Failed to fetch members");
    const data = await res.json();
    return data.filter(user => user.role === "member");
};

const updateRole = async ({ id, role }) => {
    const res = await fetch(`https://apartment-server-five.vercel.app/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
    });
    if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Failed to update role");
    }
    return res.json();
};

const ManageMembers = () => {
    const queryClient = useQueryClient();
    const { user, loading } = useContext(AuthContext);

    const { data: members = [], isLoading, error } = useQuery({
        queryKey: ["members"],
        queryFn: async () => {
            // const token = await user.getIdToken();
            const token = await user.accessToken;
            return fetchMembers(token);
        },
        enabled: !!user && !loading,
    });

    const { mutate: removeMember, isLoading: removing } = useMutation({
        mutationFn: ({ id }) => updateRole({ id, role: "user" }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["members"] });
            Swal.fire({
                icon: "success",
                title: "Member removed",
                text: "The member has been downgraded to user successfully.",
                timer: 1500,
                showConfirmButton: false,
                background: '#f8fafc',
            });
        },
        onError: (error) => {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: error.message,
                background: '#f8fafc',
            });
        }
    });

    const handleRemove = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "This will remove the member and downgrade to user access.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, remove",
            background: '#f8fafc',
        }).then((result) => {
            if (result.isConfirmed) {
                removeMember({ id });
            }
        });
    };

    if (isLoading) {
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

    if (error) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-md mx-auto p-6 bg-red-50 rounded-xl text-center"
            >
                <div className="text-red-500 text-5xl mb-4">⚠️</div>
                <h3 className="text-xl font-semibold text-gray-600">Error Loading Members</h3>
                <p className="text-gray-500 mt-2">{error.message}</p>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="max-w-6xl mx-auto p-4"
        >
            {/* Background elements */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
                <div className="absolute left-10 top-1/4 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float-slow"></div>
                <div className="absolute right-20 top-1/3 w-80 h-80 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float-medium"></div>
            </div>

            <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold flex items-center">
                                <FiUsers className="mr-3" />
                                Manage Members
                            </h2>
                            <p className="text-blue-100 mt-1">View and manage all members</p>
                        </div>
                        <div className="bg-white/20 p-3 rounded-full">
                            <FiUsers className="text-xl" />
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    {members.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="bg-blue-50 p-8 rounded-xl text-center"
                        >
                            <div className="text-indigo-500 text-5xl mb-4">
                                <FiUsers className="inline" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-600">No Members Found</h3>
                            <p className="text-gray-500 mt-2">There are currently no members to display.</p>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden: { opacity: 0 },
                                visible: {
                                    opacity: 1,
                                    transition: {
                                        staggerChildren: 0.1
                                    }
                                }
                            }}
                            className="overflow-x-auto"
                        >
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            <div className="flex items-center">
                                                <FiUser className="mr-2" />
                                                Name
                                            </div>
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            <div className="flex items-center">
                                                <FiMail className="mr-2" />
                                                Email
                                            </div>
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-100">
                                    <AnimatePresence>
                                        {members.map((member) => (
                                            <motion.tr
                                                key={member._id}
                                                variants={{
                                                    hidden: { opacity: 0, y: 10 },
                                                    visible: { opacity: 1, y: 0 }
                                                }}
                                                whileHover={{ scale: 1.01 }}
                                                className="hover:bg-gray-50 transition-colors"
                                            >
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                                                            <FiUser className="text-indigo-600" />
                                                        </div>
                                                        <div className="ml-4">
                                                            <div className="text-sm font-medium text-gray-900">
                                                                {member.name || "N/A"}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {member.email}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                    <motion.button
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        onClick={() => handleRemove(member._id)}
                                                        disabled={removing}
                                                        className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-5 font-medium rounded-md text-white bg-red-600 hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                    >
                                                        {removing ? (
                                                            <>
                                                                <FiLoader className="animate-spin mr-2" />
                                                                Removing...
                                                            </>
                                                        ) : (
                                                            <>
                                                                <FiTrash2 className="mr-2" />
                                                                Remove
                                                            </>
                                                        )}
                                                    </motion.button>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        </motion.div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default ManageMembers;
