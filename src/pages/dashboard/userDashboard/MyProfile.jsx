import React, { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { AuthContext } from "../../../provider/AuthProvider";

const fetchAgreement = async (email) => {
    const res = await fetch(`http://localhost:3000/agreements/user/${email}`);
    if (!res.ok) {
        console.error("Failed to fetch agreement:", res.status);
        return null;
    }
    const data = await res.json();
    console.log("Fetched Agreement:", data);
    return data;
};

const MyProfile = () => {
    const { user } = useContext(AuthContext);
    console.log("User in MyProfile:", user);

    const { data: agreement, isLoading } = useQuery({
        queryKey: ["agreement", user?.email],
        queryFn: () => fetchAgreement(user?.email),
        enabled: !!user?.email,
    });

    if (!user) {
        return <p className="text-center">Loading user data...</p>;
    }

    if (isLoading) {
        return <p className="text-center">Loading agreement data...</p>;
    }

    return (
        <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow space-y-4">
            <h2 className="text-2xl font-bold text-center text-indigo-600">My Profile</h2>
            <div className="flex flex-col items-center space-y-2">
                <img
                    src={user?.photoURL || "https://via.placeholder.com/150"}
                    alt={user?.displayName || "User"}
                    className="w-28 h-28 rounded-full object-cover border-4 border-indigo-400"
                />
                <p className="text-lg font-semibold">{user?.displayName || "N/A"}</p>
                <p className="text-gray-600">{user?.email || "N/A"}</p>
            </div>

            <div className="mt-4">
                <h3 className="text-lg font-semibold mb-2 text-indigo-500">Agreement & Apartment Info</h3>
                <table className="table w-full">
                    <tbody>
                        <tr>
                            <td className="font-medium">Agreement Accepted Date:</td>
                            <td>
                                {agreement?.agreementAcceptDate
                                    ? new Date(agreement.agreementAcceptDate).toLocaleDateString()
                                    : "none"}
                            </td>
                        </tr>
                        <tr>
                            <td className="font-medium">Floor:</td>
                            <td>{agreement?.floor ?? "none"}</td>
                        </tr>
                        <tr>
                            <td className="font-medium">Block:</td>
                            <td>{agreement?.block ?? "none"}</td>
                        </tr>
                        <tr>
                            <td className="font-medium">Room No:</td>
                            <td>{agreement?.apartmentNo ?? "none"}</td>
                        </tr>
                        <tr>
                            <td className="font-medium">Rent:</td>
                            <td>{agreement?.rent ? `৳ ${agreement.rent}` : "none"}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyProfile;
