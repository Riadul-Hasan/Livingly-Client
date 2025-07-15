import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { useContext } from "react";
import { AuthContext } from "../../../provider/AuthProvider";

// Secure fetchAgreements with token
const fetchAgreements = async (user) => {
    if (!user) throw new Error("User not authenticated");

    const token = await user.getIdToken();

    const res = await fetch("http://localhost:3000/agreements", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        throw new Error("Failed to fetch agreements");
    }

    return res.json();
};

const AgreementRequest = () => {
    const { user } = useContext(AuthContext);
    const queryClient = useQueryClient();

    const { data: agreements = [], isLoading } = useQuery({
        queryKey: ["agreements"],
        queryFn: () => fetchAgreements(user),
        enabled: !!user,
    });

    const acceptMutation = useMutation({
        mutationFn: async (id) => {
            const res = await fetch(`http://localhost:3000/agreements/accept/${id}`, {
                method: "PATCH",
            });
            return res.json();
        },
        onSuccess: () => {
            Swal.fire({
                icon: "success",
                title: "Accepted",
                text: "Agreement accepted and user role updated.",
                timer: 1500,
                showConfirmButton: false,
            });
            queryClient.invalidateQueries({ queryKey: ["agreements"] });
        },
    });

    const rejectMutation = useMutation({
        mutationFn: async (id) => {
            const res = await fetch(`http://localhost:3000/agreements/reject/${id}`, {
                method: "PATCH",
            });
            return res.json();
        },
        onSuccess: () => {
            Swal.fire({
                icon: "info",
                title: "Rejected",
                text: "Agreement rejected and marked as checked.",
                timer: 1500,
                showConfirmButton: false,
            });
            queryClient.invalidateQueries({ queryKey: ["agreements"] });
        },
    });

    const handleAccept = (id) => {
        Swal.fire({
            title: "Accept Agreement?",
            text: "The user will become a member.",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Yes, Accept",
        }).then((result) => {
            if (result.isConfirmed) {
                acceptMutation.mutate(id);
            }
        });
    };

    const handleReject = (id) => {
        Swal.fire({
            title: "Reject Agreement?",
            text: "The request will be marked checked but the user will remain as is.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, Reject",
        }).then((result) => {
            if (result.isConfirmed) {
                rejectMutation.mutate(id);
            }
        });
    };

    return (
        <div className="w-full mx-auto p-4">
            <h2 className="text-2xl font-semibold mb-4">Agreement Requests</h2>

            {isLoading ? (
                <p className="text-gray-600">Loading agreement requests...</p>
            ) : agreements.length === 0 ? (
                <p className="text-gray-600">No agreement requests available.</p>
            ) : (
                <div className="overflow-x-auto bg-white shadow rounded">
                    <table className="min-w-full">
                        <thead className="bg-indigo-600 text-white">
                            <tr>
                                <th className="text-left px-4 py-2">Name</th>
                                <th className="text-left px-4 py-2">Email</th>
                                <th className="text-left px-4 py-2">Floor No</th>
                                <th className="text-left px-4 py-2">Block Name</th>
                                <th className="text-left px-4 py-2">Room No</th>
                                <th className="text-left px-4 py-2">Rent</th>
                                <th className="text-left px-4 py-2">Request Date</th>
                                <th className="text-left px-4 py-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {agreements.map((agreement) => (
                                <tr key={agreement._id} className="border-b hover:bg-gray-50">
                                    <td className="px-4 py-2">{agreement.username}</td>
                                    <td className="px-4 py-2">{agreement.userEmail}</td>
                                    <td className="px-4 py-2">{agreement.floor}</td>
                                    <td className="px-4 py-2">{agreement.block}</td>
                                    <td className="px-4 py-2">{agreement.apartmentNo}</td>
                                    <td className="px-4 py-2">৳ {agreement.rent}</td>
                                    <td className="px-4 py-2">
                                        {new Date(agreement.requestDate).toLocaleDateString()}
                                    </td>
                                    <td className="px-4 py-2 space-x-2">
                                        <button
                                            onClick={() => handleAccept(agreement._id)}
                                            disabled={acceptMutation.isPending}
                                            className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-500 transition disabled:opacity-50"
                                        >
                                            Accept
                                        </button>
                                        <button
                                            onClick={() => handleReject(agreement._id)}
                                            disabled={rejectMutation.isPending}
                                            className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-500 transition disabled:opacity-50"
                                        >
                                            Reject
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AgreementRequest;
