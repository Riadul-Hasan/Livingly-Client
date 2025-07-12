import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const fetchCoupons = async () => {
    const res = await fetch("http://localhost:3000/coupons");
    return res.json();
};

const addCoupon = async (coupon) => {
    const res = await fetch("http://localhost:3000/coupons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(coupon),
    });
    return res.json();
};

const ManageCoupons = () => {
    const queryClient = useQueryClient();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        code: "",
        discount: "",
        description: "",
    });

    const { data: coupons = [], isLoading } = useQuery({
        queryKey: ["coupons"],
        queryFn: fetchCoupons,
    });

    const addMutation = useMutation({
        mutationFn: addCoupon,
        onSuccess: () => {
            setIsModalOpen(false);
            setFormData({ code: "", discount: "", description: "" });
            queryClient.invalidateQueries({ queryKey: ["coupons"] });
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const { code, discount, description } = formData;
        if (!code || !discount || !description) {
            alert("Please fill all fields.");
            return;
        }
        addMutation.mutate({
            code,
            discount: parseFloat(discount),
            description,
            createdAt: new Date(),
        });
    };

    return (
        <div className="max-w-4xl mx-auto p-4">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold">Manage Coupons</h2>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500 transition"
                >
                    Add Coupon
                </button>
            </div>

            {isLoading ? (
                <p className="text-gray-600">Loading coupons...</p>
            ) : coupons.length === 0 ? (
                <p className="text-gray-600">No coupons available.</p>
            ) : (
                <div className="overflow-x-auto bg-white shadow rounded">
                    <table className="min-w-full">
                        <thead className="bg-indigo-600 text-white">
                            <tr>
                                <th className="text-left px-4 py-2">Code</th>
                                <th className="text-left px-4 py-2">Discount %</th>
                                <th className="text-left px-4 py-2">Description</th>
                                <th className="text-left px-4 py-2">Created At</th>
                            </tr>
                        </thead>
                        <tbody>
                            {coupons.map((coupon) => (
                                <tr key={coupon._id} className="border-b hover:bg-gray-50">
                                    <td className="px-4 py-2">{coupon.code}</td>
                                    <td className="px-4 py-2">{coupon.discount}%</td>
                                    <td className="px-4 py-2">{coupon.description}</td>
                                    <td className="px-4 py-2">
                                        {coupon.createdAt ? new Date(coupon.createdAt).toLocaleDateString() : "N/A"}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* DaisyUI Modal */}
            {isModalOpen && (
                <>
                    <input type="checkbox" id="add-coupon-modal" className="modal-toggle" checked readOnly />
                    <div className="modal modal-bottom sm:modal-middle">
                        <div className="modal-box">
                            <h3 className="font-bold text-lg mb-4">Add New Coupon</h3>
                            <form onSubmit={handleSubmit} className="space-y-3">
                                <input
                                    type="text"
                                    placeholder="Coupon Code"
                                    className="input input-bordered w-full"
                                    value={formData.code}
                                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                                />
                                <input
                                    type="number"
                                    placeholder="Discount Percentage"
                                    className="input input-bordered w-full"
                                    value={formData.discount}
                                    onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                                />
                                <input
                                    type="text"
                                    placeholder="Description"
                                    className="input input-bordered w-full"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                                <div className="modal-action">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="btn"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className={`btn btn-primary ${addMutation.isPending ? "loading" : ""}`}
                                    >
                                        {addMutation.isPending ? "Adding..." : "Submit"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default ManageCoupons;
