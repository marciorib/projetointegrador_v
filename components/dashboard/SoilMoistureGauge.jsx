import React from "react";
import { motion } from "framer-motion";

export default function SoilMoistureGauge({ value, min, max }) {
  const percentage = Math.min(100, Math.max(0, value));
  const isLow = value < min;
  const isHigh = value > max;
  
  const getColor = () => {
    if (isLow) return "text-destructive";
    return "text-primary";
  };

  const getBarColor = () => {
    if (isLow) return "bg-destructive";
    if (isHigh) return "bg-chart-2";
    return "bg-primary";
  };

  const getStatus = () => {
    if (isLow) return "Solo Seco — Irrigação Necessária";
    if (isHigh) return "Solo Úmido — Irrigação Desnecessária";
    return "Umidade Adequada";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl bg-card border border-border p-5 shadow-sm"
    >
      <h3 className="text-sm font-semibold text-foreground font-heading mb-4">
        Umidade do Solo (Sensor Capacitativo)
      </h3>

      <div className="flex items-center justify-center mb-4">
        <div className="relative w-40 h-40">
          <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
            <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(var(--muted))" strokeWidth="10" />
            <motion.circle
              cx="60" cy="60" r="50"
              fill="none"
              stroke={isLow ? "hsl(var(--destructive))" : "hsl(var(--primary))"}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${percentage * 3.14} 314`}
              initial={{ strokeDasharray: "0 314" }}
              animate={{ strokeDasharray: `${percentage * 3.14} 314` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-3xl font-bold font-heading ${getColor()}`}>{value}%</span>
            <span className="text-xs text-muted-foreground font-body">umidade</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-body">
          <span className="text-muted-foreground">0%</span>
          <span className="text-muted-foreground">100%</span>
        </div>
        <div className="relative h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className={`absolute top-0 left-0 h-full rounded-full ${getBarColor()}`}
          />
          <div className="absolute top-0 h-full w-0.5 bg-destructive/50" style={{ left: `${min}%` }} />
          <div className="absolute top-0 h-full w-0.5 bg-chart-2/50" style={{ left: `${max}%` }} />
        </div>
        <div className="flex items-center justify-between text-xs font-body">
          <span className="text-destructive">Min: {min}%</span>
          <span className={`font-medium ${isLow ? "text-destructive" : "text-primary"}`}>{getStatus()}</span>
          <span className="text-chart-2">Max: {max}%</span>
        </div>
      </div>
    </motion.div>
  );
}
📄 pages/Dashboard.jsx
import React from "react";
import { Thermometer, Droplets, Sun, Gauge, Sprout } from "lucide-react";
import { motion } from "framer-motion";

import SensorCard from "../components/dashboard/SensorCard";
import PumpStatus from "../components/dashboard/PumpStatus";
import SensorChart from "../components/dashboard/SensorChart";
import IrrigationLog from "../components/dashboard/IrrigationLog";
import ConnectionStatus from "../components/dashboard/ConnectionStatus";
import SoilMoistureGauge from "../components/dashboard/SoilMoistureGauge";

import { CURRENT_READINGS, SENSOR_HISTORY, IRRIGATION_LOG, THRESHOLDS } from "../lib/sensorData";

export default function Dashboard() {
  const data = CURRENT_READINGS;
  const history = SENSOR_HISTORY;
  
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Sprout className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold font-heading text-foreground tracking-tight">HortaSync</h1>
                <p className="text-xs text-muted-foreground font-body">Projeto Integrador V — UNIVESP · Engenharia de Computação</p>
              </div>
            </div>
            <ConnectionStatus status={data.connectionStatus} battery={data.batteryLevel} />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <PumpStatus active={data.pumpActive} lastActivation={data.pumpLastActivation} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <SensorCard icon={Thermometer} label="Temperatura" value={data.temperature} unit="°C" color="bg-red-500" subtitle="BME280 · Faixa ideal: 20-30°C" alert={data.temperature > THRESHOLDS.temperatureMax} />
          <SensorCard icon={Droplets} label="Umidade do Ar" value={data.humidity} unit="%" color="bg-blue-500" subtitle="BME280 · Faixa ideal: 40-70%" alert={data.humidity < THRESHOLDS.humidityMin} />
          <SensorCard icon={Sun} label="Luminosidade" value={data.luminosity} unit="lux" color="bg-amber-500" subtitle="Sensor LDR · Pleno sol > 800 lux" />
          <SensorCard icon={Gauge} label="Pressão Atmosférica" value={data.pressure} unit="hPa" color="bg-violet-500" subtitle="BME280 · Normal: 1013 hPa" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <SoilMoistureGauge value={data.soilMoisture} min={THRESHOLDS.soilMoistureMin} max={THRESHOLDS.soilMoistureMax} />
          <IrrigationLog logs={IRRIGATION_LOG} />
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <h2 className="text-sm font-semibold text-foreground font-heading mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Histórico das Últimas 24 Horas
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <SensorChart title="Temperatura (°C)" data={history} dataKey="temperature" color="#ef4444" unit="°C" gradientId="tempGrad" />
            <SensorChart title="Umidade do Ar (%)" data={history} dataKey="humidity" color="#3b82f6" unit="%" gradientId="humGrad" />
            <SensorChart title="Luminosidade (lux)" data={history} dataKey="luminosity" color="#f59e0b" unit=" lux" gradientId="luxGrad" />
            <SensorChart title="Umidade do Solo (%)" data={history} dataKey="soilMoisture" color="#22c55e" unit="%" gradientId="soilGrad" />
          </div>
        </motion.div>

        <footer className="text-center py-6 border-t border-border mt-8">
          <p className="text-xs text-muted-foreground font-body">HortaSync — Sistema de Irrigação Automatizada</p>
          <p className="text-xs text-muted-foreground font-body mt-1">Projeto Integrador V · UNIVESP · Engenharia de Computação · 2026</p>
          <p className="text-xs text-muted-foreground/60 font-body mt-1">Sensores: BME280 (Temp/Umidade/Pressão) · LDR (Luminosidade) · Capacitativo (Solo) · Bomba d'Água</p>
        </footer>
      </main>
    </div>
  );
}
