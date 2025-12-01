import { Play } from "lucide-react";
import morningFlowImg from "@/assets/morning-flow.jpg";
import vinyasaFlowImg from "@/assets/vinyasa-flow.jpg";
import meditationImg from "@/assets/meditation.jpg";
import explorePlansImg from "@/assets/explore-plans.jpg";
import SEO from "@/components/SEO";

const Classes = () => {
    const sessions = [
        { title: "Morning Sunrise Flow", category: "Vinyasa", image: morningFlowImg },
        { title: "Power Yoga Hour", category: "Power", image: vinyasaFlowImg },
        { title: "Deep Stretch & Relax", category: "Restorative", image: meditationImg },
        { title: "Meditation for Sleep", category: "Meditation", image: explorePlansImg },
        { title: "Core Strength", category: "Power", image: morningFlowImg },
        { title: "Balance & Focus", category: "Hatha", image: vinyasaFlowImg },
    ];

    const schema = JSON.stringify({
        "@context": "https://schema.org/",
        "@type": "Product",
        "name": "Online Yoga for PCOD & Weight Loss Program",
        "image": "https://discoveringwellness.in/images/pcod-course-cover.jpg",
        "description": "A 12-week specialized online yoga curriculum designed to manage PCOD symptoms and aid weight loss.",
        "brand": {
            "@type": "Brand",
            "name": "Discovering Wellness"
        },
        "offers": {
            "@type": "Offer",
            "url": "https://discoveringwellness.in/classes/pcod-yoga",
            "priceCurrency": "INR",
            "price": "1500",
            "availability": "https://schema.org/InStock",
            "priceValidUntil": "2025-12-31"
        },
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "124"
        }
    });

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl">
            <SEO
                title="Online Yoga for PCOD, Weight Loss & Prenatal"
                description="Specialized online yoga programs for PCOD management, weight loss, and prenatal care. Join live interactive sessions with expert instructors."
                schema={schema}
            />
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Classes</h1>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                    Explore our collection of sessions designed to bring peace, strength, and balance to your daily life.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {sessions.map((session, index) => (
                    <div key={index} className="group relative rounded-3xl overflow-hidden aspect-[4/5] cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300">
                        <img
                            src={session.image}
                            alt={session.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />

                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300">
                                <Play className="w-8 h-8 text-gray-800 fill-gray-800 ml-1" />
                            </div>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium text-white mb-2 border border-white/30">
                                {session.category}
                            </span>
                            <h3 className="text-xl font-bold text-white">{session.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Classes;
