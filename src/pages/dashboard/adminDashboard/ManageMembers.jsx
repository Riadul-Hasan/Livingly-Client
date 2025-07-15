import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { useContext } from "react";
import { AuthContext } from "../../../provider/AuthProvider";

const fetchMembers = async (token) => {
    const res = await fetch("http://localhost:3000/users", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    if (!res.ok) throw new Error("Failed to fetch members");
    const data = await res.json();
    return data.filter(user => user.role === "member");
};

const updateRole = async ({ id, role }) => {
    const res = await fetch(`http://localhost:3000/users/${id}`, {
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
    const { user } = useContext(AuthContext);

    const { data: members = [], isLoading, error } = useQuery({
        queryKey: ["members"],
        queryFn: () => user?.getIdToken().then(token => fetchMembers(token)),
        enabled: !!user,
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
            });
        },
        onError: (error) => {
            Swal.fire("Error", error.message, "error");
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
        }).then((result) => {
            if (result.isConfirmed) {
                removeMember({ id });
            }
        });
    };

    if (error) return <p className="text-red-500 text-center mt-4">{error.message}</p>;

    return (
        <div className="max-w-4xl mx-auto p-4">
            <h2 className="text-2xl font-semibold mb-4">Manage Members</h2>

            {isLoading ? (
                <p className="text-gray-600">Loading members...</p>
            ) : members.length === 0 ? (
                <p className="text-gray-600">No members available.</p>
            ) : (
                <div className="overflow-x-auto bg-white shadow rounded">
                    <table className="min-w-full">
                        <thead className="bg-indigo-600 text-white">
                            <tr>
                                <th className="text-left px-4 py-2">Name</th>
                                <th className="text-left px-4 py-2">Email</th>
                                <th className="text-left px-4 py-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {members.map(member => (
                                <tr key={member._id} className="border-b hover:bg-gray-50">
                                    <td className="px-4 py-2">{member.name || "N/A"}</td>
                                    <td className="px-4 py-2">{member.email}</td>
                                    <td className="px-4 py-2">
                                        <button
                                            onClick={() => handleRemove(member._id)}
                                            disabled={removing}
                                            className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-500 transition disabled:opacity-50"
                                        >
                                            {removing ? "Removing..." : "Remove"}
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

export default ManageMembers;
