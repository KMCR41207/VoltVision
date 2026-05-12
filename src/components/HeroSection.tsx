import { motion } from "framer-motion";
  import { Button } from "@/components/ui/button";
  import { Battery, MapPin, Zap } from "lucide-react";

  export default function HeroSection() {
    return (
      <section className="min-h-screen pt-24 pb-12 flex flex-col items-center justify-center relative overflow-hidden bg-[#0F172A]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,191,255,0.15),transparent_50%)] pointer-events-none" />
        <div className="container px-4 md:px-6 z-10 text-center max-w-4xl mx-auto space-y-6">
          <motion.h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            Never Drive to a <span className="text-red-500">Dead Charger</span> Again.
          </motion.h1>
          <motion.p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            Real-time EV charger availability, live status, and smart queue predictions — before you leave.
          </motion.p>
          <motion.div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <Button size="lg" className="w-full sm:w-auto bg-[#00BFFF] text-[#0F172A] hover:bg-[#00BFFF]/90 font-bold shadow-[0_0_20px_rgba(0,191,255,0.6)] text-lg px-8">
              Try Demo
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-[#00BFFF]/50 text-white hover:bg-[#00BFFF]/10 text-lg px-8">
              View Charging Map
            </Button>
          </motion.div>
        </div>
        <motion.div className="mt-16 w-full max-w-5xl mx-auto px-4 relative z-10"
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.4 }}>
          <div className="absolute inset-0 bg-[#00BFFF]/20 blur-[100px] rounded-full" />
          <motion.div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 md:p-6 shadow-2xl"
            animate={{ y: [-10, 10, -10] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
              <div className="flex items-center gap-2"><Zap className="h-5 w-5 text-[#00BFFF]" /><span className="font-semibold">VoltVision Dashboard</span></div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1"><Battery className="h-4 w-4 text-[#39FF14]" /> 68%</div>
                <div className="flex items-center gap-1"><span className="text-gray-400">Queue:</span> 4m</div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-64">
              <div className="col-span-1 md:col-span-2 bg-black/30 rounded-xl relative overflow-hidden flex items-center justify-center border border-white/5">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#00BFFF 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
                <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-green-500 rounded-full shadow-[0_0_10px_#22C55E]"></div>
                <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-red-500 rounded-full shadow-[0_0_10px_#EF4444]"></div>
                <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-yellow-500 rounded-full shadow-[0_0_10px_#EAB308]"></div>
                <MapPin className="h-8 w-8 text-[#00BFFF] relative z-10" />
              </div>
              <div className="flex flex-col gap-3">
                {[{c:"green",l:"Available (14)",s:"Ready to charge"},{c:"red",l:"Occupied (8)",s:"12m avg wait"},{c:"yellow",l:"Maintenance (2)",s:"Offline"}].map(({c,l,s}) => (
                  <div key={l} className="bg-black/30 p-3 rounded-xl border border-white/5 flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full bg-${c}-500`} />
                    <div className="text-sm"><div className="font-medium">{l}</div><div className="text-gray-400 text-xs">{s}</div></div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    );
  }