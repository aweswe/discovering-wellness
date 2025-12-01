import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import SEO from "@/components/SEO";
import { toast } from "sonner";
import { GraduationCap, User } from "lucide-react";

const Login = () => {
  const { login, resetPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const isTutorLogin = searchParams.get("role") === "tutor";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Pre-fill email from navigation state
  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }
  }, [location.state]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) {
      toast.error("Too many failed attempts. Please try again later.");
      return;
    }

    setIsSubmitting(true);
    try {
      await login(email, password);
      setFailedAttempts(0); // Reset on success

      // Show success state
      setIsSuccess(true);

      // Determine redirect path based on role
      // We need to fetch the role because 'user' state might not be updated yet
      const { data: { user: authUser } } = await import("@/context/AuthContext").then(m => m.supabase.auth.getUser());
      let redirectPath = "/dashboard";

      if (authUser) {
        const { data: profile } = await import("@/context/AuthContext").then(m => m.supabase.from("profiles").select("role").eq("id", authUser.id).single());
        if (profile?.role === "admin") redirectPath = "/admin-dashboard";
        else if (profile?.role === "tutor") redirectPath = "/tutor-dashboard";
      }

      // Navigation will happen after delay
      setTimeout(() => {
        navigate(redirectPath);
      }, 3000);

    } catch (error: any) {
      console.error(error);

      const newAttempts = failedAttempts + 1;
      setFailedAttempts(newAttempts);

      if (newAttempts >= 5) {
        setIsLocked(true);
        toast.error("Too many failed attempts. Please reset your password or try again later.");
      } else if (error.message.includes("Email not confirmed")) {
        toast.error("Please verify your email address before logging in.");
      } else if (error.message.includes("Invalid login credentials")) {
        toast.error("Email or password is incorrect.");
      } else {
        toast.error(error.message || "Failed to login");
      }
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      toast.error("Please enter your email address first.");
      return;
    }
    try {
      await resetPassword(email);
      toast.success("Password reset email sent!");
    } catch (error: any) {
      toast.error(error.message || "Failed to send reset email");
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="glass-card w-full max-w-md p-8 md:p-12 text-center animate-in fade-in zoom-in duration-500">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back!</h1>
          <p className="text-gray-600">Redirecting you to your dashboard...</p>
          <div className="mt-6">
            <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-orange-500 animate-progress origin-left" style={{ animationDuration: '3s' }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <SEO
        title={isTutorLogin ? "Tutor Login" : "Login"}
        description="Log in to your Discovering Wellness account."
      />
      <div className="glass-card w-full max-w-md p-8 md:p-12">
        <div className="text-center mb-8">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${isTutorLogin ? 'bg-purple-100 text-purple-600' : 'bg-orange-100 text-orange-600'}`}>
            {isTutorLogin ? <GraduationCap className="w-8 h-8" /> : <User className="w-8 h-8" />}
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{isTutorLogin ? "Tutor Portal" : "Welcome Back"}</h1>
          <p className="text-gray-600">{isTutorLogin ? "Access your teaching dashboard" : "Enter your details to access your account"}</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 ml-1">Email</label>
            <Input
              type="email"
              placeholder="hello@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 ml-1">Password</label>
            <Input
              type="password"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex justify-end">
            <button type="button" onClick={handleForgotPassword} className="text-sm text-orange-600 hover:underline">
              Forgot password?
            </button>
          </div>

          <Button
            type="submit"
            className={`w-full py-6 rounded-xl text-lg ${isTutorLogin ? 'bg-purple-600 hover:bg-purple-700 text-white' : 'gradient-button'}`}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing In..." : "Sign In"}
          </Button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-600 space-y-4">
          <p>Don't have an account? <Link to="/signup" className="text-orange-600 font-semibold hover:underline">Sign Up</Link></p>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-gray-500">Or</span>
            </div>
          </div>

          {isTutorLogin ? (
            <p>Are you a student? <Link to="/login" className="text-orange-600 font-semibold hover:underline">Student Login</Link></p>
          ) : (
            <p>Are you a tutor? <Link to="/login?role=tutor" className="text-purple-600 font-semibold hover:underline">Tutor Login</Link></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
