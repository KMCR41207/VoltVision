import { motion } from "framer-motion";
  import { Zap, Activity, Clock, Navigation, BrainCircuit } from "lucide-react";
  const features = [
    { icon: Zap, title: "Real-Time Charger Availability", desc: "Know which chargers are actually free before you leave." },
    { icon: Activity, title: "Charger Health Monitoring", desc: "Detect malfunctioning or under-maintenance chargers instantly." },
    { icon: Clock, title: "Smart Queue Prediction", desc: "AI-powered wait time estimates based on live traffic data." },
    { icon: Navigation, title: "Intelligent Navigation", desc: "Get routed to the fastest, closest available charger." },
    { icon: BrainCircuit, title: "AI Recommendations", desc: "Personalized suggestions based on battery level, distance, and traffic." },
  ];
  export default function SolutionSection() {
    return (
      <section className="py-24 bg-white/2 relative" id="features">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet VoltVision</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">The intelligent layer that sits between you and the charging network.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div key={i}
                className={`bg-white/5 backdrop-blur border border-white/5 rounded-2xl p-6 transition-all duration-300 hover:border-[#00BFFF]/50 hover:shadow-[0_0_20px_rgba(0,191,255,0.2)] ${i === 4 ? "lg:col-span-2 lg:mx-auto lg:w-1/2" : ""}`}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ scale: 1.02 }}>
                <feature.icon className="h-10 w-10 text-[#00BFFF] mb-4" />
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }