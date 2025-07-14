import { useLocation } from "react-router";
import { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
    Elements,
    CardElement,
    useElements,
    useStripe,
} from "@stripe/react-stripe-js";
import Swal from "sweetalert2";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const PaymentForm = () => {
    const location = useLocation();
    const paymentData = location.state;

    const stripe = useStripe();
    const elements = useElements();

    const [couponCode, setCouponCode] = useState("");
    const [discountedRent, setDiscountedRent] = useState(paymentData.rent);
    const [discountPercentage, setDiscountPercentage] = useState(0);
    const [applyingCoupon, setApplyingCoupon] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [clientSecret, setClientSecret] = useState("");

    useEffect(() => {
        fetch("http://localhost:3000/create-payment-intent", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount: discountedRent }),
        })
            .then((res) => res.json())
            .then((data) => setClientSecret(data.clientSecret));
    }, [discountedRent]);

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
            const res = await fetch(`http://localhost:3000/coupons/verify/${couponCode}`);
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
        if (!stripe || !elements || !clientSecret) return;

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
            Swal.fire({ icon: "error", title: "Payment Error", text: error.message });
            setProcessing(false);
            return;
        }

        if (paymentIntent.status === "succeeded") {
            const paymentRecord = {
                name: paymentData.name,
                email: paymentData.email,
                floor: paymentData.floor,
                block: paymentData.block,
                apartmentNo: paymentData.apartmentNo,
                month: paymentData.month,
                rent: discountedRent,
                originalRent: paymentData.rent,
                discountPercentage,
                couponCode: couponCode || null,
                paymentIntentId: paymentIntent.id,
                paymentDate: new Date(),
                status: "paid",
            };

            try {
                const res = await fetch("http://localhost:3000/payments", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(paymentRecord),
                });

                const result = await res.json();

                if (result.insertedId) {
                    Swal.fire({
                        icon: "success",
                        title: "Payment Successful",
                        text: "Your payment has been recorded successfully!",
                    });
                } else {
                    Swal.fire({
                        icon: "error",
                        title: "Payment Failed",
                        text: "Something went wrong. Please try again.",
                    });
                }
            } catch (error) {
                Swal.fire({
                    icon: "error",
                    title: "Server Error",
                    text: "Failed to save payment. Please try again.",
                });
            }
        }

        setProcessing(false);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto p-6 bg-white shadow rounded space-y-4"
        >
            <h2 className="text-2xl font-semibold text-center">Complete Your Payment</h2>

            <div className="space-y-1">
                <p><strong>Name:</strong> {paymentData.name}</p>
                <p><strong>Email:</strong> {paymentData.email}</p>
                <p><strong>Floor:</strong> {paymentData.floor}</p>
                <p><strong>Block:</strong> {paymentData.block}</p>
                <p><strong>Apartment No:</strong> {paymentData.apartmentNo}</p>
                <p><strong>Month:</strong> {paymentData.month}</p>
                <p><strong>Original Rent:</strong> ${paymentData.rent}</p>
                {discountPercentage > 0 && (
                    <p className="text-green-600">
                        <strong>Discount Applied:</strong> {discountPercentage}% off
                    </p>
                )}
                <p className="text-indigo-600 font-semibold">
                    Total to Pay: ${discountedRent.toFixed(2)}
                </p>
            </div>

            <div className="flex space-x-2">
                <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="input input-bordered flex-1"
                />
                <button
                    type="button"
                    onClick={handleApplyCoupon}
                    disabled={applyingCoupon}
                    className="btn btn-accent"
                >
                    {applyingCoupon ? "Applying..." : "Apply"}
                </button>
            </div>

            <div className="border p-3 rounded">
                <CardElement />
            </div>

            <button
                type="submit"
                disabled={!stripe || processing}
                className="btn btn-primary w-full"
            >
                {processing ? "Processing..." : `Pay $${discountedRent.toFixed(2)}`}
            </button>
        </form>
    );
};

const PaymentCheckout = () => (
    <Elements stripe={stripePromise}>
        <PaymentForm />
    </Elements>
);

export default PaymentCheckout;
