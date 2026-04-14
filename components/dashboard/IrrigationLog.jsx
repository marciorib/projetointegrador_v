import React from "react";
import { motion } from "framer-motion";
import { Droplets, ArrowRight } from "lucide-react";

export default function IrrigationLog({ logs }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-card border border-border p-5 shadow-sm"
    >
      <h3 className="text-sm font-semibold text-foreground font-heading mb-4">
        Histórico de Irrigação (Hoje)
      </h3>
      
      <div className="space-y-3">
        {logs.map((log, index) => (
          <div
            key={index}
            className="flex items-start gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
          >
            <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center mt-0.5">
              <Droplets className="w-4 h-4 text-primary" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold font-heading text-foreground">
                  {log.time}
                </span>
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                  {log.duration}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5 font-body">
                {log.reason}
              </p>
              <div className="flex items-center gap-1.5 mt-1.5 text-xs font-body">
                <span className="text-destructive font-medium">{log.soilBefore}%</span>
                <ArrowRight className="w-3 h-3 text-muted-foreground" />
                <span className="text-primary font-medium">{log.soilAfter}%</span>
                <span className="text-muted-foreground ml-1">umidade do solo</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}