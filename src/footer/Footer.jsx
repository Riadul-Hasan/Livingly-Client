import { FaFacebook, FaTwitter, FaInstagram, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-gradient-to-r from-gray-50 to-blue-100 border-t border-gray-200 py-10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">

                    {/* Contact Column */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-gray-800">Contact</h3>
                        <div className="space-y-3 text-gray-600">
                            <div className="flex items-start">
                                <FaMapMarkerAlt className="mt-1 mr-3 text-blue-500" />
                                <span>123 Luxury Avenue, New York</span>
                            </div>
                            <div className="flex items-center">
                                <FaPhone className="mr-3 text-blue-500" />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center">
                                <FaEnvelope className="mr-3 text-blue-500" />
                                <span>hello@livingly.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Social Column */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-gray-800">Follow Us</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="bg-white p-3 rounded-lg shadow-sm text-gray-700 hover:bg-blue-500 hover:text-white transition-colors">
                                <FaFacebook className="text-xl" />
                            </a>
                            <a href="#" className="bg-white p-3 rounded-lg shadow-sm text-gray-700 hover:bg-blue-400 hover:text-white transition-colors">
                                <FaTwitter className="text-xl" />
                            </a>
                            <a href="#" className="bg-white p-3 rounded-lg shadow-sm text-gray-700 hover:bg-pink-500 hover:text-white transition-colors">
                                <FaInstagram className="text-xl" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-gray-200 text-center text-gray-500 text-sm">
                    © {new Date().getFullYear()} Livingly Properties
                </div>
            </div>
        </footer>
    );
};

export default Footer;