import React from "react";
import { motion } from "framer-motion";
import { Droplets, Power } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function PumpStatus({ active, lastActivation }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative overflow-hidden rounded-2xl border p-5 shadow-sm transition-all ${
        active 
          ? "bg-primary/5 border-primary/30" 
          : "bg-card border-border"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`relative w-14 h-14 rounded-xl flex items-center justify-center ${
            active ? "bg-primary" : "bg-muted"
          }`}>
            <Droplets className={`w-7 h-7 ${active ? "text-white" : "text-muted-foreground"}`} />
            {active && (
              <motion.div
                animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-xl bg-primary"
              />
            )}
          </div>
          
          <div>
            <p className="text-sm font-medium text-muted-foreground font-body">Bomba d'Água</p>
            <div className="flex items-center gap-2 mt-1">
              <div className={`w-2.5 h-2.5 rounded-full ${
                active ? "bg-primary animate-pulse" : "bg-muted-foreground/40"
              }`} />
              <span className="text-lg font-bold font-heading text-foreground">
                {active ? "Irrigando" : "Desligada"}
              </span>
            </div>
            {lastActivation && (
              <p className="text-xs text-muted-foreground mt-1 font-body">
                Última ativação: {format(new Date(lastActivation), "dd/MM 'às' HH:mm", { locale: ptBR })}
              </p>
            )}
          </div>
        </div>

        <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium font-body ${
          active 
            ? "bg-primary/10 text-primary" 
            : "bg-muted text-muted-foreground"
        }`}>
          <Power className="w-4 h-4" />
          {active ? "ATIVA" : "INATIVA"}
        </div>
      </div>

      {active && (
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 60, ease: "linear" }}
          className="absolute bottom-0 left-0 h-1 bg-primary/40 rounded-full"
        />
      )}
    </motion.div>
  );
}