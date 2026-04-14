// Dados fixos simulados dos sensores para ilustração do protótipo
// Em produção, estes dados viriam via Bluetooth/Wireless do ESP32

export const CURRENT_READINGS = {
  temperature: 27.4,       // °C - BME280
  humidity: 62.3,          // % - BME280 (umidade do ar)
  pressure: 1013.25,       // hPa - BME280
  luminosity: 743,         // lux - Sensor de luminosidade
  soilMoisture: 38,        // % - Sensor capacitativo de umidade do solo
  pumpActive: true,        // Status da bomba d'água
  pumpLastActivation: "2026-04-14T08:30:00",
  connectionStatus: "connected", // bluetooth/wireless
  batteryLevel: 87,
};

export const SENSOR_HISTORY = (() => {
  const hours = [];
  const now = new Date("2026-04-14T10:00:00");
  
  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    const hour = time.getHours();
    
    const tempBase = hour >= 6 && hour <= 18 
      ? 22 + (hour - 6) * 0.8 
      : 18 + Math.sin(hour * 0.3) * 2;
    
    const humBase = 80 - (tempBase - 18) * 2;
    
    const luxBase = hour >= 6 && hour <= 18
      ? Math.sin(((hour - 6) / 12) * Math.PI) * 900
      : 0;
    
    const soilBase = hour >= 8 && hour <= 10 ? 65 - (hour - 8) * 5 : 
                     hour >= 10 && hour <= 14 ? 45 - (hour - 10) * 3 :
                     hour >= 14 && hour <= 16 ? 35 :
                     hour >= 16 ? 35 + (hour - 16) * 4 : 70;
    
    hours.push({
      time: `${String(hour).padStart(2, '0')}:00`,
      temperature: +(tempBase + (Math.random() - 0.5) * 2).toFixed(1),
      humidity: +(humBase + (Math.random() - 0.5) * 5).toFixed(1),
      luminosity: Math.max(0, Math.round(luxBase + (Math.random() - 0.5) * 50)),
      soilMoisture: Math.max(20, Math.min(80, Math.round(soilBase + (Math.random() - 0.5) * 5))),
    });
  }
  
  return hours;
})();

export const IRRIGATION_LOG = [
  { time: "08:30", duration: "5 min", reason: "Umidade do solo abaixo de 40%", soilBefore: 35, soilAfter: 68 },
  { time: "14:15", duration: "3 min", reason: "Temperatura alta + solo seco", soilBefore: 32, soilAfter: 55 },
  { time: "06:00", duration: "4 min", reason: "Irrigação programada (manhã)", soilBefore: 42, soilAfter: 72 },
];

export const THRESHOLDS = {
  soilMoistureMin: 40,
  soilMoistureMax: 75,
  temperatureMax: 35,
  humidityMin: 30,
};
