import React, { useState, useEffect, useMemo } from "react";
import { 
  Droplets, 
  CircleDot, 
  Zap, 
  Wind, 
  ShieldCheck, 
  RotateCw, 
  History, 
  LayoutDashboard, 
  Plus, 
  Gauge,
  Settings as SettingsIcon,
  Car,
  Wrench,
  ScanLine,
  X
} from "lucide-react";
import * as Switch from "@radix-ui/react-switch";
import { MaintenanceCard } from "./components/MaintenanceCard";
import { ServiceRecord, ServiceRecordForm, ServiceCategory } from "./components/ServiceRecordForm";
import { ServiceRecordList } from "./components/ServiceRecordList";
import { Settings } from "./components/Settings";
import { RecordScanner } from "./components/RecordScanner";
import { Profile } from "./components/Profile";
import { VehicleSelector } from "./components/VehicleSelector";
import { VehicleManager, Vehicle } from "./components/VehicleManager";
import { MaintenanceItemSettings } from "./components/MaintenanceItemSettings";
import { CategoryDetailView } from "./components/CategoryDetailView";
import { Toaster, toast } from "sonner";
import { motion, AnimatePresence } from "motion/react";

export interface ServiceRecordExtended extends ServiceRecord {
  vehicleId: string;
}

interface CategorySettings {
  interval: number;
  notificationsEnabled: boolean;
  alertThreshold: number;
  visible: boolean;
}

const DEFAULT_SETTINGS: Record<ServiceCategory, CategorySettings> = {
  "Oil Change": { interval: 5000, notificationsEnabled: true, alertThreshold: 90, visible: true },
  "Brakes": { interval: 40000, notificationsEnabled: false, alertThreshold: 90, visible: true },
  "Spark Plugs": { interval: 100000, notificationsEnabled: false, alertThreshold: 90, visible: true },
  "Air Filter": { interval: 20000, notificationsEnabled: false, alertThreshold: 90, visible: true },
  "Cabin Filter": { interval: 20000, notificationsEnabled: false, alertThreshold: 90, visible: true },
  "Tire Rotation": { interval: 7500, notificationsEnabled: true, alertThreshold: 90, visible: true },
  "Other": { interval: 10000, notificationsEnabled: false, alertThreshold: 90, visible: false },
};

const CATEGORY_ICONS: Record<string, any> = {
  "Oil Change": Droplets,
  "Brakes": CircleDot,
  "Spark Plugs": Zap,
  "Air Filter": Wind,
  "Cabin Filter": ShieldCheck,
  "Tire Rotation": RotateCw,
  "Other": Wrench,
};

type View = "dashboard" | "service" | "record" | "settings" | "profile" | "garage";

