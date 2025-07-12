import React, { useEffect, useState } from "react";
import axios from "axios";

const Announcements = () => {
    const [announcements, setAnnouncements] = useState([]);

    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const res = await axios.get("http://localhost:3000/announcements");
                setAnnouncements(res.data);
            } catch (error) {
                console.error("Failed to load announcements", error);
            }
        };

        fetchAnnouncements();
    }, []);

    return (
        <div>
            <h2 className="text-2xl font-semibold mb-4">Announcements</h2>
            <div className="space-y-4">
                {announcements.map((item) => (
                    <div key={item._id} className="p-4 bg-white rounded shadow">
                        <h3 className="text-lg font-bold">{item.title}</h3>
                        <p className="text-gray-700">{item.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Announcements;
