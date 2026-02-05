import React from "react";
import { 
  Settings as SettingsIcon, 
  Ruler, 
  Bell, 
  User, 
  ChevronRight, 
  Info, 
  Moon, 
  Sun, 
  Monitor,
  Download,
  Trash2,
  Share2,
  Database
} from "lucide-react";
import { toast } from "sonner";

interface SettingsProps {
  unit: "mi" | "km";
  setUnit: (unit: "mi" | "km") => void;
  theme: "light" | "dark" | "system";
  setTheme: (theme: "light" | "dark" | "system") => void;
  userName: string;
  onNavigateToProfile: () => void;
  onNavigateToGarage: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ 
  unit, 
  setUnit, 
  theme,
  setTheme,
  userName, 
  onNavigateToProfile,
  onNavigateToGarage
}) => {
  const exportData = () => {
    const data = {
      records: localStorage.getItem("car_records"),
      vehicles: localStorage.getItem("car_vehicles"),
      user: localStorage.getItem("car_user"),
      settings: localStorage.getItem("car_category_settings"),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `autolog-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Data exported successfully");
  };

  const clearAllData = () => {
    if (window.confirm("Are you sure you want to clear all data? This cannot be undone.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h2 className="text-2xl font-bold">Settings</h2>
        <p className="text-muted-foreground text-sm">Personalize your maintenance tracking experience.</p>
      </div>

      <div className="space-y-4">
        {/* Profile Card */}
        <button 
          onClick={onNavigateToProfile}
          className="w-full bg-primary text-primary-foreground p-6 rounded-3xl shadow-xl shadow-primary/20 flex items-center justify-between hover:scale-[1.01] transition-all active:scale-[0.99] group"
        >
          <div className="flex items-center gap-4 text-left">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md group-hover:bg-white/30 transition-colors">
              <User className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest opacity-70">Welcome back,</p>
              <h3 className="text-xl font-bold leading-tight">{userName}</h3>
            </div>
          </div>
          <div className="bg-white/10 p-2 rounded-full">
            <ChevronRight className="w-5 h-5" />
          </div>
        </button>

        {/* Preferences Section */}
        <section className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-border bg-muted/20">
            <div className="flex items-center gap-2">
              <SettingsIcon className="w-4 h-4 text-primary" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/70">Preferences</h3>
            </div>
          </div>
          <div className="divide-y divide-border">
            {/* Unit Toggle */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-lg">
                  <Ruler className="w-4 h-4 text-foreground/70" />
                </div>
                <div>
                  <p className="text-sm font-bold">Measurement Units</p>
                  <p className="text-[10px] text-muted-foreground">Imperial or Metric</p>
                </div>
              </div>
              <div className="flex bg-muted p-1 rounded-xl">
                <button
                  onClick={() => setUnit("mi")}
                  className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-all ${
                    unit === "mi" 
                      ? "bg-background text-foreground shadow-sm" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  MI
                </button>
                <button
                  onClick={() => setUnit("km")}
                  className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-all ${
                    unit === "km" 
                      ? "bg-background text-foreground shadow-sm" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  KM
                </button>
              </div>
            </div>

            {/* Theme Toggle */}
            <div className="p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-lg">
                  <Sun className="w-4 h-4 text-foreground/70 dark:hidden" />
                  <Moon className="w-4 h-4 text-foreground/70 hidden dark:block" />
                </div>
                <div>
                  <p className="text-sm font-bold">Display Mode</p>
                  <p className="text-[10px] text-muted-foreground">Customize appearance</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 bg-muted p-1 rounded-xl">
                <button
                  onClick={() => setTheme("light")}
                  className={`flex items-center justify-center gap-2 py-2 text-[10px] font-bold rounded-lg transition-all ${
                    theme === "light" 
                      ? "bg-background text-primary shadow-sm" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  Light
                </button>
                <button
                  onClick={() => setTheme("dark")}
                  className={`flex items-center justify-center gap-2 py-2 text-[10px] font-bold rounded-lg transition-all ${
                    theme === "dark" 
                      ? "bg-background text-primary shadow-sm" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  Dark
                </button>
                <button
                  onClick={() => setTheme("system")}
                  className={`flex items-center justify-center gap-2 py-2 text-[10px] font-bold rounded-lg transition-all ${
                    theme === "system" 
                      ? "bg-background text-primary shadow-sm" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  Auto
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Vehicle Section */}
        <section className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-border bg-muted/20">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-primary" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/70">Management</h3>
            </div>
          </div>
          <div className="divide-y divide-border">
            <button 
              onClick={onNavigateToGarage}
              className="w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-lg">
                  <Database className="w-4 h-4 text-foreground/70" />
                </div>
                <div>
                  <p className="text-sm font-bold">Manage Garage</p>
                  <p className="text-[10px] text-muted-foreground">Add, edit, or remove vehicles</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
            
            <button 
              onClick={exportData}
              className="w-full flex items-center justify-between p-4 hover:bg-muted/30 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-muted rounded-lg">
                  <Download className="w-4 h-4 text-foreground/70" />
                </div>
                <div>
                  <p className="text-sm font-bold">Export Backup</p>
                  <p className="text-[10px] text-muted-foreground">Save your data as a JSON file</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>

            <button 
              onClick={clearAllData}
              className="w-full flex items-center justify-between p-4 hover:bg-destructive/10 transition-colors text-left group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-destructive/10 rounded-lg group-hover:bg-destructive group-hover:text-white transition-colors">
                  <Trash2 className="w-4 h-4 text-destructive group-hover:text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-destructive">Reset Application</p>
                  <p className="text-[10px] text-muted-foreground">Permanently delete all data</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </section>

        {/* About Section */}
        <section className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-border bg-muted/20 text-center">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">AutoLog Pro v1.2.0</p>
          </div>
          <div className="p-6 flex flex-col items-center gap-4 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center text-primary rotate-3">
              <SettingsIcon className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-bold">Safe & Private</p>
              <p className="text-xs text-muted-foreground max-w-[240px] mt-1">
                Your data is stored locally on your device. We never collect or store your personal information on our servers.
              </p>
            </div>
            <button 
              className="mt-2 text-xs font-bold text-primary flex items-center gap-2 hover:underline"
              onClick={() => toast.info("Privacy Policy coming soon")}
            >
              <Info className="w-3.5 h-3.5" />
              Privacy Policy
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
