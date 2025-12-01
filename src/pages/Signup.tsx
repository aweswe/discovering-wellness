import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import SEO from "@/components/SEO";
import { toast } from "sonner";

const Signup = () => {
    const { signup } = useAuth();
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [emailSent, setEmailSent] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.type]: e.target.value });
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        setIsSubmitting(true);
        try {
            // 1. Check if email exists (using our new RPC function)
            const { data: exists, error: checkError } = await import("@/context/AuthContext").then(m => m.supabase.rpc('email_exists', { email_arg: formData.email }));

            if (checkError) {
                console.error("Email check failed:", checkError);
            } else if (exists) {
                toast.error("An account with this email already exists.");
                return;
            }

            const data = await signup(formData.email, formData.password);

            // If session is null but user exists, email confirmation is required
            if (data?.user && !data?.session) {
                setEmailSent(true);
                toast.success("Account created! Please verify your email.");
            } else {
                toast.success("Account created! Redirecting to onboarding...");
                navigate("/onboarding");
            }
        } catch (error: any) {
            if (error.message.includes("already registered") || error.message.includes("User already exists")) {
                toast.error("An account with this email already exists.");
            } else {
                toast.error(error.message || "Failed to create account");
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    // Helper to redirect to login with email
    const goToLogin = () => {
        navigate("/login", { state: { email: formData.email } });
    };

    if (emailSent) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center px-4">
                <SEO title="Verify Email" description="Verify your email to continue." />
                <div className="glass-card w-full max-w-md p-8 md:p-12 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-800 mb-4">Check your inbox</h1>
                    <p className="text-gray-600 mb-8">
                        We've sent a verification link to <strong>{formData.email}</strong>.
                        Please click the link to verify your account.
                    </p>
                    <div className="space-y-4">
                        <Link to="/login">
                            <Button className="w-full gradient-button">
                                Go to Login
                            </Button>
                        </Link>
                        <button
                            onClick={() => setEmailSent(false)}
                            className="text-sm text-gray-500 hover:text-gray-700 underline"
                        >
                            Back to Sign Up
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4">
            <SEO
                title="Sign Up"
                description="Create your Discovering Wellness account to start your journey."
            />
            <div className="glass-card w-full max-w-md p-8 md:p-12">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h1>
                    <p className="text-gray-600">Join our community today</p>
                </div>

                <form onSubmit={handleSignup} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 ml-1">Email</label>
                        <Input
                            type="email"
                            placeholder="hello@example.com"
                            required
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 ml-1">Password</label>
                        <Input
                            type="password"
                            placeholder="••••••••"
                            required
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 ml-1">Confirm Password</label>
                        <Input
                            type="password"
                            placeholder="••••••••"
                            required
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        />
                    </div>

                    <Button
                        type="submit"
                        className="w-full gradient-button py-6 rounded-xl text-lg"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Creating Account..." : "Sign Up"}
                    </Button>
                </form>

                <div className="mt-8 text-center text-sm text-gray-600">
                    <p>Already have an account? <button onClick={goToLogin} className="text-orange-600 font-semibold hover:underline">Log In</button></p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
