import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

const Onboarding = () => {
    const { api, user } = useAuth();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        fullName: user?.name || "",
        relation: "self",
        age: "",
        gender: "",
        hasDisability: false,
        disabilityDetails: "",
        medicalConditions: "",
        currentDiet: "",
        allergies: "",
        activityLevel: "",
        experienceLevel: "",
        primaryGoal: "",
        guardianName: "",
        guardianPhone: "",
        emergencyContact: "",
        preferredBatchTime: "",
        notesForTutor: "",
    });

    const handleChange = (field: string, value: any) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            await api("/members", {
                method: "POST",
                body: JSON.stringify(formData),
            });
            toast.success("Profile created successfully!");
            navigate("/dashboard");
        } catch (error: any) {
            console.error("Onboarding Error:", error);
            toast.error(error.message || "Failed to create profile. Check console for details.");
        } finally {
            setLoading(false);
        }
    };

    const nextStep = () => setStep((prev) => prev + 1);
    const prevStep = () => setStep((prev) => prev - 1);

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <Card className="w-full max-w-2xl">
                <CardHeader>
                    <CardTitle>Welcome to Discovering Wellness</CardTitle>
                    <CardDescription>Let's get to know you better to personalize your yoga journey.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        {/* Step 1: Basic Info */}
                        {step === 1 && (
                            <div className="space-y-4 animate-fade-in">
                                <h3 className="text-lg font-medium">Basic Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Full Name</Label>
                                        <Input
                                            value={formData.fullName}
                                            onChange={(e) => handleChange("fullName", e.target.value)}
                                            placeholder="Enter your full name"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Age</Label>
                                        <Input
                                            type="number"
                                            value={formData.age}
                                            onChange={(e) => handleChange("age", e.target.value)}
                                            placeholder="Years"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Gender</Label>
                                        <Select onValueChange={(val) => handleChange("gender", val)} value={formData.gender}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select gender" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="male">Male</SelectItem>
                                                <SelectItem value="female">Female</SelectItem>
                                                <SelectItem value="non_binary">Non-binary</SelectItem>
                                                <SelectItem value="prefer_not_to_say">Prefer not to say</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Emergency Contact</Label>
                                        <Input
                                            value={formData.emergencyContact}
                                            onChange={(e) => handleChange("emergencyContact", e.target.value)}
                                            placeholder="Phone number"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 2: Health & Lifestyle */}
                        {step === 2 && (
                            <div className="space-y-4 animate-fade-in">
                                <h3 className="text-lg font-medium">Health & Lifestyle</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-2">
                                        <Checkbox
                                            id="disability"
                                            checked={formData.hasDisability}
                                            onCheckedChange={(checked) => handleChange("hasDisability", checked)}
                                        />
                                        <Label htmlFor="disability">Do you have any disability?</Label>
                                    </div>
                                    {formData.hasDisability && (
                                        <div className="space-y-2">
                                            <Label>Disability Details</Label>
                                            <Textarea
                                                value={formData.disabilityDetails}
                                                onChange={(e) => handleChange("disabilityDetails", e.target.value)}
                                                placeholder="Please describe..."
                                            />
                                        </div>
                                    )}
                                    <div className="space-y-2">
                                        <Label>Medical Conditions</Label>
                                        <Input
                                            value={formData.medicalConditions}
                                            onChange={(e) => handleChange("medicalConditions", e.target.value)}
                                            placeholder="e.g., PCOD, Back Pain, Migraine"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Current Diet</Label>
                                            <Select onValueChange={(val) => handleChange("currentDiet", val)} value={formData.currentDiet}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select diet" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="veg">Vegetarian</SelectItem>
                                                    <SelectItem value="non_veg">Non-Vegetarian</SelectItem>
                                                    <SelectItem value="vegan">Vegan</SelectItem>
                                                    <SelectItem value="satvik">Satvik</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Activity Level</Label>
                                            <Select onValueChange={(val) => handleChange("activityLevel", val)} value={formData.activityLevel}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select level" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="sedentary">Sedentary</SelectItem>
                                                    <SelectItem value="light">Lightly Active</SelectItem>
                                                    <SelectItem value="moderate">Moderately Active</SelectItem>
                                                    <SelectItem value="high">Highly Active</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Goals & Preferences */}
                        {step === 3 && (
                            <div className="space-y-4 animate-fade-in">
                                <h3 className="text-lg font-medium">Goals & Preferences</h3>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label>Primary Goal</Label>
                                        <Select onValueChange={(val) => handleChange("primaryGoal", val)} value={formData.primaryGoal}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select goal" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="weight_loss">Weight Loss</SelectItem>
                                                <SelectItem value="pcod">PCOD Management</SelectItem>
                                                <SelectItem value="stress">Stress Relief</SelectItem>
                                                <SelectItem value="prenatal">Prenatal Care</SelectItem>
                                                <SelectItem value="flexibility">Flexibility</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Experience Level</Label>
                                        <Select onValueChange={(val) => handleChange("experienceLevel", val)} value={formData.experienceLevel}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select experience" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="beginner">Beginner</SelectItem>
                                                <SelectItem value="intermediate">Intermediate</SelectItem>
                                                <SelectItem value="advanced">Advanced</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Preferred Batch Time</Label>
                                        <Input
                                            value={formData.preferredBatchTime}
                                            onChange={(e) => handleChange("preferredBatchTime", e.target.value)}
                                            placeholder="e.g., 6-7 AM"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Notes for Tutor</Label>
                                        <Textarea
                                            value={formData.notesForTutor}
                                            onChange={(e) => handleChange("notesForTutor", e.target.value)}
                                            placeholder="Any specific concerns or requests?"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="flex justify-between pt-4">
                            {step > 1 && (
                                <Button variant="outline" onClick={prevStep}>
                                    Back
                                </Button>
                            )}
                            {step < 3 ? (
                                <Button className="ml-auto gradient-button" onClick={nextStep}>
                                    Next
                                </Button>
                            ) : (
                                <Button className="ml-auto gradient-button" onClick={handleSubmit} disabled={loading}>
                                    {loading ? "Creating Profile..." : "Complete Setup"}
                                </Button>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Onboarding;
