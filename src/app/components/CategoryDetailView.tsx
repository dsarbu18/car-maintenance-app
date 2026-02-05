import React from "react";
import { ServiceRecord, ServiceCategory } from "./ServiceRecordForm";
import { ServiceRecordList } from "./ServiceRecordList";
import { 
  ArrowLeft, 
  Wrench, 
  TrendingDown, 
  TrendingUp, 
  AlertTriangle,
  Calendar,
  Plus
} from "lucide-react";
import { motion } from "motion/react";

interface CategoryDetailViewProps {
  category: ServiceCategory;
  records: ServiceRecord[];
  unit: string;
  interval: number;
  currentValue: number;
  onBack: () => void;
  onAddRecord: () => void;
  onEditRecord: (record: ServiceRecord) => void;
  onDeleteRecord: (id: string) => void;
}

export const CategoryDetailView: React.FC<CategoryDetailViewProps> = ({
  category,
  records,
  unit,
  interval,
  currentValue,
  onBack,
  onAddRecord,
  onEditRecord,
  onDeleteRecord,
}) => {
  const sortedRecords = [...records].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const lastRecord = sortedRecords[0];
  const percentage = Math.min(Math.max((currentValue / interval) * 100, 0), 100);

  // Calculate stats
  const totalRecords = records.length;
  const avgMileage = totalRecords > 1 
    ? Math.round((sortedRecords[0].mileage - sortedRecords[totalRecords - 1].mileage) / (totalRecords - 1))
    : null;

  return (
    <div className="space-y-6 pb-10">
      <div className="flex items-center gap-4">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-muted rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold">{category}</h2>
          <p className="text-muted-foreground text-sm">Detailed maintenance history and insights.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Status Card */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-4">Current Status</p>
          <div className="flex items-end justify-between">
            <div className="space-y-1">
              <h3 className={`text-2xl font-black ${
                percentage > 85 ? "text-destructive" : percentage > 60 ? "text-orange-500" : "text-green-500"
              }`}>
                {Math.round(percentage)}%
              </h3>
              <p className="text-xs text-muted-foreground">Of interval used</p>
            </div>
            {percentage > 80 ? (
              <AlertTriangle className="w-8 h-8 text-destructive opacity-50 mb-1" />
            ) : (
              <Wrench className="w-8 h-8 text-primary opacity-50 mb-1" />
            )}
          </div>
        </div>

        {/* Next Service Card */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-4">Due Remaining</p>
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-foreground">
              {Math.max(0, interval - currentValue).toLocaleString()} <span className="text-sm font-bold text-muted-foreground">{unit}</span>
            </h3>
            <p className="text-xs text-muted-foreground">Until next {category.toLowerCase()}</p>
          </div>
        </div>

        {/* Average Card */}
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-4">Average Interval</p>
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-foreground">
              {avgMileage ? `${avgMileage.toLocaleString()} ` : "--- "}
              <span className="text-sm font-bold text-muted-foreground">{unit}</span>
            </h3>
            <p className="text-xs text-muted-foreground">Based on your history</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center pt-4">
        <h3 className="text-lg font-bold">Service Records</h3>
        <button 
          onClick={onAddRecord}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-xs font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all"
        >
          <Plus className="w-4 h-4" />
          Add Record
        </button>
      </div>

      <ServiceRecordList 
        records={records}
        onDelete={onDeleteRecord}
        onEdit={onEditRecord}
        unit={unit}
      />
      
      {records.length === 0 && (
        <div className="py-20 flex flex-col items-center justify-center bg-muted/10 border-2 border-dashed border-border rounded-3xl text-center">
          <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-4">
            <Calendar className="w-8 h-8 text-muted-foreground" />
          </div>
          <h4 className="font-bold">No records found</h4>
          <p className="text-xs text-muted-foreground max-w-[200px] mt-2">
            You haven't logged any {category.toLowerCase()} services yet.
          </p>
        </div>
      )}
    </div>
  );
};
