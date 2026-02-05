import React, { useState } from "react";
import { Car, ChevronDown, Plus, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export interface Vehicle {
  id: string;
  year: string;
  make: string;
  model: string;
  mileage: number;
}

interface VehicleSelectorProps {
  vehicles: Vehicle[];
  activeVehicleId: string;
  onSelect: (id: string) => void;
  onAddVehicle: () => void;
}

export const VehicleSelector: React.FC<VehicleSelectorProps> = ({ 
  vehicles, 
  activeVehicleId, 
  onSelect,
  onAddVehicle
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const activeVehicle = vehicles.find(v => v.id === activeVehicleId) || vehicles[0];

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-lg border border-border hover:bg-muted/80 transition-colors"
      >
        <Car className="w-4 h-4 text-primary" />
        <span className="text-sm font-bold truncate max-w-[100px] md:max-w-none">
          {activeVehicle ? `${activeVehicle.year} ${activeVehicle.make}` : "Select Car"}
        </span>
        <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setIsOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 top-full mt-2 w-56 bg-card border border-border rounded-xl shadow-xl z-50 overflow-hidden"
            >
              <div className="p-2 space-y-1">
                {vehicles.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => {
                      onSelect(v.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-sm transition-colors ${
                      v.id === activeVehicleId 
                        ? "bg-primary/10 text-primary font-bold" 
                        : "hover:bg-muted"
                    }`}
                  >
                    <div className="truncate">
                      <p className="truncate">{v.year} {v.make} {v.model}</p>
                      <p className="text-[10px] opacity-70">{v.mileage.toLocaleString()} mi</p>
                    </div>
                    {v.id === activeVehicleId && <Check className="w-4 h-4" />}
                  </button>
                ))}
                
                <div className="h-px bg-border my-1" />
                
                <button
                  onClick={() => {
                    onAddVehicle();
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-sm text-primary font-bold hover:bg-primary/5 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add New Vehicle
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
