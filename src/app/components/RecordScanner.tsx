import React, { useState, useEffect } from "react";
import { Camera, Scan, FileText, Image as ImageIcon, X, Zap } from "lucide-react";
import { motion } from "motion/react";

interface RecordScannerProps {
  onClose?: () => void;
}

export const RecordScanner: React.FC<RecordScannerProps> = ({ onClose }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);

  const handleStartScan = () => {
    setIsScanning(true);
    // Simulate a scan process
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
    }, 3000);
  };

  const reset = () => {
    setIsScanning(false);
    setScanComplete(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold">Smart Scanner</h2>
          <p className="text-muted-foreground text-sm">Scan receipts or invoices to auto-log service data.</p>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {!scanComplete ? (
        <div className="relative aspect-[3/4] w-full max-w-sm mx-auto bg-black rounded-3xl overflow-hidden shadow-2xl border-4 border-muted flex flex-col items-center justify-center">
          {isScanning ? (
            <>
              {/* Camera view simulation */}
              <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center">
                <div className="w-64 h-80 border-2 border-primary/50 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/10 animate-pulse" />
                  {/* Scanning line animation */}
                  <motion.div 
                    initial={{ top: 0 }}
                    animate={{ top: "100%" }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute left-0 right-0 h-1 bg-primary shadow-[0_0_15px_rgba(var(--primary),1)] z-10"
                  />
                  <div className="absolute inset-4 flex flex-col gap-2 opacity-20">
                    <div className="h-4 w-3/4 bg-white rounded" />
                    <div className="h-4 w-1/2 bg-white rounded" />
                    <div className="h-4 w-full bg-white rounded" />
                  </div>
                </div>
              </div>
              <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-2">
                <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full">
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
                  <span className="text-white text-xs font-bold uppercase tracking-widest">Analyzing...</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="text-center p-8 space-y-4">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-10 h-10 text-primary" />
                </div>
                <p className="text-neutral-400 text-sm font-medium">Position the invoice within the frame</p>
                <button 
                  onClick={handleStartScan}
                  className="bg-primary text-primary-foreground px-8 py-3 rounded-2xl font-bold shadow-lg hover:scale-105 active:scale-95 transition-transform flex items-center gap-2 mx-auto"
                >
                  <Scan className="w-5 h-5" />
                  Capture Invoice
                </button>
              </div>
              
              <div className="absolute bottom-6 flex gap-6">
                <button className="flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
                  <ImageIcon className="w-5 h-5 text-white" />
                  <span className="text-[10px] text-white font-bold uppercase">Gallery</span>
                </button>
                <button className="flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
                  <Zap className="w-5 h-5 text-white" />
                  <span className="text-[10px] text-white font-bold uppercase">Flash</span>
                </button>
              </div>
            </>
          )}
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card border border-border rounded-2xl p-6 text-center space-y-6"
        >
          <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto">
            <FileText className="w-8 h-8 text-green-500" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Invoice Analyzed</h3>
            <p className="text-muted-foreground text-sm mt-1">We've extracted the following details from your receipt:</p>
          </div>
          
          <div className="bg-muted/50 rounded-xl p-4 text-left space-y-3">
            <div className="flex justify-between border-b border-border/50 pb-2">
              <span className="text-xs text-muted-foreground">Service</span>
              <span className="text-xs font-bold uppercase">Oil Change</span>
            </div>
            <div className="flex justify-between border-b border-border/50 pb-2">
              <span className="text-xs text-muted-foreground">Date</span>
              <span className="text-xs font-bold">Feb 03, 2026</span>
            </div>
            <div className="flex justify-between border-b border-border/50 pb-2">
              <span className="text-xs text-muted-foreground">Cost</span>
              <span className="text-xs font-bold">$84.50</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-muted-foreground">Mileage</span>
              <span className="text-xs font-bold">54,230 mi</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={reset}
              className="flex-1 px-4 py-3 rounded-xl border border-border font-bold text-sm hover:bg-muted transition-colors"
            >
              Scan Again
            </button>
            <button 
              onClick={() => window.location.reload()} // Mock redirect to Service history
              className="flex-1 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm shadow-md hover:bg-primary/90 transition-colors"
            >
              Confirm Log
            </button>
          </div>
        </motion.div>
      )}

      <div className="bg-muted/30 border border-dashed border-border rounded-2xl p-4 flex gap-4 items-center">
        <div className="p-2 bg-background rounded-lg">
          <Zap className="w-5 h-5 text-yellow-500" />
        </div>
        <p className="text-xs text-muted-foreground">
          <strong>Tip:</strong> Ensure the receipt is flat and well-lit for the best OCR accuracy.
        </p>
      </div>
    </div>
  );
};
