import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { getAuth, onAuthStateChanged } from "firebase/auth";

const PaymentHistory = () => {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const auth = getAuth();
        let unsubscribe = () => { };

        const fetchPayments = async (currentUser) => {
            try {
                const token = await currentUser.getIdToken();
                const email = currentUser.email;

                const res = await fetch(`http://localhost:3000/payments?email=${email}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!res.ok) {
                    throw new Error("Failed to fetch payment history");
                }

                const data = await res.json();
                setPayments(data);
            } catch (error) {
                console.error(error);
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "Failed to fetch payment history. Please try again.",
                });
            } finally {
                setLoading(false);
            }
        };

        unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                fetchPayments(currentUser);
            } else {
                setPayments([]);
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, []);

    if (loading) {
        return <p className="text-center mt-10">Loading payment history...</p>;
    }

    return (
        <div className="p-4 max-w-6xl mx-auto">
            <h2 className="text-2xl font-semibold mb-4 text-center">My Payment History</h2>
            {payments.length === 0 ? (
                <p className="text-center text-gray-600">No payment records found.</p>
            ) : (
                <div className="overflow-x-auto rounded-xl shadow border">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">#</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Month</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Amount (৳)</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Discount (%)</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Coupon</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Floor</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Block</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Apartment</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {payments.map((payment, index) => (
                                <tr key={payment._id}>
                                    <td className="px-4 py-2">{index + 1}</td>
                                    <td className="px-4 py-2">{payment.month}</td>
                                    <td className="px-4 py-2">৳{payment.rent}</td>
                                    <td className="px-4 py-2">{payment.discountPercentage || 0}%</td>
                                    <td className="px-4 py-2">{payment.couponCode || "N/A"}</td>
                                    <td className="px-4 py-2">{payment.floor}</td>
                                    <td className="px-4 py-2">{payment.block}</td>
                                    <td className="px-4 py-2">{payment.apartmentNo}</td>
                                    <td className="px-4 py-2">
                                        {new Date(payment.paymentDate).toLocaleDateString()}
                                    </td>
                                    <td className="px-4 py-2">
                                        <span
                                            className={`px-2 py-1 rounded-full text-xs font-medium ${payment.status === "paid"
                                                    ? "bg-green-100 text-green-800"
                                                    : "bg-red-100 text-red-800"
                                                }`}
                                        >
                                            {payment.status}
                                        </span>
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

export default PaymentHistory;
