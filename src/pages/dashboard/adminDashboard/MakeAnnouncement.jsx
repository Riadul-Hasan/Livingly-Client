import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";

const postAnnouncement = async (announcement) => {
    const res = await fetch("http://localhost:3000/announcements", {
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
            });
            setTitle("");
            setDescription("");
            queryClient.invalidateQueries({ queryKey: ["announcements"] });
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim() || !description.trim()) {
            Swal.fire({
                icon: "warning",
                title: "Incomplete",
                text: "Please fill in both title and description.",
            });
            return;
        }
        mutate({ title, description });
    };

    return (
        <div className="max-w-xl mx-auto p-4">
            <h2 className="text-2xl font-semibold mb-4">Make Announcement</h2>
            <form onSubmit={handleSubmit} className="bg-white shadow rounded p-4 space-y-4">
                <div>
                    <label className="block mb-1 font-medium">Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Upcoming Live Session, New Resource, etc."
                        className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500"
                    />
                </div>
                <div>
                    <label className="block mb-1 font-medium">Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={5}
                        placeholder="Details about the announcement..."
                        className="w-full border rounded p-2 focus:outline-none focus:ring focus:border-indigo-500"
                    />
                </div>
                <button
                    type="submit"
                    disabled={isPending}
                    className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500 transition disabled:opacity-50"
                >
                    {isPending ? "Posting..." : "Post Announcement"}
                </button>
            </form>
        </div>
    );
};

export default MakeAnnouncement;
