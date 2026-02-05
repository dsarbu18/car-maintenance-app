import React, { useState, useMemo } from "react";
import { ServiceRecord } from "./ServiceRecordForm";
import { Wrench, Calendar, Gauge, Trash2, Edit2, Search, Filter, ArrowUpDown } from "lucide-react";

interface ServiceRecordListProps {
  records: ServiceRecord[];
  onDelete: (id: string) => void;
  onEdit: (record: ServiceRecord) => void;
  unit: string;
}

export const ServiceRecordList: React.FC<ServiceRecordListProps> = ({
  records,
  onDelete,
  onEdit,
  unit,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "mileage">("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const filteredAndSortedRecords = useMemo(() => {
    let result = [...records];

    // Filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(r => 
        r.category.toLowerCase().includes(query) || 
        r.notes.toLowerCase().includes(query)
      );
    }

    // Sort
    result.sort((a, b) => {
      const factor = sortOrder === "asc" ? 1 : -1;
      if (sortBy === "date") {
        return (new Date(a.date).getTime() - new Date(b.date).getTime()) * factor;
      } else {
        return (a.mileage - b.mileage) * factor;
      }
    });

    return result;
  }, [records, searchQuery, sortBy, sortOrder]);

  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-muted/20 rounded-3xl border-2 border-dashed border-border">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <Wrench className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-bold text-foreground">No records yet</h3>
        <p className="text-sm text-muted-foreground max-w-[240px] mt-2">
          Start adding service records to track your car's maintenance history.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search and Sort Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text"
            placeholder="Search categories or notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-4 bg-muted/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => {
              if (sortBy === "date") setSortOrder(prev => prev === "asc" ? "desc" : "asc");
              else {
                setSortBy("date");
                setSortOrder("desc");
              }
            }}
            className={`flex items-center gap-2 px-3 h-10 rounded-xl border text-xs font-bold transition-all ${
              sortBy === "date" ? "bg-primary/10 border-primary/30 text-primary" : "bg-card border-border text-muted-foreground hover:border-primary/30"
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            Date
            <ArrowUpDown className={`w-3 h-3 ${sortBy === "date" ? "opacity-100" : "opacity-0"}`} />
          </button>
          <button 
            onClick={() => {
              if (sortBy === "mileage") setSortOrder(prev => prev === "asc" ? "desc" : "asc");
              else {
                setSortBy("mileage");
                setSortOrder("desc");
              }
            }}
            className={`flex items-center gap-2 px-3 h-10 rounded-xl border text-xs font-bold transition-all ${
              sortBy === "mileage" ? "bg-primary/10 border-primary/30 text-primary" : "bg-card border-border text-muted-foreground hover:border-primary/30"
            }`}
          >
            <Gauge className="w-3.5 h-3.5" />
            Mileage
            <ArrowUpDown className={`w-3 h-3 ${sortBy === "mileage" ? "opacity-100" : "opacity-0"}`} />
          </button>
        </div>
      </div>

      {filteredAndSortedRecords.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-muted-foreground">No records match your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredAndSortedRecords.map((record) => (
            <div 
              key={record.id}
              className="bg-card border border-border rounded-2xl p-5 shadow-sm group hover:border-primary/40 transition-all"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="inline-block px-2 py-0.5 rounded bg-muted text-muted-foreground text-[10px] font-bold uppercase tracking-wider mb-1">
                      {record.category}
                    </span>
                    <h4 className="text-base font-bold text-foreground">{record.category} Service</h4>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => onEdit(record)}
                    className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                    title="Edit record"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => onDelete(record.id)}
                    className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-all"
                    title="Delete record"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 bg-muted/30 p-4 rounded-xl">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Date Performed</p>
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{new Date(record.date).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Vehicle Mileage</p>
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Gauge className="w-4 h-4 text-primary" />
                    <span>{record.mileage.toLocaleString()} {unit}</span>
                  </div>
                </div>
              </div>

              {record.notes && (
                <div className="mt-4 pt-4 border-t border-border/50">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Service Notes</p>
                  <p className="text-sm text-foreground/80 leading-relaxed bg-muted/20 p-3 rounded-lg border border-border/30">
                    {record.notes}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
