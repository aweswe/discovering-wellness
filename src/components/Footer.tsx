import { Link } from "react-router-dom";
import { Instagram, Twitter, Facebook } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-6 font-serif">Discovering Wellness</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">Bringing balance and mindfulness to your daily life through accessible live yoga sessions.</p>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><Link to="/" className="hover:text-orange-500 transition-colors">Home</Link></li>
                            <li><Link to="/classes" className="hover:text-orange-500 transition-colors">Classes</Link></li>
                            <li><Link to="/pricing" className="hover:text-orange-500 transition-colors">Pricing</Link></li>
                            <li><Link to="/login" className="hover:text-orange-500 transition-colors">Login</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Support</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><Link to="/contact" className="hover:text-orange-500 transition-colors">FAQ</Link></li>
                            <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Contact Us</Link></li>
                            <li><Link to="/privacy" className="hover:text-orange-500 transition-colors">Terms</Link></li>
                            <li><Link to="/privacy" className="hover:text-orange-500 transition-colors">Privacy</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Connect</h4>
                        <div className="flex gap-4 text-gray-400">
                            <a href="#" className="hover:text-orange-500 transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-orange-500 transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-orange-500 transition-colors"><Facebook className="w-5 h-5" /></a>
                        </div>
                    </div>
                </div>
                <div className="text-center text-xs text-gray-400 pt-8 border-t border-gray-100">
                    © 2024 Discovering Wellness. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
