import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Plus, X, Save } from "lucide-react";

export type ServiceCategory = 
  | "Oil Change" 
  | "Brakes" 
  | "Spark Plugs" 
  | "Air Filter" 
  | "Cabin Filter" 
  | "Tire Rotation"
  | "Other";

export interface ServiceRecord {
  id: string;
  category: ServiceCategory;
  date: string;
  mileage: number;
  notes: string;
}

interface ServiceRecordFormProps {
  onSubmit: (data: Omit<ServiceRecord, "id">) => void;
  onClose: () => void;
  currentMileage: number;
  unit: string;
  initialData?: ServiceRecord;
}

export const ServiceRecordForm: React.FC<ServiceRecordFormProps> = ({
  onSubmit,
  onClose,
  currentMileage,
  unit,
  initialData,
}) => {
  const isEditing = !!initialData;

  const { register, handleSubmit, reset, formState: { errors } } = useForm<Omit<ServiceRecord, "id">>({
    defaultValues: initialData ? {
      category: initialData.category,
      date: initialData.date,
      mileage: initialData.mileage,
      notes: initialData.notes,
    } : {
      date: new Date().toISOString().split('T')[0],
      mileage: currentMileage,
      category: "Oil Change"
    }
  });

  // Reset form when initialData changes
  useEffect(() => {
    if (initialData) {
      reset({
        category: initialData.category,
        date: initialData.date,
        mileage: initialData.mileage,
        notes: initialData.notes,
      });
    }
  }, [initialData, reset]);

  const categories: ServiceCategory[] = [
    "Oil Change",
    "Brakes",
    "Spark Plugs",
    "Air Filter",
    "Cabin Filter",
    "Tire Rotation",
    "Other",
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="bg-card w-full max-w-md border border-border rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-foreground">
              {isEditing ? "Edit Service Record" : "Add Service Record"}
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {isEditing ? "Update your existing maintenance details." : "Log a new maintenance task for your vehicle."}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-bold text-foreground flex items-center gap-2">
              Category
            </label>
            <div className="relative">
              <select
                {...register("category", { required: true })}
                className="w-full h-11 px-4 py-2 bg-muted/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                <Plus className="w-4 h-4 rotate-45" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Date</label>
              <input
                type="date"
                {...register("date", { required: true })}
                className="w-full h-11 px-4 py-2 bg-muted/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Mileage ({unit})</label>
              <input
                type="number"
                {...register("mileage", { required: true, valueAsNumber: true })}
                className="w-full h-11 px-4 py-2 bg-muted/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="0"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-foreground">Notes</label>
            <textarea
              {...register("notes")}
              rows={3}
              placeholder="What exactly was done? (e.g. Synthetic 5W-30, OEM Filter)"
              className="w-full px-4 py-3 bg-muted/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
            />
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
              className="flex-1 h-12 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
            >
              {isEditing ? <Save className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              {isEditing ? "Update" : "Save"} Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
