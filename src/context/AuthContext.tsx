import React, { createContext, useContext, useState, useEffect } from "react";
import { createClient, Session } from "@supabase/supabase-js";

// Initialize Supabase Client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error("Missing Supabase URL or Key");
}

export const supabase = createClient(supabaseUrl || "", supabaseKey || "");

interface User {
    id: string;
    email: string;
    role: "student" | "tutor" | "admin";
    name?: string;
    email_confirmed_at?: string | null;
    created_at?: string;
}

interface AuthContextType {
    user: User | null;
    session: Session | null;
    login: (email?: string, password?: string) => Promise<void>; // Trigger Supabase Auth
    signup: (email: string, password: string) => Promise<any>;
    resetPassword: (email: string) => Promise<void>;
    logout: () => void;
    isLoading: boolean;
    api: (url: string, options?: RequestInit) => Promise<any>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // 1. Check active session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            if (session) fetchProfile(session.user.id, session.user.email!, session.user.email_confirmed_at, session.user.created_at);
            else setIsLoading(false);
        });

        // 2. Listen for auth changes
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            if (session) fetchProfile(session.user.id, session.user.email!, session.user.email_confirmed_at, session.user.created_at);
            else {
                setUser(null);
                setIsLoading(false);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const fetchProfile = async (userId: string, email: string, emailConfirmedAt?: string | null, createdAt?: string) => {
        try {
            // Fetch profile from Supabase to get the role
            const { data, error } = await supabase
                .from("profiles")
                .select("*")
                .eq("id", userId)
                .maybeSingle();

            if (error || !data) {
                // If no profile, user might be new (handled in Onboarding)
                // Default to student role temporarily
                setUser({ id: userId, email, role: "student", email_confirmed_at: emailConfirmedAt, created_at: createdAt });
            } else {
                setUser({
                    id: userId,
                    email,
                    role: data.role,
                    name: data.full_name,
                    email_confirmed_at: emailConfirmedAt,
                    created_at: createdAt
                });
            }
        } catch (error) {
            console.error("Error fetching profile:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (email?: string, password?: string) => {
        if (email && password) {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });
            if (error) throw error;
        } else {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                    redirectTo: window.location.origin,
                },
            });
            if (error) throw error;
        }
    };

    const signup = async (email: string, password: string) => {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
        });
        if (error) throw error;
        return data;
    };

    const resetPassword = async (email: string) => {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/update-password`,
        });
        if (error) throw error;
    };

    const logout = async () => {
        await supabase.auth.signOut();
        setUser(null);
        setSession(null);
    };

    // Helper for authenticated API requests
    const api = async (url: string, options: RequestInit = {}) => {
        if (!session?.access_token) throw new Error("No active session");

        const headers = {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
            ...options.headers,
        };

        const response = await fetch(`${import.meta.env.VITE_API_URL}${url}`, {
            ...options,
            headers,
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || "API Request Failed");
        }

        return response.json();
    };

    return (
        <AuthContext.Provider value={{ user, session, login, signup, resetPassword, logout, isLoading, api }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
