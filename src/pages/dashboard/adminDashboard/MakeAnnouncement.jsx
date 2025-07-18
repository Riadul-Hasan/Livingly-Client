import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { FiSend, FiLoader, FiAlertCircle, FiInfo } from "react-icons/fi";

const postAnnouncement = async (announcement) => {
    const res = await fetch("https://apartment-server-five.vercel.app/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(announcement),
    });
    return res.json();
};

const MakeAnnouncement = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const queryClient = useQueryClient();

    const { mutate, isPending } = useMutation({
        mutationFn: postAnnouncement,
        onSuccess: () => {
            Swal.fire({
                icon: "success",
                title: "Announcement Posted!",
                text: "Your announcement has been shared successfully.",
                timer: 1500,
                showConfirmButton: false,
                background: '#f8fafc',
            });
            setTitle("");
            setDescription("");
            queryClient.invalidateQueries({ queryKey: ["announcements"] });
        },
        onError: () => {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Failed to post announcement. Please try again.",
                background: '#f8fafc',
            });
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim() || !description.trim()) {
            Swal.fire({
                icon: "warning",
                title: "Incomplete",
                text: "Please fill in both title and description.",
                background: '#f8fafc',
            });
            return;
        }
        mutate({ title, description });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-2xl mx-auto p-4"
        >
            {/* Background decoration */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
                <div className="absolute right-10 top-1/3 w-64 h-64 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float-medium"></div>
            </div>

            <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold">Create Announcement</h2>
                            <p className="text-blue-100 mt-1">Share important updates with the community</p>
                        </div>
                        <div className="bg-white/20 p-3 rounded-full">
                            <FiAlertCircle className="text-xl" />
                        </div>
                    </div>
                </div>

                {/* Form */}
                <motion.form
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="p-6 space-y-6"
                >
                    <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-700">Announcement Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Maintenance Notice, New Feature Launch"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            required
                        />
                        <p className="text-xs text-gray-500">Keep it clear and concise</p>
                    </div>

                    <div className="space-y-1">
                        <label className="block text-sm font-medium text-gray-700">Announcement Details</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={6}
                            placeholder="Provide all relevant details for this announcement..."
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            required
                        />
                        <p className="text-xs text-gray-500">Markdown formatting supported</p>
                    </div>

                    <div className="flex justify-end">
                        <motion.button
                            type="submit"
                            disabled={isPending}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all disabled:opacity-70"
                        >
                            {isPending ? (
                                <>
                                    <FiLoader className="animate-spin mr-2" />
                                    Posting...
                                </>
                            ) : (
                                <>
                                    <FiSend className="mr-2" />
                                    Publish Announcement
                                </>
                            )}
                        </motion.button>
                    </div>
                </motion.form>

                {/* Tips Section */}
                <div className="bg-blue-50 p-6 border-t border-gray-200">
                    <h3 className="text-sm font-medium text-blue-800 flex items-center mb-3">
                        <FiInfo className="mr-2" />
                        Announcement Best Practices
                    </h3>
                    <ul className="space-y-2 text-sm text-blue-700">
                        <li className="flex items-start">
                            <span className="mr-2">•</span>
                            <span>Keep titles short and descriptive (under 60 characters)</span>
                        </li>
                        <li className="flex items-start">
                            <span className="mr-2">•</span>
                            <span>Include all relevant dates, times, and locations</span>
                        </li>
                        <li className="flex items-start">
                            <span className="mr-2">•</span>
                            <span>Use bullet points for multiple items</span>
                        </li>
                        <li className="flex items-start">
                            <span className="mr-2">•</span>
                            <span>Consider adding contact information for questions</span>
                        </li>
                    </ul>
                </div>
            </div>
        </motion.div>
    );
};

export default MakeAnnouncement;