import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone } from "lucide-react";
import SEO from "@/components/SEO";

const Contact = () => {
    return (
        <div className="container mx-auto px-4 py-16 max-w-6xl">
            <SEO
                title="Contact Us"
                description="Get in touch with Discovering Wellness. We are here to answer your questions about our classes, pricing, and community."
            />
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-serif">Contact Us</h1>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                    We'd love to hear from you. Whether you have a question about classes, pricing, or just want to say hello.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                {/* Contact Info */}
                <div className="bg-orange-50 p-8 rounded-3xl space-y-8">
                    <h3 className="text-2xl font-bold text-gray-800 font-serif">Get in Touch</h3>

                    <div className="flex items-start gap-4">
                        <div className="bg-white p-3 rounded-full shadow-sm">
                            <Mail className="w-6 h-6 text-orange-500" />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-800 mb-1">Email Us</h4>
                            <p className="text-gray-600">hello@discoveringwellness.com</p>
                            <p className="text-gray-600">support@discoveringwellness.com</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="bg-white p-3 rounded-full shadow-sm">
                            <Phone className="w-6 h-6 text-orange-500" />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-800 mb-1">Call Us</h4>
                            <p className="text-gray-600">+1 (555) 123-4567</p>
                            <p className="text-gray-600">Mon-Fri, 9am-6pm EST</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="bg-white p-3 rounded-full shadow-sm">
                            <MapPin className="w-6 h-6 text-orange-500" />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-800 mb-1">Visit Us</h4>
                            <p className="text-gray-600">Plot 5, Main Road</p>
                            <p className="text-gray-600">Near Chhatrapur Metro, New Delhi - 110074</p>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="firstName" className="text-sm font-medium text-gray-700">First Name</label>
                                <Input id="firstName" placeholder="Jane" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="lastName" className="text-sm font-medium text-gray-700">Last Name</label>
                                <Input id="lastName" placeholder="Doe" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
                            <Input id="email" type="email" placeholder="jane@example.com" />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                            <Textarea id="message" placeholder="How can we help you?" className="min-h-[150px]" />
                        </div>

                        <Button className="w-full gradient-button text-lg py-6 rounded-xl">
                            Send Message
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