export default function App() {
  const [activeTab, setActiveTab] = useState<View>("dashboard");
  const [selectedCategoryDetail, setSelectedCategoryDetail] = useState<ServiceCategory | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState<ServiceRecordExtended | null>(null);
  const [editingCategory, setEditingCategory] = useState<ServiceCategory | null>(null);
  const [showManageItems, setShowManageItems] = useState(false);

  const [unit, setUnit] = useState<"mi" | "km">(() => {
    const saved = localStorage.getItem("car_unit");
    return (saved as "mi" | "km") || "mi";
  });

  const [theme, setTheme] = useState<"light" | "dark" | "system">(() => {
    const saved = localStorage.getItem("car_theme");
    return (saved as "light" | "dark" | "system") || "system";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      root.classList.toggle("dark", systemTheme === "dark");
    } else {
      root.classList.toggle("dark", theme === "dark");
    }
    localStorage.setItem("car_theme", theme);
  }, [theme]);

  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    const saved = localStorage.getItem("car_vehicles");
    return saved ? JSON.parse(saved) : [
      { id: "v1", year: "2022", make: "Toyota", model: "Camry", currentMileage: 52000 }
    ];
  });

  const [activeVehicleId, setActiveVehicleId] = useState<string>(() => {
    const saved = localStorage.getItem("car_active_id");
    return saved || (vehicles[0]?.id || "v1");
  });

  const [allVehicleSettings, setAllVehicleSettings] = useState<Record<string, Record<ServiceCategory, CategorySettings>>>(() => {
    const saved = localStorage.getItem("car_category_settings");
    return saved ? JSON.parse(saved) : {};
  });

  const vehicleSettings = useMemo(() => {
    return allVehicleSettings[activeVehicleId] || DEFAULT_SETTINGS;
  }, [allVehicleSettings, activeVehicleId]);

  const activeVehicle = useMemo(() => 
    vehicles.find(v => v.id === activeVehicleId) || vehicles[0], 
    [vehicles, activeVehicleId]
  );

  const currentMileage = activeVehicle?.currentMileage || 0;

  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem("car_user");
    return saved ? JSON.parse(saved) : {
      name: "Alex Johnson",
      email: "alex@example.com",
      phone: "+1 (555) 123-4567"
    };
  });

  const [records, setRecords] = useState<ServiceRecordExtended[]>(() => {
    const saved = localStorage.getItem("car_records");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("car_records", JSON.stringify(records));
  }, [records]);

  useEffect(() => {
    localStorage.setItem("car_vehicles", JSON.stringify(vehicles));
  }, [vehicles]);

  useEffect(() => {
    localStorage.setItem("car_active_id", activeVehicleId);
  }, [activeVehicleId]);

  useEffect(() => {
    localStorage.setItem("car_user", JSON.stringify(userData));
  }, [userData]);

  useEffect(() => {
    localStorage.setItem("car_unit", unit);
  }, [unit]);

  useEffect(() => {
    localStorage.setItem("car_category_settings", JSON.stringify(allVehicleSettings));
  }, [allVehicleSettings]);

  const updateCategorySettings = (category: ServiceCategory, newSettings: CategorySettings) => {
    setAllVehicleSettings(prev => ({
      ...prev,
      [activeVehicleId]: {
        ...(prev[activeVehicleId] || DEFAULT_SETTINGS),
        [category]: newSettings
      }
    }));
    toast.success(`${category} settings updated`);
  };

  const updateCurrentMileage = (mileage: number) => {
    setVehicles(vehicles.map(v => 
      v.id === activeVehicleId ? { ...v, currentMileage: mileage } : v
    ));
  };

  const handleSaveRecord = (data: Omit<ServiceRecordExtended, "id" | "vehicleId">) => {
    if (editingRecord) {
      // Update existing record
      setRecords(records.map(r => 
        r.id === editingRecord.id ? { ...data, id: r.id, vehicleId: r.vehicleId } : r
      ));
      toast.success("Service record updated");
    } else {
      // Add new record
      const newRecord: ServiceRecordExtended = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        vehicleId: activeVehicleId
      };
      setRecords([newRecord, ...records]);
      toast.success("Service record added successfully");
    }
    
    setShowForm(false);
    setEditingRecord(null);
    
    if (data.mileage > currentMileage) {
      updateCurrentMileage(data.mileage);
    }
  };

  const deleteRecord = (id: string) => {
    setRecords(records.filter(r => r.id !== id));
    toast.info("Record deleted");
  };

  const editRecord = (record: ServiceRecord) => {
    setEditingRecord(record as ServiceRecordExtended);
    setShowForm(true);
  };

  const activeRecords = useMemo(() => 
    records.filter(r => r.vehicleId === activeVehicleId),
    [records, activeVehicleId]
  );

  const maintenanceStats = useMemo(() => {
    const multiplier = unit === "km" ? 1.60934 : 1;

    return (Object.keys(vehicleSettings) as ServiceCategory[]).map(category => {
      const settings = vehicleSettings[category];
      const categoryRecords = activeRecords.filter(r => r.category === category);
      const latestRecord = categoryRecords.length > 0 
        ? categoryRecords.sort((a, b) => b.mileage - a.mileage)[0] 
        : null;
      
      const lastServiceMileage = latestRecord ? latestRecord.mileage : 0;
      const milesSinceService = latestRecord ? currentMileage - lastServiceMileage : 0;
      const interval = Math.round(settings.interval * multiplier);
      
      return {
        category,
        lastServiceMileage,
        milesSinceService,
        interval,
        lastDate: latestRecord ? new Date(latestRecord.date).toLocaleDateString() : "Never",
        icon: CATEGORY_ICONS[category] || ShieldCheck,
        visible: settings.visible,
        notificationsEnabled: settings.notificationsEnabled,
        alertThreshold: settings.alertThreshold
      };
    });
  }, [activeRecords, currentMileage, unit, vehicleSettings]);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "service", label: "Service", icon: History },
    { id: "record", label: "Record", icon: ScanLine },
    { id: "settings", label: "Settings", icon: SettingsIcon },
  ];

  const getDashboardStats = () => {
    const items = maintenanceStats.filter(s => s.visible);
    const criticalCount = items.filter(s => (s.milesSinceService / s.interval) > 0.85).length;
    const dueSoonCount = items.filter(s => (s.milesSinceService / s.interval) > 0.60 && (s.milesSinceService / s.interval) <= 0.85).length;

    const totalServicesThisYear = activeRecords.filter(r => {
      const date = new Date(r.date);
      return date.getFullYear() === new Date().getFullYear();
    }).length;

    return { criticalCount, dueSoonCount, totalServicesThisYear };
  };

  const { criticalCount, dueSoonCount, totalServicesThisYear } = getDashboardStats();

  const handleTabChange = (tab: View) => {
    setActiveTab(tab);
    setSelectedCategoryDetail(null);
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-24 md:pb-8 flex flex-col">
      <Toaster position="top-center" />
      
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-between py-4 border-b border-border/50 md:border-b-0 gap-2">
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-sm">
                <Car className="w-6 h-6" />
              </div>
              <div className="hidden lg:block">
                <h1 className="text-xl font-bold tracking-tight leading-none">AutoLog</h1>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mt-1">Car Care Pro</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-1 bg-muted/50 p-1 rounded-xl shrink-0">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleTabChange(item.id as View)}
                  className={`px-3 lg:px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                    activeTab === item.id || (item.id === "settings" && (activeTab === "profile" || activeTab === "garage"))
                      ? "bg-background text-foreground shadow-sm" 
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="hidden lg:inline">{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2 ml-auto">
              <VehicleSelector 
                vehicles={vehicles.map(v => ({ id: v.id, year: v.year, make: v.make, model: v.model, mileage: v.currentMileage }))} 
                activeVehicleId={activeVehicleId}
                onSelect={(id) => setActiveVehicleId(id)}
                onAddVehicle={() => setActiveTab("garage")}
              />
              <div className="bg-muted px-2 lg:px-3 py-1.5 rounded-lg flex items-center gap-2 border border-border">
                <Gauge className="w-4 h-4 text-primary" />
                <input 
                  type="number"
                  value={currentMileage}
                  onChange={(e) => updateCurrentMileage(parseInt(e.target.value) || 0)}
                  className="bg-transparent font-bold text-sm w-16 lg:w-20 outline-none"
                  placeholder="Mileage"
                />
                <span className="text-[10px] text-muted-foreground font-bold uppercase">{unit}</span>
              </div>
            </div>
          </div>

          <nav className="flex md:hidden items-center justify-around py-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id as View)}
                className={`flex flex-col items-center gap-1 transition-colors relative ${
                  activeTab === item.id || (item.id === "settings" && (activeTab === "profile" || activeTab === "garage")) ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
                {(activeTab === item.id || (item.id === "settings" && (activeTab === "profile" || activeTab === "garage"))) && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute -bottom-3 left-0 right-0 h-0.5 bg-primary"
                  />
                )}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6">
        <AnimatePresence mode="wait">
          {activeTab === "dashboard" && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-6"
            >
              {selectedCategoryDetail ? (
                <CategoryDetailView
                  category={selectedCategoryDetail}
                  records={activeRecords.filter(r => r.category === selectedCategoryDetail)}
                  unit={unit}
                  interval={vehicleSettings[selectedCategoryDetail]?.interval || 0}
                  currentValue={maintenanceStats.find(s => s.category === selectedCategoryDetail)?.milesSinceService || 0}
                  onBack={() => setSelectedCategoryDetail(null)}
                  onAddRecord={() => {
                    setEditingRecord(null);
                    setShowForm(true);
                  }}
                  onEditRecord={editRecord}
                  onDeleteRecord={deleteRecord}
                />
              ) : (
                <>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4">
                    <div>
                      <h2 className="text-2xl font-bold">Maintenance Dashboard</h2>
                      <p className="text-muted-foreground text-sm">Real-time tracking of your vehicle health.</p>
                    </div>
                    <button 
                      onClick={() => setShowManageItems(true)}
                      className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Manage Items
                    </button>
                  </div>

                  {/* Quick Stats Summary */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Critical</p>
                      <p className={`text-xl font-black ${criticalCount > 0 ? 'text-destructive' : 'text-muted-foreground/30'}`}>
                        {criticalCount}
                      </p>
                    </div>
                    <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Due Soon</p>
                      <p className={`text-xl font-black ${dueSoonCount > 0 ? 'text-orange-500' : 'text-muted-foreground/30'}`}>
                        {dueSoonCount}
                      </p>
                    </div>
                    <div className="bg-card border border-border rounded-2xl p-4 shadow-sm">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Logs YTD</p>
                      <p className="text-xl font-black text-primary">
                        {totalServicesThisYear}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {maintenanceStats.filter(s => s.visible).map((stat) => (
                      <MaintenanceCard
                        key={stat.category}
                        title={stat.category}
                        icon={stat.icon}
                        currentValue={stat.milesSinceService}
                        maxValue={stat.interval}
                        unit={unit}
                        lastServiceDate={stat.lastDate}
                        onOpenSettings={() => setEditingCategory(stat.category)}
                        onClick={() => setSelectedCategoryDetail(stat.category)}
                        notificationsEnabled={stat.notificationsEnabled}
                      />
                    ))}
                  </div>

                  {maintenanceStats.filter(s => s.visible).length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 bg-muted/20 rounded-3xl border-2 border-dashed border-border text-center px-6">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                        <LayoutDashboard className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <h3 className="text-lg font-bold">Your dashboard is empty</h3>
                      <p className="text-sm text-muted-foreground max-w-xs mt-2">
                        Click "Manage Items" above to select which maintenance categories you want to track.
                      </p>
                      <button 
                        onClick={() => setShowManageItems(true)}
                        className="mt-6 px-6 h-11 bg-primary text-primary-foreground rounded-xl font-bold"
                      >
                        Add Your First Item
                      </button>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          )}

          {activeTab === "service" && (
            <motion.div 
              key="service"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Service Records</h2>
                  <p className="text-muted-foreground text-sm">A full log of your vehicle's maintenance history.</p>
                </div>
                <button 
                  onClick={() => setShowForm(true)}
                  className="bg-primary text-primary-foreground p-3 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-transform flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  <span className="text-sm font-bold">Manual Log</span>
                </button>
              </div>

              <ServiceRecordList 
                records={activeRecords} 
                onDelete={deleteRecord} 
                onEdit={editRecord}
                unit={unit} 
              />
            </motion.div>
          )}

          {activeTab === "record" && (
            <motion.div 
              key="record"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
            >
              <RecordScanner />
            </motion.div>
          )}

          {activeTab === "settings" && (
            <motion.div 
              key="settings"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
            >
              <Settings 
                unit={unit} 
                setUnit={setUnit} 
                theme={theme}
                setTheme={setTheme}
                userName={userData.name}
                onNavigateToProfile={() => setActiveTab("profile")}
                onNavigateToGarage={() => setActiveTab("garage")}
              />
            </motion.div>
          )}

          {activeTab === "profile" && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
            >
              <Profile 
                userData={userData} 
                setUserData={setUserData} 
                onBack={() => setActiveTab("settings")} 
              />
            </motion.div>
          )}

          {activeTab === "garage" && (
            <motion.div 
              key="garage"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
            >
              <VehicleManager 
                vehicles={vehicles} 
                setVehicles={setVehicles} 
                onBack={() => setActiveTab("settings")} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {activeTab === "service" && (
        <button 
          onClick={() => setShowForm(true)}
          className="fixed bottom-6 right-6 z-50 bg-primary text-primary-foreground w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform sm:hidden"
        >
          <Plus className="w-7 h-7" />
        </button>
      )}

      {showForm && (
        <ServiceRecordForm 
          onClose={() => {
            setShowForm(false);
            setEditingRecord(null);
          }}
          onSubmit={handleSaveRecord}
          currentMileage={currentMileage}
          unit={unit}
          initialData={editingRecord || undefined}
        />
      )}

      {editingCategory && (
        <MaintenanceItemSettings 
          category={editingCategory}
          settings={vehicleSettings[editingCategory]}
          onSave={(settings) => updateCategorySettings(editingCategory, settings)}
          onClose={() => setEditingCategory(null)}
          unit={unit}
        />
      )}

      {showManageItems && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <div className="bg-card w-full max-w-md border border-border rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h2 className="text-xl font-bold">Manage Dashboard Items</h2>
              <button 
                onClick={() => setShowManageItems(false)}
                className="p-2 hover:bg-muted rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-2 max-h-[60vh] overflow-y-auto">
              {(Object.keys(vehicleSettings) as ServiceCategory[]).map(cat => (
                <div key={cat} className="flex items-center justify-between p-3 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-muted rounded-lg">
                      {React.createElement(CATEGORY_ICONS[cat] || ShieldCheck, { className: "w-4 h-4" })}
                    </div>
                    <span className="font-bold">{cat}</span>
                  </div>
                  <Switch.Root
                    checked={vehicleSettings[cat].visible}
                    onCheckedChange={(checked) => updateCategorySettings(cat, { ...vehicleSettings[cat], visible: checked })}
                    className="w-11 h-6 bg-muted rounded-full relative shadow-inner focus:outline-none data-[state=checked]:bg-primary transition-colors cursor-pointer"
                  >
                    <Switch.Thumb className="block w-5 h-5 bg-white rounded-full shadow-lg transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px]" />
                  </Switch.Root>
                </div>
              ))}
            </div>
            <div className="p-6 border-t border-border">
              <button 
                onClick={() => setShowManageItems(false)}
                className="w-full h-11 bg-primary text-primary-foreground font-bold rounded-xl"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
