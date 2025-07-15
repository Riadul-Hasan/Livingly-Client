import { useQuery } from "@tanstack/react-query";
import { useContext } from "react";
import { AuthContext } from "../../../provider/AuthProvider";

const MyMemberProfile = () => {
    const { user } = useContext(AuthContext);

    const fetchProfile = async () => {
        if (!user) throw new Error("User not authenticated");

        try {
            const token = await user.getIdToken(true); // force refresh to ensure token validity

            const res = await fetch(`http://localhost:3000/users/${user.email}`, {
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

            const res = await fetch(`http://localhost:3000/agreements/user/${user.email}`, {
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

    if (loadingProfile || loadingAgreement) {
        return <p className="text-center text-gray-500">Loading profile...</p>;
    }

    if (isErrorProfile || isErrorAgreement) {
        return (
            <p className="text-center text-red-500">
                Error loading profile: {errorProfile?.message || errorAgreement?.message}
            </p>
        );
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

export default MyMemberProfile;
