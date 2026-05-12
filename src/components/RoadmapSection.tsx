import { motion } from "framer-motion";
  const roadmap = [
    { q: "Q1 2025", title: "IoT Charger Monitoring", desc: "Direct hardware integrations." },
    { q: "Q2 2025", title: "Predictive Queue AI", desc: "Machine learning for exact wait times." },
    { q: "Q3 2025", title: "Smart City Integration", desc: "Traffic and grid sync." },
    { q: "Q4 2025", title: "Battery Optimization Engine", desc: "Route-to-charge matching." },
    { q: "2026", title: "Renewable Energy Sync", desc: "Charge when grid is greenest." },
  ];
  export default function RoadmapSection() {
    return (
      <section className="py-24 bg-[#0F172A] relative">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The Future of Smart Charging</h2>
          </motion.div>
          <div className="max-w-2xl mx-auto relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2" />
            <div className="space-y-8">
              {roadmap.map((item, i) => (
                <motion.div key={i} className={`flex flex-col md:flex-row gap-6 relative items-start md:items-center ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                  initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-[#00BFFF] -translate-x-1/2 shadow-[0_0_10px_rgba(0,191,255,0.8)] z-10" />
                  <div className={`pl-16 md:pl-0 md:w-1/2 ${i % 2 === 0 ? "md:text-left md:pr-12" : "md:text-right md:pl-12"}`}>
                    <div className="text-[#39FF14] font-mono text-sm mb-1">{item.q}</div>
                    <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }