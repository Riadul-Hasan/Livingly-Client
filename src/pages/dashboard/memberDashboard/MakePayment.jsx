import { useContext, useState } from "react";
import { AuthContext } from "../../../provider/AuthProvider";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router";

const fetchAgreement = async (email) => {
    const res = await fetch(`http://localhost:3000/agreements/user/${email}`);
    return res.json();
};

const MakePayment = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [month, setMonth] = useState("");

    const { data: agreement, isLoading } = useQuery({
        queryKey: ["agreement", user?.email],
        queryFn: () => fetchAgreement(user?.email),
        enabled: !!user?.email,
    });

    const handlePay = () => {
        if (!month) {
            alert("Please select the month for which you want to pay rent.");
            return;
        }

        navigate("/dashboard/payment-checkout", {
            state: {
                email: user.email,
                name: user.displayName,
                floor: agreement?.floor,
                block: agreement?.block,
                apartmentNo: agreement?.apartmentNo,
                rent: agreement?.rent,
                month,
            },
        });

    };

    if (isLoading) return <p>Loading...</p>;
    if (!agreement) return <p>No agreement found for payment.</p>;

    return (
        <div className="max-w-md mx-auto p-4 bg-white shadow rounded">
            <h2 className="text-xl font-semibold mb-4">Make Payment</h2>
            <div className="space-y-2">
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Floor:</strong> {agreement.floor}</p>
                <p><strong>Block:</strong> {agreement.block}</p>
                <p><strong>Apartment No:</strong> {agreement.apartmentNo}</p>
                <p><strong>Rent:</strong> ৳{agreement.rent}</p>
                <label className="block mt-2">
                    <span>Select Month:</span>
                    <input
                        type="month"
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                        className="input input-bordered w-full mt-1"
                    />
                </label>
                <button
                    onClick={handlePay}
                    className="btn btn-primary w-full mt-4"
                >
                    Pay
                </button>
            </div>
        </div>
    );
};

export default MakePayment;
