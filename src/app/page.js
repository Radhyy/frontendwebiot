"use client";

import { useEffect, useState } from "react";
import { Thermometer, Droplets, Sprout, CloudRain, Sun, Activity, TrendingUp } from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts";

export default function Home() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(null);
  
  const fetchData = async () => {
    try {
      const res = await fetch("/api/data");
      if (res.ok) {
        const result = await res.json();
        // Karena API mengambil DESC, kita gunakan untuk latest, tapi untuk chart kita butuh ASC (dibalik)
        setData(result);
        setLastUpdate(new Date());
      }
    } catch (error) {
      console.error("Gagal mengambil data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // Auto-refresh setiap 5 detik
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const latest = data.length > 0 ? data[0] : null;

  // Data untuk chart (diurutkan kronologis dari kiri ke kanan)
  const chartData = [...data].reverse().map(item => {
    const d = new Date(item.created_at);
    return {
      ...item,
      time: `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`
    };
  });

  const Card = ({ title, value, unit, icon: Icon, colorClass, gradient }) => (
    <div className={`relative overflow-hidden rounded-3xl p-6 ${gradient} text-white shadow-xl hover:scale-105 transition-transform duration-300 ease-out border border-white/10 backdrop-blur-md`}>
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm font-medium text-white/80 uppercase tracking-wider">{title}</p>
          <div className="flex items-baseline mt-2 gap-1">
            <h3 className="text-4xl font-bold">{value !== null ? value : "--"}</h3>
            <span className="text-xl font-medium text-white/80">{unit}</span>
          </div>
        </div>
        <div className={`p-3 rounded-2xl bg-white/20 shadow-inner backdrop-blur-sm`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>
      <div className="mt-4 flex items-center text-sm font-medium text-white/70">
        <Activity className="w-4 h-4 mr-2" />
        <span>Real-time sensor</span>
      </div>
    </div>
  );

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-lg">
          <p className="text-slate-300 text-sm mb-1 font-semibold">{label}</p>
          <p className="font-bold" style={{ color: payload[0].color }}>
            {payload[0].value} {payload[0].unit}
          </p>
        </div>
      );
    }
    return null;
  };

  const ChartBox = ({ title, dataKey, data, color, unit }) => (
    <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-5 md:p-6 backdrop-blur-xl shadow-2xl flex flex-col h-[300px]">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-5 h-5" style={{ color }} />
        <h2 className="text-lg font-bold text-white tracking-wide">{title}</h2>
      </div>
      <div className="flex-grow w-full">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id={`color-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={color} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="time" stroke="#475569" fontSize={12} tickMargin={10} minTickGap={20} />
              <YAxis stroke="#475569" fontSize={12} tickFormatter={(val) => `${val}`} />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey={dataKey} 
                stroke={color} 
                strokeWidth={3}
                fillOpacity={1} 
                fill={`url(#color-${dataKey})`} 
                unit={unit}
                isAnimationActive={false} // Disable agar transition lebih mulus pas auto-refresh
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-500 text-sm">
            Menunggu data sensor...
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-emerald-500/30">
      {/* Background gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-emerald-900/20 blur-[120px]"></div>
        <div className="absolute top-[60%] -right-[10%] w-[50%] h-[50%] rounded-full bg-blue-900/20 blur-[120px]"></div>
      </div>

      <main className="relative max-w-[1400px] mx-auto px-6 py-12">
        {/* Header */}
        <header className="mb-10 flex flex-col md:flex-row md:justify-between md:items-end gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
                AGROCAST
              </h1>
            </div>
            <p className="text-slate-400 text-lg font-medium">Smart Agriculture Monitoring System</p>
          </div>
          
          <div className="flex items-center gap-2 bg-slate-900/50 border border-slate-800 rounded-full px-4 py-2 backdrop-blur-md shadow-inner shadow-white/5">
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </div>
            <span className="text-sm text-slate-300 font-medium">
              Live • Updated {lastUpdate ? lastUpdate.toLocaleTimeString() : "--:--:--"}
            </span>
          </div>
        </header>

        {/* Loading State */}
        {loading && data.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin w-12 h-12 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full mb-4"></div>
            <p className="text-slate-400 animate-pulse font-medium">Menghubungkan ke sensor...</p>
          </div>
        ) : (
          <>
            {/* Metric Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
              <Card 
                title="Suhu" 
                value={latest?.temperature} 
                unit="°C" 
                icon={Thermometer} 
                gradient="bg-gradient-to-br from-rose-500 to-orange-600"
              />
              <Card 
                title="Kelembapan" 
                value={latest?.humidity} 
                unit="%" 
                icon={Droplets} 
                gradient="bg-gradient-to-br from-blue-500 to-cyan-600"
              />
              <Card 
                title="Kelembapan Tanah" 
                value={latest?.soil} 
                unit="%" 
                icon={Sprout} 
                gradient="bg-gradient-to-br from-emerald-500 to-teal-600"
              />
              <Card 
                title="Cahaya" 
                value={latest?.lux} 
                unit="Lux" 
                icon={Sun} 
                gradient="bg-gradient-to-br from-amber-400 to-orange-500"
              />
              <Card 
                title="Cuaca (Hujan)" 
                value={latest?.rain} 
                unit="" 
                icon={CloudRain} 
                gradient="bg-gradient-to-br from-indigo-500 to-purple-600"
              />
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <ChartBox 
                title="Tren Suhu Lingkungan" 
                dataKey="temperature" 
                data={chartData} 
                color="#f43f5e" // Rose 500
                unit="°C" 
              />
              <ChartBox 
                title="Tren Kelembapan Udara" 
                dataKey="humidity" 
                data={chartData} 
                color="#3b82f6" // Blue 500
                unit="%" 
              />
              <ChartBox 
                title="Tren Kelembapan Tanah" 
                dataKey="soil" 
                data={chartData} 
                color="#10b981" // Emerald 500
                unit="%" 
              />
              <ChartBox 
                title="Tren Intensitas Cahaya" 
                dataKey="lux" 
                data={chartData} 
                color="#fbbf24" // Amber 400
                unit="Lux" 
              />
            </div>
            
          </>
        )}
      </main>
    </div>
  );
}
