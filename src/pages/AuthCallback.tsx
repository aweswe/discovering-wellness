import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/context/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

const AuthCallback = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
    const [message, setMessage] = useState("Verifying your email...");

    useEffect(() => {
        const handleAuthCallback = async () => {
            try {
                // Check if we have a session (Supabase handles the hash fragment automatically)
                const { data: { session }, error } = await supabase.auth.getSession();

                if (error) throw error;

                if (session) {
                    setStatus("success");
                    setMessage("Your email has been successfully verified! You can now access all features.");
                    // Optional: Redirect after a delay
                    setTimeout(() => navigate("/dashboard"), 3000);
                } else {
                    // If no session, check for error in URL hash
                    const hash = window.location.hash;
                    if (hash && hash.includes("error_description")) {
                        const params = new URLSearchParams(hash.substring(1));
                        const errorDescription = params.get("error_description");
                        throw new Error(errorDescription || "Verification failed.");
                    } else {
                        // Sometimes the session isn't immediately available, or it's a different flow.
                        // But usually, if redirected from email link, session should be set.
                        // If not, maybe they just landed here without a token.
                        setStatus("error");
                        setMessage("Verification link invalid or expired. Please try logging in.");
                    }
                }
            } catch (error: any) {
                console.error("Auth callback error:", error);
                setStatus("error");
                setMessage(error.message || "An error occurred during verification.");
            }
        };

        handleAuthCallback();
    }, [navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <Card className="w-full max-w-md shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold">Email Verification</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-6 text-center">
                    {status === "loading" && (
                        <>
                            <Loader2 className="w-16 h-16 text-orange-500 animate-spin" />
                            <p className="text-gray-600">{message}</p>
                        </>
                    )}

                    {status === "success" && (
                        <>
                            <CheckCircle className="w-16 h-16 text-green-500" />
                            <div className="space-y-2">
                                <h3 className="text-xl font-semibold text-gray-900">Verified!</h3>
                                <p className="text-gray-600">{message}</p>
                            </div>
                            <Button onClick={() => navigate("/dashboard")} className="w-full gradient-button">
                                Go to Dashboard
                            </Button>
                        </>
                    )}

                    {status === "error" && (
                        <>
                            <XCircle className="w-16 h-16 text-red-500" />
                            <div className="space-y-2">
                                <h3 className="text-xl font-semibold text-gray-900">Verification Failed</h3>
                                <p className="text-gray-600">{message}</p>
                            </div>
                            <Button onClick={() => navigate("/login")} variant="outline" className="w-full">
                                Back to Login
                            </Button>
                        </>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default AuthCallback;
