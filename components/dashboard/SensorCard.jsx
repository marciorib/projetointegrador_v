// Dados fixos simulados dos sensores para ilustração do protótipo
// Em produção, estes dados viriam via Bluetooth/Wireless do ESP32


import React from "react";
import { motion } from "framer-motion";

export default function SensorCard({ icon: Icon, label, value, unit, color, subtitle, alert }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl bg-card border border-border p-5 shadow-sm hover:shadow-md transition-shadow"
    >
      {alert && (
        <div className="absolute top-3 right-3">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-destructive" />
          </span>
        </div>
      )}
      
      <div className="flex items-start gap-4">
        <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-muted-foreground font-body">{label}</p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-3xl font-bold font-heading tracking-tight text-foreground">
              {value}
            </span>
            <span className="text-sm font-medium text-muted-foreground">{unit}</span>
          </div>
          {subtitle && (
            <p className="text-xs text-muted-foreground mt-1.5 font-body">{subtitle}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}