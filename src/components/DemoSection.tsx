import { useState } from "react";
  import { motion, AnimatePresence } from "framer-motion";
  import { Search, Zap, Clock } from "lucide-react";

  const chargers = [
    { id: 1, name: "EV Power Hub", status: "Available", queue: "5 min", distance: "2.1 km", connectors: 4, power: "150kW", color: "bg-green-500", x: "20%", y: "30%" },
    { id: 2, name: "GreenCharge Station", status: "Occupied", queue: "22 min", distance: "4.8 km", connectors: 2, power: "50kW", color: "bg-red-500", x: "50%", y: "60%" },
    { id: 3, name: "FastVolt Charging", status: "Maintenance", queue: "N/A", distance: "6.2 km", connectors: 6, power: "350kW", color: "bg-yellow-500", x: "80%", y: "20%" },
    { id: 4, name: "MetroCharge Plus", status: "Available", queue: "8 min", distance: "1.4 km", connectors: 3, power: "100kW", color: "bg-green-500", x: "40%", y: "80%" },
    { id: 5, name: "CityVolt Hub", status: "Occupied", queue: "35 min", distance: "7.1 km", connectors: 5, power: "250kW", color: "bg-red-500", x: "70%", y: "70%" },
    { id: 6, name: "PowerGrid Station", status: "Available", queue: "2 min", distance: "0.8 km", connectors: 8, power: "350kW", color: "bg-green-500", x: "30%", y: "40%" },
  ];

  export default function DemoSection() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const filtered = chargers.filter(c => {
      const ms = c.name.toLowerCase().includes(search.toLowerCase());
      const mf = filter === "All" || c.status === filter;
      return ms && mf;
    });
    return (
      <section className="py-24 bg-white/2 relative" id="demo">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Live Demo</h2>
            <p className="text-gray-400 text-lg">Experience the dashboard in action.</p>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto lg:h-[600px]">
            <div className="lg:col-span-1 bg-white/5 backdrop-blur rounded-2xl border border-white/5 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-white/5 space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input placeholder="Search charging station..." className="flex h-9 w-full rounded-md border border-white/10 bg-black/30 px-3 py-1 pl-9 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#00BFFF]" value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 text-sm">
                  {["All","Available","Occupied","Maintenance"].map(f => (
                    <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1 rounded-full whitespace-nowrap transition-colors ${filter === f ? "bg-[#00BFFF] text-black font-medium" : "bg-black/30 text-gray-400 hover:text-white"}`}>{f}</button>
                  ))}
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                <AnimatePresence>
                  {filtered.map(c => (
                    <motion.div key={c.id} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="bg-black/30 p-4 rounded-xl border border-white/5 hover:border-[#00BFFF]/30 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2"><div className={`w-2.5 h-2.5 rounded-full ${c.color}`} /><h4 className="font-bold text-sm">{c.name}</h4></div>
                        <span className="text-xs bg-white/5 px-2 py-1 rounded text-gray-400">{c.distance}</span>
                      </div>
                      <div className="flex justify-between text-xs text-gray-400 mt-3">
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Wait: {c.queue}</span>
                        <span className="flex items-center gap-1"><Zap className="h-3 w-3 text-[#00BFFF]" /> {c.power} ({c.connectors}x)</span>
                      </div>
                    </motion.div>
                  ))}
                  {filtered.length === 0 && <div className="text-center py-8 text-gray-400">No chargers found.</div>}
                </AnimatePresence>
              </div>
            </div>
            <div className="lg:col-span-2 bg-black/30 rounded-2xl border border-white/5 relative overflow-hidden min-h-[300px] lg:min-h-0">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
              {filtered.map(c => (
                <motion.div key={`map-${c.id}`} className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1" style={{ left: c.x, top: c.y }} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  <div className={`w-4 h-4 rounded-full ${c.color} shadow-[0_0_15px_currentColor]`} />
                  <span className="text-[10px] bg-black/80 backdrop-blur px-1.5 rounded text-white font-medium whitespace-nowrap border border-white/10">{c.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }