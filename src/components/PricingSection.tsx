import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const PricingSection = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const handlePlanClick = (planName: string) => {
        if (!user) {
            navigate("/signup");
        } else {
            // Stub for payment integration
            toast.success(`Proceeding to payment for ${planName}`);
        }
    };

    const plans = [
        {
            name: "3-Day Pass",
            price: "50% OFF",
            days: 3,
            description: "Perfect for a quick reset",
            features: ["Unlimited Live Classes", "Access to Recordings", "Community Support"],
            color: "bg-accent-yellow/30",
            borderColor: "border-accent-yellow",
            buttonVariant: "outline" as const,
        },
        {
            name: "7-Day Pass",
            price: "60% OFF",
            days: 7,
            description: "Build a healthy habit",
            features: ["All 3-Day Features", "Personalized Feedback", "Priority Booking"],
            color: "bg-accent-green/30",
            borderColor: "border-accent-green",
            buttonVariant: "default" as const, // Will use gradient button
            popular: true,
        },
        {
            name: "30-Day Pass",
            price: "70% OFF",
            days: 30,
            description: "Transform your lifestyle",
            features: ["All 7-Day Features", "1-on-1 Session (Monthly)", "Offline Event Access"],
            color: "bg-accent-blue/30",
            borderColor: "border-accent-blue",
            buttonVariant: "outline" as const,
        },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-serif">Choose Your Path</h2>
                    <p className="text-gray-600 text-lg max-w-md mx-auto">
                        Flexible passes designed for your schedule. No hidden fees, cancel anytime.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative rounded-3xl p-8 border-2 ${plan.borderColor} ${plan.color} backdrop-blur-sm transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-400 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-medium shadow-md">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">{plan.name}</h3>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                                </div>
                                <p className="text-gray-600 text-sm mt-2">{plan.description}</p>
                            </div>

                            <Button
                                onClick={() => handlePlanClick(plan.name)}
                                className={`w-full rounded-xl py-6 text-lg mb-8 ${plan.popular ? 'gradient-button border-none' : 'bg-white/50 hover:bg-white border-2 border-gray-200 text-gray-800'}`}
                            >
                                {user ? "Proceed to Pay" : `Get ${plan.name}`}
                            </Button>

                            <div className="space-y-4">
                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-white/60 flex items-center justify-center flex-shrink-0">
                                            <Check className="w-4 h-4 text-gray-700" />
                                        </div>
                                        <span className="text-gray-700 text-sm">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PricingSection;
