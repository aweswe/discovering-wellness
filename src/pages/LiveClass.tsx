import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Play, Pause, Volume2, Maximize, Users, Send, Lock } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import heroSunriseImg from "@/assets/hero-sunrise-yoga.jpg";
import SEO from "@/components/SEO";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

const LiveClass = () => {
  const { user, api } = useAuth();
  const location = useLocation();
  const [message, setMessage] = useState("");
  const [isJoinDialogOpen, setIsJoinDialogOpen] = useState(false);
  const [passkey, setPasskey] = useState("");
  const [isJoining, setIsJoining] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  useEffect(() => {
    if (location.state?.videoUrl) {
      setVideoUrl(location.state.videoUrl);
    }
  }, [location.state]);

  const chatMessages = [
    { name: "Mariya Sharma", avatar: "MS", message: "You can save from your challenge" },
    { name: "Aryan Kumar", avatar: "AK", message: "I love this class! Great energy today." },
    { name: "Disha Mehran", avatar: "DM", message: "Good work everyone! Keep it up." },
    { name: "Riya Menon", avatar: "RM", message: "Thank you so!" },
  ];

  const classNotes = [
    "Maintain continuous and not abrupt breath and movement",
    "Praise the first task and honor the rhythm of your breath",
    "Remember to bring awareness to the stillness between your poses",
    "Use your breath as an anchor to the present moment",
    "Feel free to rest in child's pose at any time",
  ];

  const handleJoinClass = async () => {
    if (!passkey) {
      toast.error("Please enter a passkey");
      return;
    }

    setIsJoining(true);
    try {
      // Hardcoded class ID for demo purposes. In a real app, this would come from the URL params.
      const classId = "demo-class-123";

      // We need the member ID. For now, assuming user.id maps to member.id or we fetch it.
      // In our schema, profiles.id is the same as auth.users.id.
      // But members table might be different. Let's assume we use the profile ID for now 
      // OR we fetch the member ID first.
      // For this demo, let's try to use the user.id as memberId if they are linked, 
      // or we might need a quick fetch.
      // Actually, the backend expects 'memberId'. Let's fetch the member ID for the current user.

      const { data: memberData } = await api(`/members?owner_id=eq.${user?.id}&select=id`);
      const memberId = memberData?.[0]?.id;

      if (!memberId) {
        throw new Error("Member profile not found. Please contact support.");
      }

      const response = await api("/passkeys/join", {
        method: "POST",
        body: JSON.stringify({
          memberId,
          classId,
          code: passkey
        })
      });

      setVideoUrl(response.videoJoinUrl);
      setIsJoinDialogOpen(false);
      toast.success("Joined class successfully!");
    } catch (error: any) {
      toast.error(error.message || "Failed to join class");
    } finally {
      setIsJoining(false);
    }
  };

  return (
    <div className="container mx-auto px-4 max-w-6xl">
      <SEO
        title="Live Class"
        description="Join our live yoga session. Connect with the community and practice mindfulness with Discovering Wellness."
      />

      {/* Video Player Area */}
      <div className="glass-card overflow-hidden mb-6 bg-gray-900/80 min-h-[400px] relative">
        {videoUrl ? (
          <iframe
            src={`${videoUrl}#userInfo.displayName="${user?.name || 'Student'}"&config.prejoinPageEnabled=false`}
            allow="camera; microphone; fullscreen; display-capture; autoplay"
            className="w-full h-[600px] border-0"
            title="Jitsi Meet Video"
          />
        ) : (
          <div className="relative aspect-video">
            <img src={heroSunriseImg} alt="Live Class" className="w-full h-full object-cover opacity-50" />

            {/* Join Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
              <div className="bg-black/40 backdrop-blur-md p-8 rounded-2xl text-center border border-white/10 max-w-md mx-4">
                <Lock className="w-12 h-12 text-white mx-auto mb-4 opacity-80" />
                <h2 className="text-2xl font-bold text-white mb-2">Private Session</h2>
                <p className="text-gray-200 mb-6">Enter your unique passkey to join this live class.</p>
                <Button
                  onClick={() => setIsJoinDialogOpen(true)}
                  className="gradient-button text-lg px-8 py-6 rounded-full shadow-lg hover:scale-105 transition-transform"
                >
                  Join Class
                </Button>
              </div>
            </div>

            {/* Live Badge (Background) */}
            <div className="absolute top-4 left-4 flex items-center gap-3 opacity-50">
              <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                Live Now
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Passkey Dialog */}
      <Dialog open={isJoinDialogOpen} onOpenChange={setIsJoinDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Enter Class Passkey</DialogTitle>
            <DialogDescription>
              Please enter the 6-character code provided by your tutor.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center space-x-2 py-4">
            <div className="grid flex-1 gap-2">
              <Input
                id="passkey"
                placeholder="e.g. ABC123"
                className="text-center text-2xl tracking-widest uppercase"
                maxLength={6}
                value={passkey}
                onChange={(e) => setPasskey(e.target.value.toUpperCase())}
              />
            </div>
          </div>
          <DialogFooter className="sm:justify-start">
            <Button
              type="button"
              className="w-full gradient-button"
              onClick={handleJoinClass}
              disabled={isJoining}
            >
              {isJoining ? "Verifying..." : "Join Now"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Chat and Notes Tabs */}
      <div className="glass-card p-6">
        <Tabs defaultValue="chat" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6 glass-card">
            <TabsTrigger value="chat" className="rounded-full data-[state=active]:gradient-button data-[state=active]:text-white">
              Live Chat
            </TabsTrigger>
            <TabsTrigger value="notes" className="rounded-full data-[state=active]:gradient-button data-[state=active]:text-white">
              Class Notes
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="space-y-4">
            <div className="space-y-4 h-64 overflow-y-auto mb-4">
              {chatMessages.map((msg, index) => (
                <div key={index} className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gradient-start to-gradient-end flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
                    {msg.avatar}
                  </div>
                  <div className="flex-grow">
                    <p className="font-medium text-sm text-gray-800">{msg.name}</p>
                    <p className="text-sm text-gray-600">{msg.message}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="glass-card border-white/40 rounded-full"
              />
              <Button className="gradient-button rounded-full px-6">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="notes" className="space-y-3">
            <h3 className="font-semibold text-lg text-gray-800 mb-4">Key points:</h3>
            <ul className="space-y-3">
              {classNotes.map((note, index) => (
                <li key={index} className="flex gap-3 text-sm text-gray-700">
                  <span className="text-gradient-start font-bold">•</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default LiveClass;
