import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Car, ArrowLeft, Plus, Trash2, Save, ChevronRight } from "lucide-react";
import { toast } from "sonner";

export interface Vehicle {
  id: string;
  year: string;
  make: string;
  model: string;
  currentMileage: number;
}

interface VehicleManagerProps {
  vehicles: Vehicle[];
  setVehicles: (vehicles: Vehicle[]) => void;
  onBack: () => void;
}

export const VehicleManager: React.FC<VehicleManagerProps> = ({ vehicles, setVehicles, onBack }) => {
  const [editingId, setEditingId] = useState<string | "new" | null>(null);

  const { register, handleSubmit, reset, setValue } = useForm<Omit<Vehicle, "id">>();

  const startEdit = (vehicle: Vehicle) => {
    setEditingId(vehicle.id);
    setValue("year", vehicle.year);
    setValue("make", vehicle.make);
    setValue("model", vehicle.model);
    setValue("currentMileage", vehicle.currentMileage);
  };

  const startNew = () => {
    setEditingId("new");
    reset({
      year: new Date().getFullYear().toString(),
      make: "",
      model: "",
      currentMileage: 0
    });
  };

  const onSubmit = (data: Omit<Vehicle, "id">) => {
    if (editingId === "new") {
      const newVehicle: Vehicle = {
        ...data,
        id: Math.random().toString(36).substr(2, 9)
      };
      setVehicles([...vehicles, newVehicle]);
      toast.success("Vehicle added");
    } else {
      setVehicles(vehicles.map(v => v.id === editingId ? { ...data, id: v.id } : v));
      toast.success("Vehicle updated");
    }
    setEditingId(null);
  };

  const deleteVehicle = (id: string) => {
    if (vehicles.length <= 1) {
      toast.error("You must have at least one vehicle");
      return;
    }
    setVehicles(vehicles.filter(v => v.id !== id));
    toast.info("Vehicle removed");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-muted rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold">Vehicle Profile</h2>
          <p className="text-muted-foreground text-sm">Manage your garage and vehicle data.</p>
        </div>
      </div>

      {editingId ? (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-lg font-bold">{editingId === "new" ? "Add New Vehicle" : "Edit Vehicle"}</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Year</label>
                <input {...register("year", { required: true })} className="w-full h-10 px-3 bg-muted/50 border border-border rounded-lg focus:outline-none" placeholder="2022" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Make</label>
                <input {...register("make", { required: true })} className="w-full h-10 px-3 bg-muted/50 border border-border rounded-lg focus:outline-none" placeholder="Toyota" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Model</label>
                <input {...register("model", { required: true })} className="w-full h-10 px-3 bg-muted/50 border border-border rounded-lg focus:outline-none" placeholder="Camry" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Current Mileage</label>
                <input type="number" {...register("currentMileage", { valueAsNumber: true, required: true })} className="w-full h-10 px-3 bg-muted/50 border border-border rounded-lg focus:outline-none" />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button type="button" onClick={() => setEditingId(null)} className="flex-1 h-11 border border-border rounded-xl font-bold">Cancel</button>
              <button type="submit" className="flex-1 h-11 bg-primary text-primary-foreground rounded-xl font-bold shadow-lg shadow-primary/20">Save Vehicle</button>
            </div>
          </div>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {vehicles.map((v) => (
              <div key={v.id} className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between group hover:border-primary/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Car className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold">{v.year} {v.make} {v.model}</h4>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-primary mt-1">
                      {v.currentMileage.toLocaleString()} Odometer
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => startEdit(v)} className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <button onClick={() => deleteVehicle(v.id)} className="p-2 hover:bg-red-500/10 rounded-lg transition-colors text-red-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={startNew}
            className="w-full h-14 border-2 border-dashed border-border rounded-2xl flex items-center justify-center gap-2 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all group"
          >
            <Plus className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="font-bold">Add Another Vehicle</span>
          </button>
        </div>
      )}
    </div>
  );
};
