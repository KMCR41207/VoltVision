import { motion } from "framer-motion";
  const stats = [
    { value: "68%", desc: "Chargers appear online but are offline" },
    { value: "23 min", desc: "Average time wasted per failed charging attempt" },
    { value: "4.2M", desc: "EV drivers affected daily" },
    { value: "35%", desc: "Chargers have unknown status" },
  ];
  export default function ProblemSection() {
    return (
      <section className="py-24 bg-[#0F172A] relative" id="problem">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div className="text-center max-w-3xl mx-auto mb-16" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">The EV Charging Problem</h2>
            <p className="text-lg text-gray-400">Electric vehicle drivers waste time and battery charge navigating to charging stations listed on apps only to discover they are non-functional, under maintenance, or occupied.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div key={i} className="bg-white/5 backdrop-blur border border-white/5 rounded-2xl p-6 text-center shadow-lg"
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="text-4xl font-bold text-red-500 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }