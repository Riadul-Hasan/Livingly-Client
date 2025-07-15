import React, { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { AuthContext } from "../../../provider/AuthProvider";

const fetchAdminSummary = async (user) => {
    if (!user) throw new Error("User not authenticated");

    const token = await user.getIdToken();

    const { data } = await axios.get("http://localhost:3000/admin/summary", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return data;
};

const AdminProfile = () => {
    const { user } = useContext(AuthContext);

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["adminSummary", user?.email],
        queryFn: () => fetchAdminSummary(user),
        enabled: !!user, // ensure user exists before fetching
    });

    if (isLoading) return <p className="text-center mt-10">Loading admin summary...</p>;
    if (isError) {
        console.error(error);
        return <p className="text-center mt-10 text-red-500">Failed to load admin summary.</p>;
    }

    return (
        <div className="max-w-xl mx-auto bg-white shadow rounded p-6 mt-8">
            <h2 className="text-2xl font-bold mb-4 text-center">Admin Profile</h2>
            <div className="flex flex-col items-center mb-6">
                <img
                    src={user?.photoURL || "https://via.placeholder.com/120"}
                    alt="Admin"
                    className="w-28 h-28 rounded-full object-cover mb-2"
                />
                <p className="text-lg font-semibold">{user?.displayName || "Admin"}</p>
                <p className="text-gray-600">{user?.email}</p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-gray-50 p-3 rounded shadow">
                    <p className="text-3xl font-bold">{data.totalRooms}</p>
                    <p className="text-gray-600 text-sm">Total Rooms</p>
                </div>
                <div className="bg-gray-50 p-3 rounded shadow">
                    <p className="text-3xl font-bold">{data.availablePercentage}%</p>
                    <p className="text-gray-600 text-sm">Available Rooms</p>
                </div>
                <div className="bg-gray-50 p-3 rounded shadow">
                    <p className="text-3xl font-bold">{data.unavailablePercentage}%</p>
                    <p className="text-gray-600 text-sm">Unavailable Rooms</p>
                </div>
                <div className="bg-gray-50 p-3 rounded shadow">
                    <p className="text-3xl font-bold">{data.totalUsers}</p>
                    <p className="text-gray-600 text-sm">Total Users</p>
                </div>
                <div className="bg-gray-50 p-3 rounded shadow">
                    <p className="text-3xl font-bold">{data.totalMembers}</p>
                    <p className="text-gray-600 text-sm">Total Members</p>
                </div>
            </div>
        </div>
    );
};

export default AdminProfile;
