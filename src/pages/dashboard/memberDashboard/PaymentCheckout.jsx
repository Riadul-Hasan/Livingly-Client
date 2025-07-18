import { useLocation, useNavigate } from "react-router";
import { useState, useEffect, useContext } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
    Elements,
    CardElement,
    useElements,
    useStripe,
} from "@stripe/react-stripe-js";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import {
    FiUser,
    FiMail,
    FiHome,
    FiLayers,
    FiCalendar,
    FiCreditCard,
    FiTag,
    FiDollarSign,
} from "react-icons/fi";
import { AuthContext } from "../../../provider/AuthProvider";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const PaymentForm = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const paymentData = location.state;
    const { user } = useContext(AuthContext);

    const stripe = useStripe();
    const elements = useElements();

    const [couponCode, setCouponCode] = useState("");
    const [discountedRent, setDiscountedRent] = useState(paymentData?.rent ?? 0);
    const [discountPercentage, setDiscountPercentage] = useState(0);
    const [applyingCoupon, setApplyingCoupon] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [clientSecret, setClientSecret] = useState("");

    useEffect(() => {
        if (!paymentData) {
            Swal.fire({
                icon: "error",
                title: "Missing Payment Data",
                text: "No payment data provided. Redirecting...",
                timer: 2000,
                showConfirmButton: false,
            });
            navigate("/");
            return;
        }
        const createPaymentIntent = async () => {
            try {
                const res = await fetch("https://apartment-server-five.vercel.app/create-payment-intent", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ amount: discountedRent * 100 }),
                });
                const data = await res.json();
                if (data.clientSecret) {
                    setClientSecret(data.clientSecret);
                } else {
                    Swal.fire({
                        icon: "error",
                        title: "Payment Initialization Failed",
                        text: "Failed to generate payment intent.",
                    });
                }
            } catch (error) {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: "Failed to initialize payment. Please try again.",
                });
            }
        };
        createPaymentIntent();
    }, [discountedRent, paymentData, navigate]);

    const handleApplyCoupon = async () => {
        if (!couponCode.trim()) {
            Swal.fire({
                icon: "warning",
                title: "Empty Coupon",
                text: "Please enter a coupon code before applying.",
            });
            return;
        }
        setApplyingCoupon(true);
        try {
            const res = await fetch(`https://apartment-server-five.vercel.app/coupons/verify/${couponCode}`);
            const data = await res.json();
            if (data.valid && data.coupon.isActive) {
                const discount = data.coupon.discount;
                const discountAmount = (paymentData.rent * discount) / 100;
                const newRent = paymentData.rent - discountAmount;
                setDiscountPercentage(discount);
                setDiscountedRent(newRent);
                Swal.fire({
                    icon: "success",
                    title: "Coupon Applied",
                    text: `A ${discount}% discount has been applied.`,
                });
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Invalid Coupon",
                    text: "Please enter a valid coupon code.",
                });
            }
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Failed to verify coupon. Please try again.",
            });
        }
        setApplyingCoupon(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements || !clientSecret) {
            Swal.fire({
                icon: "error",
                title: "Stripe Not Ready",
                text: "Stripe is not initialized yet. Please wait and try again.",
            });
            return;
        }

        setProcessing(true);

        const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: elements.getElement(CardElement),
                billing_details: {
                    name: paymentData.name,
                    email: paymentData.email,
                },
            },
        });

        if (error) {
            Swal.fire({
                icon: "error",
                title: "Payment Error",
                text: error.message || "Payment could not be processed.",
            });
            setProcessing(false);
            return;
        }

        if (paymentIntent && paymentIntent.status === "succeeded") {
            const paymentRecord = {
                ...paymentData,
                userEmail: user.email,
                rent: discountedRent,
                originalRent: paymentData.rent,
                discountPercentage,
                couponCode: couponCode || null,
                paymentIntentId: paymentIntent.id,
                paymentDate: new Date().toISOString(),
                status: "paid",
                month: paymentData.month,
            };

            try {
                const token = await user.accessToken;

                const res = await fetch("https://apartment-server-five.vercel.app/payments", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(paymentRecord),
                });
                const result = await res.json();

                if (result.insertedId) {
                    Swal.fire({
                        icon: "success",
                        title: "Payment Successful",
                        text: "Your payment was successful and recorded!",
                    });
                    navigate("/dashboard/payment-history");
                } else {
                    Swal.fire({
                        icon: "error",
                        title: "Record Failed",
                        text: "You already paid for that month. Contact support.",
                    });
                }
            } catch (error) {
                Swal.fire({
                    icon: "error",
                    title: "Server Error",
                    text: "Payment processed but failed to record. Contact support.",
                });
            }
        } else {
            Swal.fire({
                icon: "error",
                title: "Payment Failed",
                text: "Payment could not be completed. Please try again.",
            });
        }
        setProcessing(false);
    };

    if (!paymentData) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-2xl mx-auto p-4"
        >
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-600 to-blue-500 p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold flex items-center">
                                <FiCreditCard className="mr-3" />
                                Complete Payment for {paymentData.month}
                            </h2>
                            <p className="text-blue-100 mt-1">Secure payment processing</p>
                        </div>
                        <div className="bg-white/20 p-3 rounded-full">
                            <FiDollarSign className="text-xl" />
                        </div>
                    </div>
                </div>

                <div className="p-6 space-y-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm text-gray-500">Tenant</p>
                            <p className="font-medium">{paymentData.name}</p>
                            <p className="text-sm text-gray-500">{paymentData.email}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-500">Property</p>
                            <p className="font-medium">{paymentData.floor} - {paymentData.block} - {paymentData.apartmentNo}</p>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg border">
                        <div className="flex justify-between mb-2">
                            <span>Original Rent:</span>
                            <span>$ {paymentData.rent.toLocaleString()}</span>
                        </div>
                        {discountPercentage > 0 && (
                            <div className="flex justify-between text-green-600 mb-2">
                                <span>Discount ({discountPercentage}%):</span>
                                <span>-$ {(paymentData.rent * discountPercentage / 100).toLocaleString()}</span>
                            </div>
                        )}
                        <div className="flex justify-between font-semibold text-indigo-600 border-t pt-2">
                            <span>Total Payable:</span>
                            <span>$ {discountedRent.toLocaleString()}</span>
                        </div>
                    </div>

                    <div className="flex space-x-2">
                        <input
                            type="text"
                            placeholder="Enter coupon code"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                            className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-indigo-500"
                            disabled={discountPercentage > 0}
                        />
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleApplyCoupon}
                            disabled={applyingCoupon || discountPercentage > 0}
                            className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
                        >
                            {applyingCoupon ? "Applying..." : "Apply Coupon"}
                        </motion.button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="p-3 border rounded-lg">
                            <CardElement
                                options={{
                                    style: {
                                        base: {
                                            fontSize: "16px",
                                            color: "#424770",
                                            "::placeholder": { color: "#aab7c4" },
                                        },
                                        invalid: { color: "#9e2146" },
                                    },
                                }}
                            />
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={!stripe || processing}
                            className="w-full bg-gradient-to-r from-indigo-600 to-blue-500 text-white py-3 rounded-lg font-medium shadow hover:shadow-lg flex items-center justify-center"
                        >
                            <FiCreditCard className="mr-2" />
                            {processing ? "Processing..." : `Pay $ ${discountedRent.toLocaleString()}`}
                        </motion.button>
                    </form>
                </div>
            </div>
        </motion.div>
    );
};

const PaymentCheckout = () => (
    <Elements stripe={stripePromise}>
        <PaymentForm />
    </Elements>
);

export default PaymentCheckout;
