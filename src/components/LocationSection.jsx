import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaSubway, FaBus, FaCar, FaWalking } from 'react-icons/fa';
import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

const LocationSection = () => {
    // Coordinates for the apartment location (example: New York)
    const apartmentPosition = [40.7128, -74.0060];

    const transportOptions = [
        {
            icon: <FaSubway className="text-3xl text-blue-500" />,
            title: "Subway",
            description: "5 min walk from Central Station (Lines A, C, E)"
        },
        {
            icon: <FaBus className="text-3xl text-green-500" />,
            title: "Bus",
            description: "Routes 12, 45, and 78 stop right outside"
        },
        {
            icon: <FaCar className="text-3xl text-purple-500" />,
            title: "Car",
            description: "Parking available in nearby garage (discounted for residents)"
        },
        {
            icon: <FaWalking className="text-3xl text-orange-500" />,
            title: "Walking",
            description: "15 min from downtown shopping district"
        }
    ];

    return (
        <section className="relative py-20 overflow-hidden bg-gradient-to-br from-gray-50 to-blue-50">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
                <div className="absolute top-20 left-10 w-40 h-40 bg-blue-200 rounded-full filter blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-60 h-60 bg-indigo-200 rounded-full filter blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
                            Prime Location
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Our apartment is conveniently located in the heart of the city with excellent transport links
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Map Container */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-xl border-4 border-white"
                    >
                        <MapContainer
                            center={apartmentPosition}
                            zoom={15}
                            style={{ height: '100%', width: '100%' }}
                        >
                            <TileLayer
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            />
                            <Marker position={apartmentPosition}>
                                <Popup>
                                    <div className="font-semibold">Luxury Apartments</div>
                                    <div className="text-sm">123 Luxury Avenue</div>
                                </Popup>
                            </Marker>
                        </MapContainer>
                    </motion.div>

                    {/* Location Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                            <div className="flex items-start mb-8">
                                <FaMapMarkerAlt className="text-4xl text-red-500 mt-1 mr-4" />
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Our Address</h3>
                                    <p className="text-gray-600">123 Luxury Avenue</p>
                                    <p className="text-gray-600">Downtown District</p>
                                    <p className="text-gray-600">New York, NY 10001</p>
                                </div>
                            </div>

                            <h4 className="text-xl font-semibold text-gray-800 mb-6">Transportation Options</h4>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {transportOptions.map((option, index) => (
                                    <motion.div
                                        key={index}
                                        whileHover={{ y: -5 }}
                                        className="bg-gray-50 p-5 rounded-xl border border-gray-200"
                                    >
                                        <div className="flex items-start">
                                            <div className="mr-4">
                                                {option.icon}
                                            </div>
                                            <div>
                                                <h5 className="text-lg font-semibold text-gray-800">{option.title}</h5>
                                                <p className="text-gray-600 text-sm mt-1">{option.description}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="mt-8"
                            >
                                <a
                                    href="https://maps.google.com?q=123+Luxury+Avenue+New+York"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                                >
                                    <FaMapMarkerAlt className="mr-2" />
                                    Get Directions
                                </a>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default LocationSection;