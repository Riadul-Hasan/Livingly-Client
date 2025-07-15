import React, { useEffect, useState, useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../../../provider/AuthProvider";

const CouponsManager = () => {
    const { user } = useContext(AuthContext);
    const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fetch coupons with token in header
    const fetchCoupons = async () => {
        if (!user) return;
        setLoading(true);
        try {
            const token = await user.getIdToken();
            const res = await fetch("http://localhost:3000/coupons", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            if (!res.ok) throw new Error("Failed to fetch coupons");
            const data = await res.json();
            setCoupons(data);
        } catch (error) {
            Swal.fire("Error", error.message, "error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCoupons();
    }, [user]);

    // Toggle coupon availability without token
    const toggleCouponAvailability = async (coupon) => {
        const { _id, isActive } = coupon;

        const result = await Swal.fire({
            title: isActive
                ? "Are you sure you want to deactivate this coupon?"
                : "Are you sure you want to activate this coupon?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: isActive ? "Deactivate" : "Activate",
            cancelButtonText: "Cancel",
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch(`http://localhost:3000/coupons/${_id}`, {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ isActive: !isActive }),
                });

                if (!res.ok) {
                    const errorData = await res.json();
                    throw new Error(errorData.message || "Failed to update coupon status");
                }

                Swal.fire(
                    "Success",
                    `Coupon has been ${!isActive ? "activated" : "deactivated"}.`,
                    "success"
                );

                // Refresh coupons list
                fetchCoupons();
            } catch (error) {
                Swal.fire("Error", error.message, "error");
            }
        }
    };

    return (
        <div>
            <h2>Coupons List</h2>
            {loading ? (
                <p>Loading coupons...</p>
            ) : coupons.length === 0 ? (
                <p>No coupons available.</p>
            ) : (
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                        <tr>
                            <th style={{ border: "1px solid black", padding: "8px" }}>Code</th>
                            <th style={{ border: "1px solid black", padding: "8px" }}>Discount</th>
                            <th style={{ border: "1px solid black", padding: "8px" }}>Is Active</th>
                            <th style={{ border: "1px solid black", padding: "8px" }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {coupons.map((coupon) => (
                            <tr key={coupon._id}>
                                <td style={{ border: "1px solid black", padding: "8px" }}>{coupon.code}</td>
                                <td style={{ border: "1px solid black", padding: "8px" }}>
                                    {coupon.discount ? `${coupon.discount}%` : "-"}
                                </td>
                                <td style={{ border: "1px solid black", padding: "8px" }}>
                                    {coupon.isActive ? "Yes" : "No"}
                                </td>
                                <td style={{ border: "1px solid black", padding: "8px" }}>
                                    <button
                                        onClick={() => toggleCouponAvailability(coupon)}
                                        style={{
                                            backgroundColor: coupon.isActive ? "#e74c3c" : "#2ecc71",
                                            color: "white",
                                            border: "none",
                                            padding: "6px 12px",
                                            cursor: "pointer",
                                            borderRadius: "4px",
                                        }}
                                    >
                                        {coupon.isActive ? "Deactivate" : "Activate"}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default CouponsManager;
