import { motion } from "framer-motion";
import { FaBuilding, FaSwimmingPool, FaParking, FaWifi, FaDog } from "react-icons/fa";

const AboutBuilding = () => {
    const buildingDetails = [
        {
            icon: <FaBuilding className="text-2xl" />,
            title: "Architectural Design",
            description: "Modern contemporary architecture with floor-to-ceiling windows offering panoramic city views"
        },
        {
            icon: <FaSwimmingPool className="text-2xl" />,
            title: "Amenities",
            description: "Rooftop infinity pool, state-of-the-art fitness center, and private lounge areas"
        },
        {
            icon: <FaParking className="text-2xl" />,
            title: "Parking",
            description: "Secure underground parking with EV charging stations and 24/7 surveillance"
        },
        {
            icon: <FaParking className="text-2xl" />,
            title: "Accessibility",
            description: "High-speed smart elevators with touchless controls and emergency backup"
        },
        {
            icon: <FaWifi className="text-2xl" />,
            title: "Technology",
            description: "Building-wide fiber optic internet and smart home automation systems"
        },
        {
            icon: <FaDog className="text-2xl" />,
            title: "Pet Friendly",
            description: "Dedicated dog park and pet spa with grooming stations"
        }
    ];

    const container = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const item = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 120,
                damping: 12
            }
        }
    };

    return (
        <section className="py-16 bg-blue-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                        Building Features
                    </h2>
                    <div className="w-20 h-1 bg-blue-500 mx-auto mb-4"></div>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                        Thoughtfully designed spaces that enhance your living experience
                    </p>
                </motion.div>

                {/* Features Grid */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {buildingDetails.map((detail, index) => (
                        <motion.div
                            key={index}
                            variants={item}
                            whileHover={{
                                y: -5,
                                transition: { duration: 0.2 }
                            }}
                            className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100"
                        >
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
                                    {detail.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                        {detail.title}
                                    </h3>
                                    <p className="text-gray-600">
                                        {detail.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    viewport={{ once: true }}
                    className="mt-12 text-center"
                >
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-300 shadow-sm"
                    >
                        Schedule a Tour
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutBuilding;