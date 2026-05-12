import { motion } from "framer-motion";
  import { Star } from "lucide-react";
  const testimonials = [
    { quote: "VoltVision saved me from wasting 45 minutes at a dead charger. It's exactly what EV drivers need.", name: "Sarah K.", role: "Tesla Model 3 Owner", initials: "SK" },
    { quote: "This could redefine EV charging reliability for fleets. The queue prediction alone is invaluable.", name: "Marcus T.", role: "Fleet Manager at LogiTech Transport", initials: "MT" },
    { quote: "Finally, an app that treats EV charging as a real infrastructure problem worth solving.", name: "Dr. Priya S.", role: "Mobility Tech Analyst", initials: "PS" },
  ];
  export default function TestimonialsSection() {
    return (
      <section className="py-24 bg-white/2 relative">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Early Users Say</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={i} className="bg-white/5 backdrop-blur border border-[#00BFFF]/20 rounded-2xl p-6 flex flex-col"
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="flex gap-1 mb-4 text-[#39FF14]">{[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}</div>
                <p className="text-gray-400 italic mb-6 flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#00BFFF]/20 flex items-center justify-center font-bold text-[#00BFFF] text-sm">{t.initials}</div>
                  <div><div className="font-bold text-sm">{t.name}</div><div className="text-xs text-gray-400">{t.role}</div></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }