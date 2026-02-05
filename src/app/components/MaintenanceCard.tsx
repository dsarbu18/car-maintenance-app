import React from "react";
import * as Progress from "@radix-ui/react-progress";
import { motion } from "motion/react";
import { LucideIcon, Settings2, Bell } from "lucide-react";

interface MaintenanceCardProps {
  title: string;
  icon: LucideIcon;
  currentValue: number;
  maxValue: number;
  unit: string;
  lastServiceDate: string;
  onOpenSettings: () => void;
  onClick: () => void;
  notificationsEnabled?: boolean;
}

export const MaintenanceCard: React.FC<MaintenanceCardProps> = ({
  title,
  icon: Icon,
  currentValue,
  maxValue,
  unit,
  lastServiceDate,
  onOpenSettings,
  onClick,
  notificationsEnabled,
}) => {
  const percentage = Math.min(Math.max((currentValue / maxValue) * 100, 0), 100);
  
  const getStatusText = (pct: number) => {
    if (pct > 90) return "Critical";
    if (pct > 75) return "Due Soon";
    if (pct > 50) return "Good";
    return "Excellent";
  };

  const getProgressColor = (pct: number) => {
    if (pct > 85) return "rgb(239, 68, 68)"; // Red
    if (pct > 60) return "rgb(234, 179, 8)"; // Yellow/Orange
    return "rgb(34, 197, 94)"; // Green
  };

  return (
    <div 
      onClick={onClick}
      className="bg-card rounded-xl p-5 shadow-sm border border-border flex flex-col gap-4 group transition-all hover:border-primary/30 cursor-pointer active:scale-[0.98]"
    >
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-muted rounded-lg group-hover:bg-primary/10 transition-colors">
            <Icon className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-sm font-semibold text-foreground">{title}</h3>
              {notificationsEnabled && <Bell className="w-3 h-3 text-primary animate-pulse" />}
            </div>
            <p className="text-xs text-muted-foreground leading-none mt-1">
              Last: {lastServiceDate}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onOpenSettings();
            }}
            className="p-1.5 hover:bg-muted rounded-lg text-muted-foreground hover:text-foreground transition-all sm:opacity-0 sm:group-hover:opacity-100"
          >
            <Settings2 className="w-4 h-4" />
          </button>
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium transition-colors ${
            percentage > 85 ? 'bg-destructive/10 text-destructive' : 
            percentage > 60 ? 'bg-orange-500/10 text-orange-600' :
            'bg-muted text-muted-foreground'
          }`}>
            {getStatusText(percentage)}
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs font-medium">
          <span className="text-muted-foreground">Progress</span>
          <span className="text-foreground">{Math.round(currentValue).toLocaleString()} / {maxValue.toLocaleString()} {unit}</span>
        </div>
        <Progress.Root
          className="relative overflow-hidden bg-muted rounded-full w-full h-2.5"
          value={percentage}
        >
          <Progress.Indicator
            className="h-full w-full transition-all duration-700 ease-in-out"
            style={{ 
              transform: `translateX(-${100 - percentage}%)`,
              backgroundColor: getProgressColor(percentage)
            }}
          />
        </Progress.Root>
      </div>

      <div className="flex justify-end mt-1">
        <p className="text-[10px] text-muted-foreground">
          {Math.max(0, maxValue - currentValue).toLocaleString()} {unit} remaining
        </p>
      </div>
    </div>
  );
};
