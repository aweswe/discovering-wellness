import { ReactNode, useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { Home, Calendar, User, Play, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import Footer from "@/components/Footer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/classes", icon: Play, label: "Classes" },
    { path: "/pricing", icon: Calendar, label: "Pricing" },
    // Conditionally render Dashboard based on role
    ...(user
      ? [
        ...(user.role === 'student' ? [{ path: "/dashboard", icon: User, label: "Dashboard" }] : []),
        ...(user.role === 'tutor' ? [{ path: "/tutor-dashboard", icon: User, label: "Tutor Dashboard" }] : []),
        ...(user.role === 'admin' ? [{ path: "/admin-dashboard", icon: User, label: "Admin Dashboard" }] : []),
        { path: "/live-class", icon: Video, label: "Live Class" },
      ]
      : [{ path: "/login", icon: User, label: "Login" }]
    ),
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-orange-100 selection:text-orange-900 flex flex-col" suppressHydrationWarning={true}>
      {/* Navigation - Visible on all pages */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isHomePage && !isScrolled
          ? "bg-transparent border-transparent"
          : "bg-white/80 backdrop-blur-md border-b border-white/20 shadow-sm"
          }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className={`text-2xl font-bold font-serif ${isHomePage && !isScrolled ? "text-white" : "text-gray-800"}`}>
              Discovering Wellness
            </h1>
            <nav className="flex gap-2 justify-center">
              {navItems.map((item) => {
                // Skip Dashboard and Login items in the main navigation bar
                // They are handled by the specific User/Login section to the right
                if (item.label.includes("Dashboard") || item.label === "Login") return null;

                return (
                  <Button
                    key={item.path}
                    variant="ghost"
                    className={`rounded-full px-6 ${location.pathname === item.path ? "font-bold" : ""} ${isHomePage && !isScrolled ? "text-white hover:bg-white/20" : "text-gray-600 hover:bg-gray-100"}`}
                    asChild
                  >
                    <Link to={item.path}>
                      {item.label}
                    </Link>
                  </Button>
                );
              })}

              {/* User Dropdown or Login Button */}
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button className="rounded-full w-10 h-10 p-0 overflow-hidden border-2 border-orange-100 ml-2">
                      <div className="bg-orange-100 w-full h-full flex items-center justify-center text-orange-700 font-bold">
                        {user.name ? user.name[0].toUpperCase() : user.email[0].toUpperCase()}
                      </div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to={user.role === 'student' ? "/dashboard" : user.role === 'tutor' ? "/tutor-dashboard" : "/admin-dashboard"} className="cursor-pointer">
                        <User className="mr-2 h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => logout()} className="text-red-600 cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button className="gradient-button rounded-full px-6 ml-2" asChild>
                  <Link to="/login">
                    Login
                  </Link>
                </Button>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={`flex-grow ${!isHomePage ? "pt-28" : ""}`}>
        {children}
      </main>

      {/* Footer - Visible on all pages */}
      <Footer />

      {/* Mobile Bottom Navigation - Hidden on Home Page */}
      {!isHomePage && (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 glass-card border-t border-white/40 z-50">
          <div className="flex justify-around items-center py-3 px-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all ${isActive
                    ? "text-orange-600 bg-orange-50"
                    : "text-gray-600 hover:text-orange-600 hover:bg-orange-50/50"
                    }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
};

export default Layout;
