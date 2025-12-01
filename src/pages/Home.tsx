import { Button } from "@/components/ui/button";
import { Play, UserPlus, Calendar, Video, Star, Mail, Instagram, Twitter, Facebook, CheckCircle, Ticket, Key, ChevronDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import morningFlowImg from "@/assets/morning-flow.jpg";
import vinyasaFlowImg from "@/assets/vinyasa-flow.jpg";
import meditationImg from "@/assets/meditation.jpg";
import explorePlansImg from "@/assets/explore-plans.jpg";
import heroBackgroundImg from "@/assets/hero-background-new.jpg";
import heroDemoVideo from "@/assets/hero-demo.mp4";
import bentoHumanImg from "@/assets/bento-human-v2.png";
import liveFeedbackImg from "@/assets/live-feedback.jpg";
import instructorSarahImg from "@/assets/instructor-sarah.png";
import instructorMichaelImg from "@/assets/instructor-michael.png";
import instructorElenaImg from "@/assets/instructor-elena.png";
import PricingSection from "@/components/PricingSection";
import SEO from "@/components/SEO";

const Home = () => {
  const stats = [
    { number: "10k+", label: "Active Yogis" },
    { number: "500+", label: "Live Classes" },
    { number: "4.9", label: "Average Rating" },
  ];

  const instructors = [
    {
      name: "Sarah Cohen",
      role: "Vinyasa & Flow",
      image: instructorSarahImg,
      bio: "Sarah brings 10 years of experience in dynamic flow, helping you find strength and fluidity in every movement."
    },
    {
      name: "Michael Chen",
      role: "Mindfulness & Meditation",
      image: instructorMichaelImg,
      bio: "A certified mindfulness coach, Michael guides you through deep relaxation and mental clarity practices."
    },
    {
      name: "Elena Rodriguez",
      role: "Hatha & Alignment",
      image: instructorElenaImg,
      bio: "With a focus on precise alignment, Elena ensures your practice is safe, effective, and deeply grounding."
    }
  ];



  const testimonials = [
    { name: "Priya Sharma", text: "Honestly, i was skeptical about online yoga but the live feedback changed everything for me. My posture has never been better!", role: "Member since 2023" },
    { name: "Rahul Verma", text: "Best part is i dont have to commit to a monthly subsciption. I just pay when i have time to practice. perfect for my busy schedule.", role: "Member since 2024" },
    { name: "Sneha Patel", text: "The instructors actully care. Sarah corrected my alignment in the middle of a class and it made such a diffrence. love this community <3", role: "Member since 2023" },
  ];

  const benefits = [
    "Live posture correction",
    "Breathwork for anxiety relief",
    "Mobile friendly experience",
    "Inclusive for beginners"
  ];

  const schema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "YogaStudio",
    "name": "Discovering Wellness - Chattarpur",
    "image": "https://discoveringwellness.in/images/studio-chattarpur.jpg",
    "@id": "https://discoveringwellness.in/locations/chattarpur",
    "url": "https://discoveringwellness.in/locations/chattarpur",
    "telephone": "+91-9876543210",
    "priceRange": "₹₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Plot 5, Main Road, Near Chhatrapur Metro",
      "addressLocality": "New Delhi",
      "postalCode": "110074",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 28.5020,
      "longitude": 77.1830
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "06:00",
      "closes": "20:00"
    },
    "sameAs": [
      "https://www.facebook.com/discoveringwellness",
      "https://www.instagram.com/discoveringwellness"
    ]
  });

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Best Yoga Classes in Delhi NCR (Online & Offline)"
        description="Join Discovering Wellness for expert-led yoga classes in Chattarpur, Noida, and Gurgaon. Specialized programs for PCOD, Weight Loss & Prenatal care. Book a Free Trial!"
        schema={schema}
      />

      {/* 1️⃣ Hero Section with New Background Image */}
      <section className="relative min-h-screen flex flex-col overflow-hidden">
        {/* Background Image with Enhanced Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroBackgroundImg}
            alt="Hero Background"
            className="w-full h-full object-cover scale-105 animate-[scale_20s_ease-in-out_infinite]"
          />
          {/* Lighter gradient overlay - less visual weight around headline */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/60"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/15 via-transparent to-black/15"></div>
        </div>



        {/* Hero Content - Optimized Structure */}
        <div className="flex-grow flex flex-col items-center justify-center text-center px-4 pb-16 pt-32 relative z-10 max-w-6xl mx-auto">
          {/* Main Text Content */}
          <div className="space-y-8 mb-16">
            {/* Enhanced Hero Heading - Benefits-first messaging */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight max-w-4xl leading-[1.15] animate-fade-in">
              <span className="block text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]" style={{ fontWeight: 800 }}>
                Best Yoga Classes in Delhi NCR
              </span>
              <span className="block text-white/95 text-3xl md:text-4xl lg:text-5xl mt-3 drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]" style={{ fontWeight: 600 }}>
                Online & Offline Studios
              </span>
            </h1>

            {/* Subheading with improved line-height (1.5) */}
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-normal leading-[1.5] animate-fade-in-slow">
              Join Discovering Wellness for expert-led yoga classes in Chattarpur, Noida, and Gurgaon. Specialized programs for PCOD, Weight Loss & Prenatal care.

            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 animate-fade-in-slow">
              <Button className="gradient-button rounded-full px-12 py-7 text-lg font-bold shadow-2xl hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)] hover:scale-105 transition-all duration-300 border-2 border-white/30" asChild>
                <Link to="/pricing">
                  View Class Schedule
                </Link>
              </Button>
              <Button variant="outline" className="rounded-full px-12 py-7 text-lg font-bold bg-white/10 backdrop-blur-md text-white border-2 border-white/40 hover:bg-white/20 shadow-xl transition-all hover:scale-105" asChild>
                <Link to="/our-work">
                  Watch Demo
                </Link>
              </Button>
            </div>

            {/* Trust-Building Elements */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6 text-white/90">
              {/* Star Rating */}
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <span className="text-sm font-semibold">4.9 Trust Score</span>
              </div>

              {/* Divider */}
              <div className="hidden sm:block w-px h-4 bg-white/30"></div>

              {/* Students Trained */}
              <div className="text-sm font-semibold">
                <span className="text-white">10,000+</span> students trained
              </div>
            </div>
          </div>

          {/* MacBook Mockup with Video - Enhanced with shadow */}
          <div className="w-full max-w-5xl mx-auto animate-fade-in-slow">
            <div className="relative" style={{ filter: 'drop-shadow(0 25px 50px rgba(0,0,0,0.4))' }}>
              {/* MacBook Frame */}
              <div className="bg-gray-800 rounded-t-2xl p-3 shadow-2xl">
                {/* Screen Bezel */}
                <div className="bg-black rounded-lg overflow-hidden border-4 border-gray-900">
                  {/* Video/Content Area */}
                  <div className="aspect-video bg-black relative overflow-hidden">
                    {/* Autoplay Looping Video */}
                    <video
                      src={heroDemoVideo}
                      className="w-full h-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                    />

                    {/* Coach Active Indicator */}
                    <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/30 shadow-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
                        <span className="text-white text-sm font-semibold">Live Session</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* MacBook Base */}
              <div className="h-2 bg-gradient-to-b from-gray-700 to-gray-800 rounded-b-xl shadow-lg"></div>
              <div className="h-5 bg-gradient-to-b from-gray-300 to-gray-400 rounded-b-3xl mx-auto shadow-xl" style={{ width: '65%' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Marquee */}
      <section className="py-12 bg-white border-b border-gray-100 overflow-hidden">
        <p className="text-center text-gray-400 text-sm font-medium mb-8 uppercase tracking-widest">Trusted by wellness leaders</p>
        <div className="relative flex overflow-x-hidden group">
          <div className="animate-scroll whitespace-nowrap flex gap-16 items-center">
            {/* Logos (Text for now) */}
            {["Vogue Wellness", "Yoga Journal", "MindBodyGreen", "Goop", "Healthline", "Well+Good", "Forbes Health", "Shape"].map((brand, i) => (
              <span key={i} className="text-3xl font-serif text-gray-300 font-bold mx-8">{brand}</span>
            ))}
            {/* Duplicate for seamless scroll */}
            {["Vogue Wellness", "Yoga Journal", "MindBodyGreen", "Goop", "Healthline", "Well+Good", "Forbes Health", "Shape"].map((brand, i) => (
              <span key={`dup-${i}`} className="text-3xl font-serif text-gray-300 font-bold mx-8">{brand}</span>
            ))}
            {/* Triplicate for safety on wide screens */}
            {["Vogue Wellness", "Yoga Journal", "MindBodyGreen", "Goop", "Healthline", "Well+Good", "Forbes Health", "Shape"].map((brand, i) => (
              <span key={`dup2-${i}`} className="text-3xl font-serif text-gray-300 font-bold mx-8">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Compact & Visual */}
      <section className="py-16 px-4 bg-white relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-purple-100 rounded-full opacity-30 blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-blue-100 rounded-full opacity-30 blur-3xl"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Simple heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-[#151821] mb-12 text-center">
            How it works
          </h2>

          {/* Horizontal Flow */}
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-blue-100 via-purple-100 to-orange-100 border-t-2 border-dashed border-gray-200 -z-10"></div>

            {/* Step 1 */}
            <div className="relative flex flex-col items-center text-center group">
              <div className="w-24 h-24 mb-6 relative">
                <div className="absolute inset-0 bg-blue-50 rounded-2xl transform rotate-3 transition-transform group-hover:rotate-6"></div>
                <div className="absolute inset-0 bg-white border-2 border-blue-100 rounded-2xl flex items-center justify-center transform -rotate-3 transition-transform group-hover:-rotate-6 shadow-sm">
                  <Calendar className="w-10 h-10 text-blue-600" />
                </div>
                <div className="absolute -top-3 -right-3 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md">
                  1
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#151821] mb-3">
                Pick your vibe
              </h3>
              <p className="text-sm text-[#5A6475] leading-relaxed max-w-xs mx-auto">
                Morning flow? Evening stretch? Catch a live session or replay it later. We don't judge.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative flex flex-col items-center text-center group">
              <div className="w-24 h-24 mb-6 relative">
                <div className="absolute inset-0 bg-purple-50 rounded-2xl transform -rotate-2 transition-transform group-hover:-rotate-4"></div>
                <div className="absolute inset-0 bg-white border-2 border-purple-100 rounded-2xl flex items-center justify-center transform rotate-2 transition-transform group-hover:rotate-4 shadow-sm">
                  <Video className="w-10 h-10 text-purple-600" />
                </div>
                <div className="absolute -top-3 -right-3 bg-purple-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md">
                  2
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#151821] mb-3">
                Get real coaching
              </h3>
              <p className="text-sm text-[#5A6475] leading-relaxed max-w-xs mx-auto">
                Actual humans fix your form and keep you motivated. Like a personal trainer, minus the awkward talk.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative flex flex-col items-center text-center group">
              <div className="w-24 h-24 mb-6 relative">
                <div className="absolute inset-0 bg-orange-50 rounded-2xl transform rotate-3 transition-transform group-hover:rotate-6"></div>
                <div className="absolute inset-0 bg-white border-2 border-orange-100 rounded-2xl flex items-center justify-center transform -rotate-3 transition-transform group-hover:-rotate-6 shadow-sm">
                  <CheckCircle className="w-10 h-10 text-orange-600" />
                </div>
                <div className="absolute -top-3 -right-3 bg-orange-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md">
                  3
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#151821] mb-3">
                Watch growth happen
              </h3>
              <p className="text-sm text-[#5A6475] leading-relaxed max-w-xs mx-auto">
                Track progress and notice how that pose you couldn't hold is now easy. Growth feels good.
              </p>
            </div>

          </div>

          {/* Simple CTA */}
          <div className="text-center mt-12">
            <Button className="gradient-button rounded-full px-8 py-4 text-sm font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all" asChild>
              <Link to="/pricing">
                Start for free
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Bento Grid (High Visual Hierarchy) */}
      <section className="py-24 px-4 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-[#151821] mb-6 tracking-tight">
              More than just yoga. <br />
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                It's a lifestyle upgrade.
              </span>
            </h2>
            <p className="text-xl text-[#5A6475] max-w-2xl mx-auto font-light leading-relaxed">
              We've reimagined the studio experience to fit your modern life.
            </p>
          </div>

          {/* Bento Grid Layout - Portrait + Stack for "Human" Feel */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto md:h-[700px]">

            {/* Card 1: The Human Connection (Tall Portrait) */}
            <div className="md:col-span-5 relative group overflow-hidden rounded-[2.5rem] shadow-2xl shadow-stone-200">
              <img
                src={bentoHumanImg}
                alt="Mindful Practice"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-white/90 backdrop-blur-xl p-6 rounded-3xl shadow-lg border border-white/50">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                      <Star className="w-5 h-5 fill-current" />
                    </div>
                    <span className="text-sm font-bold text-orange-800 uppercase tracking-wider">Top Rated</span>
                  </div>
                  <p className="text-[#151821] font-serif text-xl italic leading-snug">
                    "It feels like my instructor is right there in the room with me."
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Feature Stack */}
            <div className="md:col-span-7 flex flex-col gap-8">

              {/* Card 2: Live Interaction (Wide) */}
              <div className="flex-1 bg-white p-10 rounded-[2.5rem] shadow-xl shadow-blue-50/50 border border-blue-50 flex flex-col md:flex-row items-center gap-8 group hover:border-blue-100 transition-colors">
                <div className="w-full md:w-1/2">
                  <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:rotate-12 transition-transform">
                    <Video className="w-8 h-8" />
                  </div>
                  <h3 className="text-3xl font-serif text-[#151821] mb-4">Live 2-Way Feedback</h3>
                  <p className="text-[#5A6475] leading-relaxed">
                    Turn on your camera and get personal adjustments from expert teachers. It's just like being in the studio.
                  </p>
                </div>
                <div className="w-full md:w-1/2 h-48 md:h-full bg-blue-50 rounded-3xl overflow-hidden relative">
                  <img
                    src={liveFeedbackImg}
                    alt="Live Instructor Feedback"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full shadow-lg shadow-red-500/30 flex items-center gap-2 font-bold text-xs animate-pulse">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    LIVE
                  </div>
                </div>
              </div>

              {/* Card 3: Flexibility (Wide) */}
              <div className="flex-1 bg-[#FDF8F6] p-10 rounded-[2.5rem] shadow-xl shadow-orange-50/50 border border-orange-50 flex flex-col justify-center group hover:bg-[#FFF5F0] transition-colors">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-3xl font-serif text-[#151821] mb-2">Your Schedule, Your Rules</h3>
                    <p className="text-[#8B7E75]">Classes start every 15 minutes.</p>
                  </div>
                  <div className="w-14 h-14 bg-white rounded-full shadow-sm flex items-center justify-center text-orange-500 group-hover:scale-110 transition-transform">
                    <Calendar className="w-7 h-7" />
                  </div>
                </div>
                <div className="flex gap-3 overflow-hidden opacity-60">
                  {["07:00 AM", "07:15 AM", "07:30 AM", "07:45 AM"].map((time, i) => (
                    <div key={i} className="bg-white px-4 py-2 rounded-full text-sm font-medium text-stone-600 whitespace-nowrap border border-stone-100">
                      {time}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Meet Your Instructors Section */}
      <section className="py-24 px-4 bg-[#FDF8F6]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#151821] mb-6 font-serif">
              Meet your guides
            </h2>
            <p className="text-lg text-[#5A6475] leading-relaxed">
              Our world-class instructors are here to support your journey, offering real-time feedback and personalized guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {instructors.map((instructor, index) => (
              <div key={index} className="group relative">
                <div className="relative overflow-hidden rounded-[2rem] aspect-[3/4] mb-6 shadow-sm group-hover:shadow-md transition-all duration-500">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                  <img
                    src={instructor.image}
                    alt={instructor.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-20">
                    <Button className="w-full bg-white/90 backdrop-blur-sm text-gray-900 hover:bg-white border-none">
                      Book a Class
                    </Button>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-[#151821] mb-2 font-serif">{instructor.name}</h3>
                  <p className="text-orange-600 font-medium mb-3 text-sm tracking-wide uppercase">{instructor.role}</p>
                  <p className="text-[#5A6475] leading-relaxed text-sm px-4">
                    {instructor.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3️⃣ "Life at Sunrise" Image Gallery — Visual Storytelling */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold text-[#151821] mb-6 font-serif">
                Life at Discovering Wellness
              </h2>
              <p className="text-lg text-[#5A6475] leading-relaxed">
                More than just a class. Experience our studios in Chattarpur and Noida or join our global online community.
              </p>
            </div>
            <Button variant="outline" className="rounded-full px-8 py-6 border-2 border-gray-200 hover:border-orange-500 hover:text-orange-600 transition-all text-base font-semibold" asChild>
              <Link to="/our-work">
                View Full Gallery <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>

          {/* Masonry / Bento Grid Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-[800px] md:h-[600px]">

            {/* Item 1: Large Feature (Sunrise Atmosphere) */}
            <div className="md:col-span-2 md:row-span-2 relative group rounded-[2rem] overflow-hidden cursor-pointer">
              <img
                src={heroBackgroundImg}
                alt="Discovering Wellness Atmosphere"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
              <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 inline-block">
                  Atmosphere
                </span>
                <h3 className="text-white text-2xl font-serif">Morning Serenity</h3>
              </div>
            </div>

            {/* Item 2: Wide (Live Feedback) */}
            <div className="md:col-span-2 relative group rounded-[2rem] overflow-hidden cursor-pointer">
              <img
                src={liveFeedbackImg}
                alt="Live Feedback"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
              <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 inline-block">
                  Community
                </span>
                <h3 className="text-white text-2xl font-serif">Real Connections</h3>
              </div>
            </div>

            {/* Item 3: Standard (Meditation) */}
            <div className="relative group rounded-[2rem] overflow-hidden cursor-pointer">
              <img
                src={meditationImg}
                alt="Meditation"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
              <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-white text-lg font-serif">Inner Peace</h3>
              </div>
            </div>

            {/* Item 4: Standard (Flow) */}
            <div className="relative group rounded-[2rem] overflow-hidden cursor-pointer">
              <img
                src={vinyasaFlowImg}
                alt="Vinyasa Flow"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
              <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-white text-lg font-serif">Dynamic Flow</h3>
              </div>
            </div>

          </div>
        </div>
      </section>



      {/* 5️⃣ Pricing Section */}
      <PricingSection />

      {/* 4️⃣ Join the Community - Newsletter Form */}
      <section className="py-24 bg-[#FDF8F6] relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-orange-100 rounded-full opacity-20 blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-100 rounded-full opacity-20 blur-3xl translate-x-1/3 translate-y-1/3"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto bg-white rounded-[2.5rem] p-8 md:p-16 shadow-xl shadow-orange-50/50 border border-orange-50 text-center">
            <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-8">
              <Mail className="w-8 h-8" />
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-[#151821] mb-6 font-serif">
              Join the Discovering Wellness Community
            </h2>
            <p className="text-lg text-[#5A6475] mb-10 max-w-2xl mx-auto leading-relaxed">
              Get weekly mindfulness tips, exclusive class invites, and early access to new workshops. No spam, just good vibes.
            </p>

            <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-full bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-300 transition-all text-gray-800 placeholder:text-gray-400"
              />
              <Button className="bg-[#151821] text-white hover:bg-gray-800 rounded-full px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                Subscribe
              </Button>
            </form>

            <p className="text-xs text-gray-400 mt-6">
              Join 10,000+ others. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 container mx-auto px-4 bg-orange-50/30">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-16">Community Stories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="glass-card p-8 relative">
              <Star className="w-8 h-8 text-yellow-400 fill-yellow-400 mb-4" />
              <p className="text-gray-700 mb-6 italic leading-relaxed">"{t.text}"</p>
              <div>
                <p className="font-bold text-gray-800">{t.name}</p>
                <p className="text-xs text-gray-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>


    </div>
  );
};

export default Home;
