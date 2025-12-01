import { Play, Clock, Calendar } from "lucide-react";
import morningFlowImg from "@/assets/morning-flow.jpg";
import vinyasaFlowImg from "@/assets/vinyasa-flow.jpg";
import meditationImg from "@/assets/meditation.jpg";
import SEO from "@/components/SEO";

const Recordings = () => {
    const allRecordings = [
        { title: "Morning Sunrise Flow", duration: "45 min", date: "Jan 24, 2024", thumbnail: morningFlowImg, category: "Vinyasa" },
        { title: "Power Yoga Hour", duration: "60 min", date: "Jan 23, 2024", thumbnail: vinyasaFlowImg, category: "Power" },
        { title: "Deep Stretch & Relax", duration: "30 min", date: "Jan 22, 2024", thumbnail: meditationImg, category: "Restorative" },
        { title: "Vinyasa Flow Level 2", duration: "50 min", date: "Jan 20, 2024", thumbnail: vinyasaFlowImg, category: "Vinyasa" },
        { title: "Meditation for Sleep", duration: "20 min", date: "Jan 18, 2024", thumbnail: meditationImg, category: "Meditation" },
        { title: "Core Strength", duration: "40 min", date: "Jan 15, 2024", thumbnail: morningFlowImg, category: "Power" },
    ];

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl">
            <SEO
                title="Recordings"
                description="Access our library of recorded yoga classes. Practice at your own pace with Discovering Wellness."
            />
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Class Recordings</h1>
                <p className="text-gray-600">Catch up on classes you missed or re-watch your favorites.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allRecordings.map((recording, index) => (
                    <div key={index} className="glass-card overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                        <div className="relative aspect-video">
                            <img src={recording.thumbnail} alt={recording.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                                <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center transform scale-90 group-hover:scale-100 transition-all duration-300 shadow-lg">
                                    <Play className="w-5 h-5 text-gray-900 fill-gray-900 ml-1" />
                                </div>
                            </div>
                            <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded backdrop-blur-sm flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {recording.duration}
                            </div>
                        </div>

                        <div className="p-5">
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-xs font-medium px-2 py-1 rounded-full bg-orange-100 text-orange-700 border border-orange-200">
                                    {recording.category}
                                </span>
                                <div className="flex items-center gap-1 text-gray-500 text-xs">
                                    <Calendar className="w-3 h-3" />
                                    {recording.date}
                                </div>
                            </div>
                            <h3 className="font-bold text-gray-800 text-lg mb-1 group-hover:text-orange-600 transition-colors">{recording.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Recordings;
