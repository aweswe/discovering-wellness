import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Loader2, Users, GraduationCap, BookOpen, TrendingUp, Trash2, Search, Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import SEO from "@/components/SEO";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const AdminDashboard = () => {
    const { api, user: currentUser } = useAuth();
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedUser, setSelectedUser] = useState<any>(null); // For View Modal
    const [pendingRoleChanges, setPendingRoleChanges] = useState<{ [key: string]: string }>({});

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const data = await api("/admin/users");
            setUsers(data);
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleRoleSelect = (userId: string, newRole: string) => {
        setPendingRoleChanges(prev => ({ ...prev, [userId]: newRole }));
    };

    const saveRoleChange = async (userId: string) => {
        const newRole = pendingRoleChanges[userId];
        if (!newRole) return;

        try {
            await api(`/admin/users/${userId}/role`, {
                method: "PATCH",
                body: JSON.stringify({ role: newRole }),
            });
            toast.success("Role updated successfully");

            // Clear pending change
            setPendingRoleChanges(prev => {
                const newState = { ...prev };
                delete newState[userId];
                return newState;
            });

            fetchUsers(); // Refresh list
        } catch (error: any) {
            toast.error(error.message);
        }
    };

    const deleteUser = async (userId: string) => {
        if (!confirm("Are you sure you want to delete this user? This action cannot be undone.")) return;
        try {
            await api(`/admin/users/${userId}`, { method: "DELETE" });
            toast.success("User deleted successfully");
            fetchUsers();
        } catch (error: any) {
            toast.error(error.message);
        }
    };

    const filteredUsers = users.filter(u =>
        u.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.role?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const stats = [
        { title: "Total Users", value: users.length, icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
        { title: "Active Students", value: users.filter(u => u.role === 'student').length, icon: GraduationCap, color: "text-green-600", bg: "bg-green-100" },
        { title: "Tutors", value: users.filter(u => u.role === 'tutor').length, icon: BookOpen, color: "text-purple-600", bg: "bg-purple-100" },
        { title: "Total Revenue", value: "$12,450", icon: TrendingUp, color: "text-orange-600", bg: "bg-orange-100" },
    ];

    if (loading) return <div className="flex justify-center items-center min-h-screen"><Loader2 className="animate-spin w-8 h-8 text-primary" /></div>;

    return (
        <div className="min-h-screen bg-gray-50/50 pt-24 pb-12">
            <SEO title="Admin Dashboard" description="Manage users and platform settings." />
            <div className="container mx-auto px-4 max-w-7xl">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Admin Dashboard</h1>
                        <p className="text-gray-500 mt-1">Welcome back, <span className="font-semibold text-gray-800">{currentUser?.name || "Administrator"}</span> 👋</p>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline" onClick={fetchUsers}>Refresh Data</Button>
                        <Button className="gradient-button">Download Report</Button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => (
                        <Card key={index} className="border-none shadow-sm hover:shadow-md transition-shadow">
                            <CardContent className="p-6 flex items-center gap-4">
                                <div className={`p-3 rounded-xl ${stat.bg}`}>
                                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                                    <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Main Content Tabs */}
                <Tabs defaultValue="users" className="space-y-6">
                    <TabsList className="bg-white p-1 rounded-xl border shadow-sm">
                        <TabsTrigger value="users" className="rounded-lg data-[state=active]:bg-gray-100">User Management</TabsTrigger>
                        <TabsTrigger value="settings" className="rounded-lg data-[state=active]:bg-gray-100">Platform Settings</TabsTrigger>
                    </TabsList>

                    <TabsContent value="users">
                        <Card className="border-none shadow-sm">
                            <CardHeader className="flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle>All Users</CardTitle>
                                    <CardDescription>Manage user roles and access permissions.</CardDescription>
                                </div>
                                <div className="relative w-64">
                                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                                    <Input
                                        placeholder="Search users..."
                                        className="pl-8"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="rounded-md border">
                                    <Table>
                                        <TableHeader>
                                            <TableRow className="bg-gray-50 hover:bg-gray-50">
                                                <TableHead>Name</TableHead>
                                                <TableHead>Email</TableHead>
                                                <TableHead>Role</TableHead>
                                                <TableHead>Status</TableHead>
                                                <TableHead className="text-right">Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {filteredUsers.map((u) => {
                                                const isCurrentUser = currentUser?.id === u.id;
                                                const hasPendingChange = pendingRoleChanges[u.id] !== undefined;

                                                return (
                                                    <TableRow key={u.id}>
                                                        <TableCell className="font-medium">
                                                            <div className="flex items-center gap-2">
                                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium text-white ${u.role === 'admin' ? 'bg-purple-500' :
                                                                    u.role === 'tutor' ? 'bg-blue-500' : 'bg-emerald-500'
                                                                    }`}>
                                                                    {(u.full_name || u.email || '?').charAt(0).toUpperCase()}
                                                                </div>
                                                                {u.full_name || u.email?.split('@')[0] || 'Unknown User'}
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>{u.email}</TableCell>
                                                        <TableCell>
                                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${u.role === 'admin' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                                                                u.role === 'tutor' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                                                    'bg-emerald-50 text-emerald-700 border-emerald-200'
                                                                }`}>
                                                                {u.role.charAt(0).toUpperCase() + u.role.slice(1)}
                                                            </span>
                                                        </TableCell>
                                                        <TableCell>
                                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                                                                Active
                                                            </span>
                                                        </TableCell>
                                                        <TableCell className="text-right">
                                                            <div className="flex justify-end items-center gap-2">

                                                                {/* View Profile Button */}
                                                                <Button variant="ghost" size="icon" onClick={() => setSelectedUser(u)} title="View Profile">
                                                                    <Eye className="w-4 h-4 text-gray-500" />
                                                                </Button>

                                                                {/* Role Dropdown */}
                                                                <Select
                                                                    onValueChange={(val) => handleRoleSelect(u.id, val)}
                                                                    defaultValue={u.role}
                                                                    disabled={isCurrentUser} // Prevent self-demotion
                                                                >
                                                                    <SelectTrigger className="w-[110px] h-8 text-xs">
                                                                        <SelectValue />
                                                                    </SelectTrigger>
                                                                    <SelectContent>
                                                                        <SelectItem value="student">Student</SelectItem>
                                                                        <SelectItem value="tutor">Tutor</SelectItem>
                                                                        <SelectItem value="admin">Admin</SelectItem>
                                                                    </SelectContent>
                                                                </Select>

                                                                {/* Save Button (Only shows if pending change) */}
                                                                {hasPendingChange && (
                                                                    <Button
                                                                        size="sm"
                                                                        className="h-8 px-2 bg-green-600 hover:bg-green-700 text-white"
                                                                        onClick={() => saveRoleChange(u.id)}
                                                                    >
                                                                        Save
                                                                    </Button>
                                                                )}

                                                                <Button
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                                                                    onClick={() => deleteUser(u.id)}
                                                                    disabled={isCurrentUser} // Prevent self-deletion
                                                                >
                                                                    <Trash2 className="w-4 h-4" />
                                                                </Button>
                                                            </div>
                                                        </TableCell>
                                                    </TableRow>
                                                )
                                            })}
                                        </TableBody>
                                    </Table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="settings">
                        <Card>
                            <CardHeader>
                                <CardTitle>Platform Settings</CardTitle>
                                <CardDescription>Configure global application settings.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center justify-center h-40 text-gray-500">
                                    Settings panel coming soon...
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>

                {/* User Details Modal */}
                <Dialog open={!!selectedUser} onOpenChange={(open) => !open && setSelectedUser(null)}>
                    <DialogContent className="max-w-md">
                        <DialogHeader>
                            <DialogTitle>User Profile</DialogTitle>
                            <DialogDescription>Detailed information about the user.</DialogDescription>
                        </DialogHeader>
                        {selectedUser && (
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <p className="text-xs text-gray-500 uppercase font-semibold">Full Name</p>
                                        <p className="text-sm font-medium">{selectedUser.full_name || selectedUser.email?.split('@')[0] || "Unknown"}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-gray-500 uppercase font-semibold">Email</p>
                                        <p className="text-sm font-medium">{selectedUser.email}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-gray-500 uppercase font-semibold">Role</p>
                                        <p className="text-sm font-medium capitalize">{selectedUser.role}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-gray-500 uppercase font-semibold">Status</p>
                                        <p className="text-sm font-medium text-green-600">Active</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-gray-500 uppercase font-semibold">Joined</p>
                                        <p className="text-sm font-medium">{new Date(selectedUser.created_at).toLocaleDateString()}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-gray-500 uppercase font-semibold">Phone</p>
                                        <p className="text-sm font-medium">{selectedUser.phone_number || "N/A"}</p>
                                    </div>
                                </div>

                                <div className="border-t pt-4 space-y-3">
                                    <div className="space-y-1">
                                        <p className="text-xs text-gray-500 uppercase font-semibold">Primary Goal</p>
                                        <p className="text-sm font-medium">{selectedUser.primary_goal || "Not set"}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-gray-500 uppercase font-semibold">Experience</p>
                                        <p className="text-sm font-medium">{selectedUser.experience_level || "Not set"}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-gray-500 uppercase font-semibold">Health Conditions</p>
                                        <p className="text-sm font-medium">{selectedUser.health_conditions || "None listed"}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
};

export default AdminDashboard;
