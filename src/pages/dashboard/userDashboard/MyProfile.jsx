import React, { useContext } from "react";
import { AuthContext } from "../../../provider/AuthProvider";

const MyProfile = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-semibold mb-4">My Profile</h2>
            <div className="space-y-4">
                <img src={user?.photoURL} alt="User" className="w-24 h-24 rounded-full" />
                <p><strong>Name:</strong> {user?.displayName}</p>
                <p><strong>Email:</strong> {user?.email}</p>
                <p><strong>Agreement Accepted Date:</strong> none</p>
                <p><strong>Floor:</strong> none</p>
                <p><strong>Block:</strong> none</p>
                <p><strong>Room No:</strong> none</p>
            </div>
        </div>
    );
};

export default MyProfile;
