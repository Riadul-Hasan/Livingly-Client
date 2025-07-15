import { useQuery } from "@tanstack/react-query";
import { useContext } from "react";
import { AuthContext } from "../../../provider/AuthProvider";

const MyProfile = () => {
    const { user } = useContext(AuthContext);

    const fetchProfile = async () => {
        if (!user) throw new Error("User not authenticated");

        const token = await user.getIdToken();

        const res = await fetch(`http://localhost:3000/users/${user.email}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        if (!res.ok) {
            throw new Error("Failed to fetch profile");
        }
        return res.json();
    };

    const fetchAgreement = async () => {
        if (!user) throw new Error("User not authenticated");

        const token = await user.getIdToken();

        const res = await fetch(`http://localhost:3000/agreements/user/${user.email}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        if (!res.ok) {
            throw new Error("Failed to fetch agreement");
        }
        return res.json();
    };

    const { data: profile, isLoading: loadingProfile } = useQuery({
        queryKey: ["profile", user?.email],
        queryFn: fetchProfile,
        enabled: !!user?.email,
    });

    const { data: agreement, isLoading: loadingAgreement } = useQuery({
        queryKey: ["agreement", user?.email],
        queryFn: fetchAgreement,
        enabled: !!user?.email,
    });

    if (loadingProfile || loadingAgreement) {
        return <p className="text-center text-gray-500">Loading profile...</p>;
    }

    if (!profile || !profile.email) {
        return <p className="text-center text-gray-500">No profile found.</p>;
    }

    return (
        <div className="max-w-xl mx-auto p-4">
            <div className="bg-white shadow rounded-lg p-6">
                <div className="flex flex-col items-center">
                    <img
                        src={profile.photoURL || "https://via.placeholder.com/150"}
                        alt={profile.name}
                        className="w-32 h-32 rounded-full object-cover border-4 border-indigo-500"
                    />
                    <h2 className="text-2xl font-semibold mt-4">{profile.name || "N/A"}</h2>
                    <p className="text-gray-600">{profile.email}</p>
                </div>

                <div className="mt-6">
                    <h3 className="text-lg font-semibold mb-2 text-indigo-600">Agreement Information</h3>
                    <table className="table w-full">
                        <tbody>
                            <tr>
                                <td className="font-semibold">Agreement Accept Date:</td>
                                <td>
                                    {agreement?.status === "checked"
                                        ? new Date(agreement?.date).toLocaleDateString()
                                        : "N/A"}
                                </td>
                            </tr>
                            <tr>
                                <td className="font-semibold">Floor No:</td>
                                <td>{agreement?.floor || "N/A"}</td>
                            </tr>
                            <tr>
                                <td className="font-semibold">Block Name:</td>
                                <td>{agreement?.block || "N/A"}</td>
                            </tr>
                            <tr>
                                <td className="font-semibold">Room No:</td>
                                <td>{agreement?.apartmentNo || "N/A"}</td>
                            </tr>
                            <tr>
                                <td className="font-semibold">Rent:</td>
                                <td>৳ {agreement?.rent || "N/A"}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MyProfile;
