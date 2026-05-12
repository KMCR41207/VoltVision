import { motion } from "framer-motion";
  const steps = [
    { num: "01", title: "Open VoltVision", desc: "Instantly see chargers around you." },
    { num: "02", title: "Check Live Status", desc: "Filter by real availability and speed." },
    { num: "03", title: "Compare Wait Times", desc: "View AI-predicted queues." },
    { num: "04", title: "Navigate & Charge", desc: "Route to the best option seamlessly." },
  ];
  export default function HowItWorksSection() {
    return (
      <section className="py-24 bg-[#0F172A] relative" id="how-it-works">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div className="text-center mb-20" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold">How It Works</h2>
          </motion.div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-white/10 -z-10 -translate-y-1/2" />
            {steps.map((step, i) => (
              <motion.div key={i} className="flex flex-row md:flex-col items-center gap-6 md:gap-4 mb-8 md:mb-0 w-full md:w-1/4 relative"
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="w-16 h-16 rounded-full bg-[hsl(222,47%,14%)] border-2 border-[#00BFFF] flex items-center justify-center text-xl font-bold text-[#00BFFF] shadow-[0_0_15px_rgba(0,191,255,0.4)] z-10">
                  {step.num}
                </div>
                <div className="md:text-center flex-1">
                  <h3 className="text-lg font-bold mb-1">{step.title}</h3>
                  <p className="text-sm text-gray-400">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }