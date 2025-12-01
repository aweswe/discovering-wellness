import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const TutorDashboard = () => {
    const { api, user } = useAuth();
    const [members, setMembers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {
        try {
            const data = await api("/tutor/members");
            setMembers(data);
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    const generatePasskey = async () => {
        setGenerating(true);
        try {
            // Hardcoded class ID for demo - in real app, select from list
            const classId = "00000000-0000-0000-0000-000000000000";
            const data = await api("/passkeys/generate", {
                method: "POST",
                body: JSON.stringify({ classId, expiresInMinutes: 90 }),
            });
            toast.success(`Passkey Generated: ${data.code}`);
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setGenerating(false);
        }
    };

    if (loading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>;

    return (
        <div className="container mx-auto px-4 py-8 pt-24">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Tutor Dashboard</h1>
                <Button onClick={generatePasskey} disabled={generating} className="gradient-button">
                    {generating ? <Loader2 className="animate-spin mr-2" /> : null}
                    Generate Class Passkey
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Students</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Goal</TableHead>
                                <TableHead>Experience</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {members.map((member) => (
                                <TableRow key={member.id}>
                                    <TableCell className="font-medium">{member.full_name}</TableCell>
                                    <TableCell>{member.primary_goal}</TableCell>
                                    <TableCell>{member.experience_level}</TableCell>
                                    <TableCell>
                                        <span className={`px-2 py-1 rounded-full text-xs ${member.is_blocked ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}`}>
                                            {member.is_blocked ? "Blocked" : "Active"}
                                        </span>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
};

export default TutorDashboard;
