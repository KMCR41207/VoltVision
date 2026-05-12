import { motion } from "framer-motion";
  import { Check } from "lucide-react";
  const benefits = [
    { title: "Save Time", desc: "Stop guessing. Know before you go." },
    { title: "Save Battery", desc: "Optimize routes to minimize battery drain." },
    { title: "Avoid Failures", desc: "Skip non-functional chargers automatically." },
    { title: "Reduce Waiting", desc: "Real-time queue data eliminates surprises." },
    { title: "Smarter Travel", desc: "AI turns every trip into an optimized journey." },
  ];
  export default function BenefitsSection() {
    return (
      <section className="py-24 bg-[#0F172A] relative">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why VoltVision?</h2>
          </motion.div>
          <div className="max-w-3xl mx-auto space-y-4">
            {benefits.map((b, i) => (
              <motion.div key={i} className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors"
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ x: 5 }}>
                <div className="w-10 h-10 rounded-full bg-[#39FF14]/20 flex items-center justify-center shrink-0">
                  <Check className="h-5 w-5 text-[#39FF14]" />
                </div>
                <div>
                  <h4 className="font-bold text-white">{b.title}</h4>
                  <p className="text-sm text-gray-400">{b.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }