import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  LogOut,
  Mail,
  FileText,
  Users,
  Bell,
} from "lucide-react";
import { logout } from "@/services/authService";
import { useAuth } from "@/contexts/AuthContext";
import ConsultationManager from "@/components/admin/ConsultationManager";
import BlogManager from "@/components/admin/BlogManager";
import PeopleManager from "@/components/admin/PeopleManager";
import SubscriberManager from "@/components/admin/SubscriberManager";

type Tab = "consultations" | "blog" | "people" | "subscribers";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<Tab>("consultations");
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  const tabs: { key: Tab; label: string; icon: typeof Mail }[] = [
    { key: "consultations", label: "Consultations", icon: Mail },
    { key: "blog", label: "Blog Posts", icon: FileText },
    { key: "people", label: "People", icon: Users },
    { key: "subscribers", label: "Subscribers", icon: Bell },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-navy flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-sage" />
            </div>
            <div>
              <h1 className="text-lg font-heading text-navy leading-tight">Admin Dashboard</h1>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-destructive transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-1 mb-8 border-b border-border">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors ${
                  activeTab === tab.key
                    ? "border-sage text-sage"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === "consultations" && <ConsultationManager />}
        {activeTab === "blog" && <BlogManager />}
        {activeTab === "people" && <PeopleManager />}
        {activeTab === "subscribers" && <SubscriberManager />}
      </main>
    </div>
  );
};

export default AdminDashboard;
