import { useEffect, useState, useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../../../provider/AuthProvider";
import { getAuth } from "firebase/auth";

const PaymentHistory = () => {
    const { user } = useContext(AuthContext);
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPayments = async () => {
            if (!user?.email) return;

            try {
                const auth = getAuth();
                const token = await auth.currentUser.getIdToken();

                const res = await fetch(`http://localhost:3000/payments?email=${user.email}`, {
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

        fetchPayments();
    }, [user]);

    if (loading) {
        return <p className="text-center mt-10">Loading payment history...</p>;
    }

    return (
        <div className="p-4 max-w-6xl mx-auto">
            <h2 className="text-2xl font-semibold mb-4 text-center">My Payment History</h2>

            {payments.length === 0 ? (
                <p className="text-center text-gray-600">No payment records found.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table table-zebra w-full">
                        <thead className="bg-gray-100">
                            <tr>
                                <th>#</th>
                                <th>Month</th>
                                <th>Amount Paid (৳)</th>
                                <th>Discount (%)</th>
                                <th>Coupon Used</th>
                                <th>Floor</th>
                                <th>Block</th>
                                <th>Apartment No</th>
                                <th>Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {payments.map((payment, index) => (
                                <tr key={payment._id}>
                                    <td>{index + 1}</td>
                                    <td>{payment.month}</td>
                                    <td>{payment.rent}</td>
                                    <td>{payment.discountPercentage || 0}%</td>
                                    <td>{payment.couponCode || "N/A"}</td>
                                    <td>{payment.floor}</td>
                                    <td>{payment.block}</td>
                                    <td>{payment.apartmentNo}</td>
                                    <td>{new Date(payment.paymentDate).toLocaleDateString()}</td>
                                    <td>
                                        <span
                                            className={`badge ${payment.status === "paid"
                                                ? "badge-success"
                                                : "badge-error"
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
