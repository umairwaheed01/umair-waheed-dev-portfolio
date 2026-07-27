import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Power, Radio, Thermometer, Droplets, Zap, Activity, RefreshCw, CheckCircle2, ShieldAlert } from 'lucide-react';

export const IoTInteractiveSimulator: React.FC = () => {
  const [livingRoomLight, setLivingRoomLight] = useState(true);
  const [airConditioner, setAirConditioner] = useState(false);
  const [smartFan, setSmartFan] = useState(true);
  const [temperature, setTemperature] = useState(24.2);
  const [humidity, setHumidity] = useState(48);
  const [mqttLogs, setMqttLogs] = useState<string[]>([
    "[10:04:12] MQTT Connected to HiveMQ Cloud Broker",
    "[10:04:12] Subscribed to topic: home/living_room/telemetry",
    "[10:04:15] ESP32 Heartbeat OK (RSSI: -54 dBm, IP: 192.168.1.105)"
  ]);

  // Simulate real-time sensor fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setTemperature(prev => +(prev + (Math.random() * 0.4 - 0.2)).toFixed(1));
      setHumidity(prev => Math.min(60, Math.max(35, prev + Math.floor(Math.random() * 3 - 1))));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const toggleDevice = (name: string, currentState: boolean, setter: (val: boolean) => void, topic: string) => {
    const newState = !currentState;
    setter(newState);
    const time = new Date().toLocaleTimeString();
    const payload = newState ? "RELAY_ON" : "RELAY_OFF";
    const newLog = `[${time}] PUB -> ${topic} : {"cmd": "${payload}"} (Latency: 28ms)`;
    setMqttLogs(prev => [newLog, ...prev.slice(0, 5)]);
  };

  return (
    <div className="bg-neutral-900 text-white p-6 rounded-3xl border border-neutral-800 shadow-2xl font-sans">
      
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-neutral-800 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
            <Radio className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-white">HiveMQ Cloud MQTT Live Telemetry</h4>
            <p className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              ESP32 Microcontroller Connected (TLS 1.3)
            </p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full bg-neutral-800 text-[10px] font-mono text-neutral-300 border border-neutral-700">
          Latency: 28ms
        </span>
      </div>

      {/* Sensor Gauge Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
        <div className="p-3.5 rounded-2xl bg-neutral-800/60 border border-neutral-700/50 flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
            <Thermometer className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] text-neutral-400 font-medium">Ambient Temp</p>
            <p className="text-base font-bold font-mono text-amber-400">{temperature} °C</p>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-neutral-800/60 border border-neutral-700/50 flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400">
            <Droplets className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] text-neutral-400 font-medium">Humidity</p>
            <p className="text-base font-bold font-mono text-sky-400">{humidity} %</p>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-neutral-800/60 border border-neutral-700/50 flex items-center gap-3 col-span-2 sm:col-span-1">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] text-neutral-400 font-medium">Power Load</p>
            <p className="text-base font-bold font-mono text-emerald-400">
              {(livingRoomLight ? 12 : 0) + (airConditioner ? 850 : 0) + (smartFan ? 45 : 0)} W
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Switch Controls */}
      <p className="text-xs font-bold text-neutral-300 mb-3">Interactive Hardware Relay Controls (Click to test MQTT pub):</p>
      <div className="grid grid-cols-3 gap-3 mb-6">
        
        {/* Switch 1 */}
        <button
          onClick={() => toggleDevice("Living Room Light", livingRoomLight, setLivingRoomLight, "home/living_room/light")}
          className={`p-3.5 rounded-2xl border text-left transition-all ${
            livingRoomLight
              ? 'bg-amber-500/20 border-amber-500/50 text-white shadow-lg shadow-amber-500/10'
              : 'bg-neutral-800/40 border-neutral-700/50 text-neutral-400 hover:bg-neutral-800'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <Power className={`w-4 h-4 ${livingRoomLight ? 'text-amber-400' : 'text-neutral-500'}`} />
            <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded-full ${
              livingRoomLight ? 'bg-amber-500/30 text-amber-300' : 'bg-neutral-700 text-neutral-400'
            }`}>
              {livingRoomLight ? 'ON' : 'OFF'}
            </span>
          </div>
          <p className="font-bold text-xs leading-tight">Smart Light</p>
          <p className="text-[9px] opacity-70 mt-0.5">GPIO 18 Relay</p>
        </button>

        {/* Switch 2 */}
        <button
          onClick={() => toggleDevice("Smart Fan", smartFan, setSmartFan, "home/living_room/fan")}
          className={`p-3.5 rounded-2xl border text-left transition-all ${
            smartFan
              ? 'bg-sky-500/20 border-sky-500/50 text-white shadow-lg shadow-sky-500/10'
              : 'bg-neutral-800/40 border-neutral-700/50 text-neutral-400 hover:bg-neutral-800'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <Activity className={`w-4 h-4 ${smartFan ? 'text-sky-400 animate-spin' : 'text-neutral-500'}`} />
            <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded-full ${
              smartFan ? 'bg-sky-500/30 text-sky-300' : 'bg-neutral-700 text-neutral-400'
            }`}>
              {smartFan ? 'ON' : 'OFF'}
            </span>
          </div>
          <p className="font-bold text-xs leading-tight">Ceiling Fan</p>
          <p className="text-[9px] opacity-70 mt-0.5">GPIO 19 Relay</p>
        </button>

        {/* Switch 3 */}
        <button
          onClick={() => toggleDevice("Air Conditioner", airConditioner, setAirConditioner, "home/living_room/ac")}
          className={`p-3.5 rounded-2xl border text-left transition-all ${
            airConditioner
              ? 'bg-emerald-500/20 border-emerald-500/50 text-white shadow-lg shadow-emerald-500/10'
              : 'bg-neutral-800/40 border-neutral-700/50 text-neutral-400 hover:bg-neutral-800'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <Power className={`w-4 h-4 ${airConditioner ? 'text-emerald-400' : 'text-neutral-500'}`} />
            <span className={`text-[9px] font-bold font-mono px-2 py-0.5 rounded-full ${
              airConditioner ? 'bg-emerald-500/30 text-emerald-300' : 'bg-neutral-700 text-neutral-400'
            }`}>
              {airConditioner ? 'ON' : 'OFF'}
            </span>
          </div>
          <p className="font-bold text-xs leading-tight">Air Con</p>
          <p className="text-[9px] opacity-70 mt-0.5">GPIO 21 Relay</p>
        </button>

      </div>

      {/* Live Terminal Log Stream */}
      <div className="bg-black rounded-2xl p-3 border border-neutral-800 font-mono text-[10px] text-emerald-400 max-h-28 overflow-y-auto">
        <p className="text-neutral-500 pb-1 border-b border-neutral-900 mb-1 flex items-center justify-between">
          <span>Live Broker Telemetry Feed</span>
          <span className="text-neutral-600">MQTT QOS 1</span>
        </p>
        {mqttLogs.map((log, i) => (
          <p key={i} className="py-0.5 truncate">{log}</p>
        ))}
      </div>

    </div>
  );
};
