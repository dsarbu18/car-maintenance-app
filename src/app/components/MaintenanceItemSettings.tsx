import React from "react";
import { useForm } from "react-hook-form";
import { X, Bell, BellOff, Info } from "lucide-react";
import * as Switch from "@radix-ui/react-switch";

interface CategorySettings {
  interval: number;
  notificationsEnabled: boolean;
  alertThreshold: number;
  visible: boolean;
}

interface MaintenanceItemSettingsProps {
  category: string;
  settings: CategorySettings;
  onSave: (settings: CategorySettings) => void;
  onClose: () => void;
  unit: string;
}

export const MaintenanceItemSettings: React.FC<MaintenanceItemSettingsProps> = ({
  category,
  settings,
  onSave,
  onClose,
  unit,
}) => {
  const { register, handleSubmit, watch, setValue } = useForm<CategorySettings>({
    defaultValues: {
      ...settings,
      interval: Math.round(settings.interval * (unit === "km" ? 1.60934 : 1))
    },
  });

  const notificationsEnabled = watch("notificationsEnabled");

  const onSubmit = (data: CategorySettings) => {
    // Convert back to miles (base unit) before saving
    const baseInterval = unit === "km" ? Math.round(data.interval / 1.60934) : data.interval;
    onSave({
      ...data,
      interval: baseInterval
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="bg-card w-full max-w-md border border-border rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-foreground">{category} Settings</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Customize your service intervals and alerts.</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-semibold flex items-center gap-2">
              Service Interval ({unit})
              <Info className="w-3.5 h-3.5 text-muted-foreground" />
            </label>
            <input
              type="number"
              {...register("interval", { valueAsNumber: true, required: true })}
              className="w-full h-11 px-4 bg-muted/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-lg"
              placeholder="e.g. 5000"
            />
          </div>

          <div className="p-4 bg-muted/30 rounded-2xl border border-border space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${notificationsEnabled ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                  {notificationsEnabled ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
                </div>
                <div>
                  <p className="text-sm font-bold">Notifications</p>
                  <p className="text-[10px] text-muted-foreground">Alert me before it's due</p>
                </div>
              </div>
              <Switch.Root
                checked={notificationsEnabled}
                onCheckedChange={(checked) => setValue("notificationsEnabled", checked)}
                className="w-11 h-6 bg-muted rounded-full relative shadow-inner focus:outline-none data-[state=checked]:bg-primary transition-colors cursor-pointer"
              >
                <Switch.Thumb className="block w-5 h-5 bg-white rounded-full shadow-lg transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px]" />
              </Switch.Root>
            </div>

            {notificationsEnabled && (
              <div className="pt-2 space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Alert Threshold</label>
                  <span className="text-xs font-bold text-primary">{watch("alertThreshold")}% Done</span>
                </div>
                <input
                  type="range"
                  {...register("alertThreshold", { valueAsNumber: true })}
                  min="50"
                  max="100"
                  step="5"
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <p className="text-[10px] text-muted-foreground text-center">
                  You'll be notified when maintenance reaches {watch("alertThreshold")}% completion.
                </p>
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-12 rounded-xl border border-border font-bold hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 h-12 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg hover:bg-primary/90 transition-colors"
            >
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
