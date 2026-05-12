import { useState, useEffect } from "react";
  import { motion } from "framer-motion";
  import { useForm } from "react-hook-form";
  import { zodResolver } from "@hookform/resolvers/zod";
  import * as z from "zod";
  import { toast } from "sonner";

  const formSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Valid email is required"),
    role: z.string().min(1, "Role is required"),
  });
  type FormValues = z.infer<typeof formSchema>;

  export default function LeadCaptureSection() {
    const [count, setCount] = useState(2847);
    const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
      resolver: zodResolver(formSchema), defaultValues: { name: "", email: "", role: "" },
    });
    useEffect(() => {
      const saved = localStorage.getItem("voltvision_waitlist");
      if (saved) { try { const list = JSON.parse(saved); if (Array.isArray(list)) setCount(2847 + list.length); } catch(e) {} }
    }, []);
    function onSubmit(values: FormValues) {
      const saved = localStorage.getItem("voltvision_waitlist");
      let list: FormValues[] = [];
      try { list = saved ? JSON.parse(saved) : []; } catch(e) {}
      list.push(values);
      localStorage.setItem("voltvision_waitlist", JSON.stringify(list));
      setCount(2847 + list.length);
      toast.success("You're on the VoltVision waitlist!");
      reset();
    }
    const inputClass = "w-full rounded-md border border-white/10 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#00BFFF]";
    return (
      <section className="py-32 relative overflow-hidden bg-[#0F172A]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,191,255,0.2),transparent_60%)] pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-lg">
          <motion.div className="text-center mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Get Early Access</h2>
            <p className="text-xl text-gray-400">Be among the first to experience smarter EV charging.</p>
          </motion.div>
          <motion.div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <input {...register("name")} placeholder="Full Name" className={inputClass} />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <input {...register("email")} type="email" placeholder="Email Address" className={inputClass} />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <select {...register("role")} className={inputClass + " cursor-pointer"}>
                  <option value="">Select Role</option>
                  <option value="EV Driver">EV Driver</option>
                  <option value="Investor">Investor</option>
                  <option value="Charging Operator">Charging Operator</option>
                  <option value="Fleet Owner">Fleet Owner</option>
                  <option value="Smart City Official">Smart City Official</option>
                </select>
                {errors.role && <p className="text-red-500 text-xs mt-1">{errors.role.message}</p>}
              </div>
              <button type="submit" className="w-full bg-[#00BFFF] text-[#0F172A] font-bold rounded-md py-3 text-lg mt-2 hover:bg-[#00BFFF]/90 shadow-[0_0_20px_rgba(0,191,255,0.4)] transition-all">
                Join Beta
              </button>
            </form>
            <div className="text-center mt-6 text-sm text-gray-400">Join {count.toLocaleString()} others on the waitlist</div>
          </motion.div>
        </div>
      </section>
    );
  }