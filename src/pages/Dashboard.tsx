import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Play, Calendar, ChevronRight, AlertCircle, Loader2, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import heroSunriseImg from "@/assets/hero-sunrise-yoga.jpg";
import morningFlowImg from "@/assets/morning-flow.jpg";
import vinyasaFlowImg from "@/assets/vinyasa-flow.jpg";
import meditationImg from "@/assets/meditation.jpg";
import { useAuth } from "@/context/AuthContext";
import SEO from "@/components/SEO";
import { toast } from "sonner";

const Dashboard = () => {
  const { user, api } = useAuth();
  const navigate = useNavigate();
  const [member, setMember] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [passkey, setPasskey] = useState("");
  const [showPasskey, setShowPasskey] = useState(false);
  const [joining, setJoining] = useState(false);

  // Redirect non-students to their respective dashboards
  useEffect(() => {
    if (!user) return;

    if (user.role === 'admin') {
      navigate("/admin-dashboard");
      return;
    }
    if (user.role === 'tutor') {
      navigate("/tutor-dashboard");
      return;
    }

    // Only fetch if confirmed student
    if (user.role === 'student') {
      fetchMemberData();
    }
  }, [user, navigate]);

  const fetchMemberData = async () => {
    try {
      const data = await api("/members");
      if (data && data.length > 0) {
        setMember(data[0]);
      }

      // Also fetch today's passkey
      const passkeyData = await api("/passkeys/today");
      if (passkeyData) {
        setPasskey(passkeyData.code);
        // toast.info(`Today's Class Passkey: ${passkeyData.code}`); // Removed toast as per user request
      }

    } catch (error) {
      console.error("Failed to fetch member data", error);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinClass = async () => {
    if (!passkey) {
      toast.error("Please enter a passkey");
      return;
    }
    if (!member) return;

    setJoining(true);
    try {
      // Hardcoded class ID for demo - in real app, this comes from schedule
      const classId = "00000000-0000-0000-0000-000000000000";
      const response = await api("/passkeys/join", {
        method: "POST",
        body: JSON.stringify({
          memberId: member.id,
          classId,
          code: passkey
        })
      });

      toast.success("Joined successfully! Redirecting...");

      // Navigate to Live Class page with the video URL
      navigate("/live-class", { state: { videoUrl: response.videoJoinUrl } });

    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setJoining(false);
    }
  };

  if (loading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>;
  if (!user) return null;

  // Fallback if no member profile exists yet
  if (!member) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Complete your profile</h2>
        <p className="mb-6">Please finish setting up your profile to access the dashboard.</p>
        <Link to="/onboarding">
          <Button className="gradient-button">Complete Setup</Button>
        </Link>
      </div>
    );
  }

  const activeSubscription = member.subscriptions?.find((sub: any) => sub.status === 'active');
  const daysLeft = activeSubscription ?
    Math.ceil((new Date(activeSubscription.end_date).getTime() - new Date().getTime()) / (1000 * 3600 * 24)) : 0;

  const isExpiring = daysLeft <= 3;
  const isExpired = daysLeft <= 0;

  const upcomingClasses = [
    { title: "Today's Class", time: "10:00 AM - 11:00 AM", date: "Sat 1 Day", thumbnail: morningFlowImg },
    { title: "Upcoming Classes", time: "09:00 AM - 10:00 AM", date: "Mon - 1:30 pm", thumbnail: vinyasaFlowImg },
  ];

  const recordings = [
    { title: "Recording Classes", date: "Jan 11, 2022", thumbnail: meditationImg },
    { title: "Your Recordings", date: "Jan 23, 2023", thumbnail: vinyasaFlowImg },
    { title: "Your Recordings", date: "Jan 21, 2023", thumbnail: morningFlowImg },
  ];

  return (
    <div className="container mx-auto px-4 max-w-4xl pt-24">
      <SEO
        title="Dashboard"
        description="Your personal Discovering Wellness dashboard. Track your progress, view upcoming classes, and access your recordings."
      />
      {/* Header */}
      <div className="flex justify-between items-end mb-8 flex-wrap gap-4">
        <div>
          <p className="text-gray-600 text-lg mb-1 font-medium">Welcome back,</p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 tracking-tight">Namaste, {member.full_name} <span className="animate-wave inline-block origin-[70%_70%]">👋</span></h1>
        </div>

        <div className="flex flex-col gap-3 items-end">
          {/* Email Verification Warning */}
          {!user.email_confirmed_at && (
            <div className="glass-card px-4 py-2 flex items-center gap-2 bg-yellow-50 border-yellow-200">
              <AlertCircle className="w-4 h-4 text-yellow-600" />
              <span className="text-xs font-medium text-yellow-700">Please verify your email</span>
            </div>
          )}

          {/* Subscription Status */}
          {!activeSubscription ? (
            // Check for Free Trial (7 days from signup)
            user.created_at && (new Date().getTime() - new Date(user.created_at).getTime()) < (7 * 24 * 60 * 60 * 1000) ? (
              <div className="glass-card px-5 py-3 flex items-center gap-3 bg-green-50 border-green-200">
                <div className="relative">
                  <div className="w-3 h-3 rounded-full bg-green-500 relative z-10"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500 absolute inset-0 animate-ping opacity-75"></div>
                </div>
                <div>
                  <p className="text-sm font-bold text-green-800">7-Day Free Trial Active</p>
                  <p className="text-xs text-green-600">Enjoy full access!</p>
                </div>
              </div>
            ) : (
              <div className="glass-card px-5 py-3 flex items-center gap-3 bg-blue-50 border-blue-200 animate-pulse-subtle">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <div>
                  <p className="text-sm font-bold text-blue-800">No Active Pass</p>
                  <Link to="/pricing" className="text-xs text-blue-600 underline hover:text-blue-800">Get a Subscription</Link>
                </div>
              </div>
            )
          ) : isExpired ? (
            <div className="glass-card px-5 py-3 flex items-center gap-3 bg-red-50 border-red-200">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <div>
                <p className="text-sm font-bold text-red-700">Pass Expired</p>
                <Link to="/pricing" className="text-xs text-red-600 underline hover:text-red-800">Renew Now</Link>
              </div>
            </div>
          ) : (
            <div className={`glass-card px-5 py-3 flex items-center gap-3 ${isExpiring ? 'bg-orange-50 border-orange-200' : 'bg-white/40 border-white/60'}`}>
              <div className="relative">
                <div className={`w-3 h-3 rounded-full ${isExpiring ? 'bg-orange-500' : 'bg-green-500'} relative z-10`}></div>
                <div className={`w-3 h-3 rounded-full ${isExpiring ? 'bg-orange-500' : 'bg-green-500'} absolute inset-0 animate-ping opacity-75`}></div>
              </div>
              <span className={`text-sm font-semibold ${isExpiring ? 'text-orange-800' : 'text-green-800'}`}>
                Pass Active: {daysLeft} days left
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="glass-card p-6 mb-8 bg-gradient-to-r from-orange-50 to-pink-50 border-orange-100">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Join Live Class</h2>

        {/* Auto-Show Passkey Section */}
        {passkey && (
          <div className="mb-4 p-3 bg-white/60 rounded-lg border border-orange-200 flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Today's Passkey</p>
              <div className="flex items-center gap-2">
                <code className="text-lg font-mono font-bold text-gray-800">
                  {showPasskey ? passkey : "••••••••••••"}
                </code>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => setShowPasskey(!showPasskey)}>
                  {showPasskey ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                </Button>
              </div>
            </div>
            <Button variant="outline" size="sm" className="text-xs" onClick={() => {
              navigator.clipboard.writeText(passkey);
              toast.success("Passkey copied!");
            }}>
              Copy
            </Button>
          </div>
        )}

        <div className="flex gap-4 max-w-md">
          <Input
            placeholder="Enter Class Passkey"
            value={passkey}
            onChange={(e) => setPasskey(e.target.value)}
            type={showPasskey ? "text" : "password"}
            className="bg-white"
          />
          <Button onClick={handleJoinClass} disabled={joining} className="gradient-button min-w-[120px]">
            {joining ? <Loader2 className="animate-spin mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            Join Now
          </Button>
        </div>
      </div>

      {/* Today's Class Hero Card */}
      <div className="glass-card overflow-hidden mb-6 relative h-64">
        <img src={heroSunriseImg} alt="Today's Class" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        <div className="relative h-full p-6 flex flex-col justify-between">
          <div>
            <p className="text-white/90 text-sm mb-1">Today's Class</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Morning Sunrise Flow</h2>
            <p className="text-white/90 text-sm">07:00 AM - 08:00 AM</p>
            <p className="text-white/80 text-sm">with Priya Sharma</p>
          </div>
        </div>
      </div>

      {/* Upcoming Classes */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Upcoming Classes</h2>
          <button className="text-sm text-gray-600 hover:text-gray-800">See All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {upcomingClasses.map((classItem, index) => (
            <div key={index} className="glass-card p-4 flex-shrink-0 w-72 cursor-pointer hover:shadow-lg transition-shadow">
              <div className="flex gap-3">
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={classItem.thumbnail} alt={classItem.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-semibold text-gray-800 mb-1">{classItem.title}</h3>
                  <p className="text-xs text-gray-600 mb-2">{classItem.time}</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="text-xs text-gray-600">{classItem.date}</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Your Recordings */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Your Recordings</h2>
          <button className="text-sm text-gray-600 hover:text-gray-800">See All</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {recordings.map((recording, index) => (
            <div key={index} className="flex-shrink-0 w-40 cursor-pointer">
              <div className="w-full h-40 rounded-2xl overflow-hidden mb-2 relative group">
                <img src={recording.thumbnail} alt={recording.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                    <Play className="w-6 h-6 text-gray-800 fill-gray-800" />
                  </div>
                </div>
              </div>
              <p className="font-medium text-sm text-gray-800 truncate">{recording.title}</p>
              <p className="text-xs text-gray-600">{recording.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
