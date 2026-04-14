import React from "react";
import { Wifi, Battery, Bluetooth } from "lucide-react";

export default function ConnectionStatus({ status, battery }) {
  const isConnected = status === "connected";

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-1.5">
        <Bluetooth className={`w-4 h-4 ${isConnected ? "text-primary" : "text-muted-foreground"}`} />
        <span className={`text-xs font-medium font-body ${isConnected ? "text-primary" : "text-destructive"}`}>
          {isConnected ? "Conectado" : "Desconectado"}
        </span>
      </div>
      
      <div className="w-px h-4 bg-border" />
      
      <div className="flex items-center gap-1.5">
        <Wifi className={`w-4 h-4 ${isConnected ? "text-primary" : "text-muted-foreground"}`} />
        <span className="text-xs font-medium text-muted-foreground font-body">Wi-Fi</span>
      </div>
      
      <div className="w-px h-4 bg-border" />
      
      <div className="flex items-center gap-1.5">
        <Battery className="w-4 h-4 text-primary" />
        <span className="text-xs font-medium text-muted-foreground font-body">{battery}%</span>
      </div>
    </div>
  );
}