import { Zap, Twitter, Linkedin, Github } from "lucide-react";
  export default function Footer() {
    return (
      <footer className="bg-[#0F172A] border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#00BFFF]/50 to-transparent" />
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4"><Zap className="h-6 w-6 text-[#00BFFF]" /><span className="font-bold text-xl tracking-tight">VoltVision</span></div>
              <p className="text-gray-400 max-w-sm">Powering Smarter EV Journeys</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#features" className="hover:text-[#00BFFF] transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-[#00BFFF] transition-colors">How It Works</a></li>
                <li><a href="#demo" className="hover:text-[#00BFFF] transition-colors">Demo</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><span className="hover:text-[#00BFFF] transition-colors cursor-pointer">Privacy Policy</span></li>
                <li><span className="hover:text-[#00BFFF] transition-colors cursor-pointer">Terms of Service</span></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 text-sm text-gray-400">
            <p>© 2025 VoltVision. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <span className="hover:text-[#00BFFF] transition-colors cursor-pointer"><Twitter className="h-5 w-5" /></span>
              <span className="hover:text-[#00BFFF] transition-colors cursor-pointer"><Linkedin className="h-5 w-5" /></span>
              <span className="hover:text-[#00BFFF] transition-colors cursor-pointer"><Github className="h-5 w-5" /></span>
            </div>
          </div>
        </div>
      </footer>
    );
  }