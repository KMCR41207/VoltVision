import { motion } from "framer-motion";
  import { Car, Building2, Truck, Lightbulb } from "lucide-react";
  const users = [
    { icon: Car, title: "EV Drivers", desc: "Never waste a trip again" },
    { icon: Building2, title: "Charging Operators", desc: "Maximize utilization and uptime" },
    { icon: Truck, title: "Fleet Companies", desc: "Manage charging across your entire fleet" },
    { icon: Lightbulb, title: "Smart Cities", desc: "Build smarter EV infrastructure" },
  ];
  export default function TargetUsersSection() {
    return (
      <section className="py-24 bg-white/2 relative">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Built For Everyone In The EV Ecosystem</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {users.map((u, i) => (
              <motion.div key={i} className="bg-white/5 backdrop-blur border border-white/5 rounded-2xl p-6 text-center"
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -5 }}>
                <div className="w-16 h-16 mx-auto bg-[#00BFFF]/10 rounded-2xl flex items-center justify-center mb-4 text-[#00BFFF]">
                  <u.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">{u.title}</h3>
                <p className="text-gray-400 text-sm">{u.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }