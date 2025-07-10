import { motion } from "framer-motion";
import { FaBuilding, FaSwimmingPool, FaParking, FaWifi, FaDog, } from "react-icons/fa";

const AboutBuilding = () => {
    const buildingDetails = [
        {
            icon: <FaBuilding className="text-3xl" />,
            title: "Architectural Design",
            description: "Modern contemporary architecture with floor-to-ceiling windows offering panoramic city views"
        },
        {
            icon: <FaSwimmingPool className="text-3xl" />,
            title: "Amenities",
            description: "Rooftop infinity pool, state-of-the-art fitness center, and private lounge areas"
        },
        {
            icon: <FaParking className="text-3xl" />,
            title: "Parking",
            description: "Secure underground parking with EV charging stations and 24/7 surveillance"
        },
        {
            icon: <FaParking className="text-3xl" />,
            title: "Accessibility",
            description: "High-speed smart elevators with touchless controls and emergency backup"
        },
        {
            icon: <FaWifi className="text-3xl" />,
            title: "Technology",
            description: "Building-wide fiber optic internet and smart home automation systems"
        },
        {
            icon: <FaDog className="text-3xl" />,
            title: "Pet Friendly",
            description: "Dedicated dog park and pet spa with grooming stations"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 15
            }
        },
        hover: {
            y: -8,
            scale: 1.02,
            boxShadow: "0 15px 30px -10px rgba(0, 0, 0, 0.15)",
            transition: {
                type: "spring",
                stiffness: 300
            }
        }
    };

    return (
        <section className="relative py-20 overflow-hidden bg-white">
            {/* Decorative elements */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/light-paper-fibers.png')] opacity-10"></div>
                <div className="absolute top-1/4 -left-20 w-80 h-80 bg-blue-100 rounded-full filter blur-[100px] opacity-70"></div>
                <div className="absolute bottom-1/3 -right-20 w-96 h-96 bg-indigo-100 rounded-full filter blur-[100px] opacity-70"></div>
            </motion.div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 100,
                        damping: 15
                    }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        <motion.span
                            initial={{ backgroundPosition: "0% 50%" }}
                            animate={{ backgroundPosition: "100% 50%" }}
                            transition={{
                                duration: 6,
                                repeat: Infinity,
                                repeatType: "reverse",
                                ease: "linear"
                            }}
                            className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 bg-[length:200%_200%]"
                        >
                            About The Building
                        </motion.span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Discover the exceptional features and thoughtful details that make our building stand out
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {buildingDetails.map((detail, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover="hover"
                            className="bg-gray-900 p-8 rounded-xl border border-gray-800 shadow-md hover:shadow-lg"
                        >
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                className="text-cyan-400 mb-6"
                            >
                                {detail.icon}
                            </motion.div>
                            <h3 className="text-2xl font-bold text-white mb-3">{detail.title}</h3>
                            <p className="text-gray-300 leading-relaxed">{detail.description}</p>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{
                        delay: 0.6,
                        type: "spring",
                        stiffness: 100
                    }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <motion.button
                        whileHover={{
                            scale: 1.05,
                            boxShadow: "0 10px 25px -5px rgba(6, 182, 212, 0.3)"
                        }}
                        whileTap={{ scale: 0.98 }}
                        className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-full shadow-md relative overflow-hidden"
                    >
                        <span className="relative z-10">Schedule a Tour</span>
                        <motion.span
                            initial={{ x: "-100%" }}
                            whileHover={{ x: "0%" }}
                            transition={{ duration: 0.4 }}
                            className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 hover:opacity-100 z-0"
                        />
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutBuilding;