import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";

const fetchAnnouncements = async () => {
    const res = await fetch("http://localhost:3000/announcements");
    return res.json();
};

const Announcements = () => {
    const { data: announcements = [], isLoading } = useQuery({
        queryKey: ["announcements"],
        queryFn: fetchAnnouncements,
    });

    if (isLoading) {
        return <p className="text-center text-gray-500">Loading announcements...</p>;
    }

    if (announcements.length === 0) {
        return <p className="text-center text-gray-500">No announcements available.</p>;
    }

    return (
        <div className="max-w-4xl mx-auto p-4">
            <h2 className="text-2xl font-semibold mb-4 text-center">📢 Announcements</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {announcements
                    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                    .map((announcement) => (
                        <div
                            key={announcement._id}
                            className="bg-white shadow rounded-lg p-4 border hover:shadow-md transition"
                        >
                            <h3 className="text-lg font-semibold text-indigo-600 mb-2">{announcement.title}</h3>
                            <p className="text-gray-700 mb-2">{announcement.description}</p>
                            <p className="text-sm text-gray-500">
                                {announcement.author && <span>By {announcement.author} | </span>}
                                {announcement.createdAt
                                    ? format(new Date(announcement.createdAt), "PPP p")
                                    : ""}
                            </p>
                        </div>
                    ))}
            </div>
        </div>
    );
};

export default Announcements;
