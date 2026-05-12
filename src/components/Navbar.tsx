import { useState } from "react";
  import { Link } from "wouter";
  import { Zap, Menu, X } from "lucide-react";
  import { Button } from "@/components/ui/button";

  export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-[hsl(222,47%,11%)]/80 backdrop-blur border-b border-white/10">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Zap className="h-6 w-6 text-[#00BFFF]" />
            <span className="font-bold text-xl tracking-tight">VoltVision</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {["Features","How It Works","Demo","Pricing"].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(/ /g, "-")}`} className="text-sm font-medium text-gray-400 hover:text-white transition-colors">{item}</a>
            ))}
          </nav>
          <div className="hidden md:flex">
            <Button className="bg-[#00BFFF] text-[#0F172A] hover:bg-[#00BFFF]/90 font-semibold shadow-[0_0_15px_rgba(0,191,255,0.5)]">
              Get Early Access
            </Button>
          </div>
          <button className="md:hidden p-2 text-gray-400 hover:text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {isOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-[hsl(222,47%,14%)] border-b border-white/10 p-4 flex flex-col gap-4 shadow-xl">
            {["Features","How It Works","Demo"].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(/ /g, "-")}`} className="text-sm font-medium" onClick={() => setIsOpen(false)}>{item}</a>
            ))}
            <Button className="w-full mt-2 bg-[#00BFFF] text-[#0F172A] font-semibold">Get Early Access</Button>
          </div>
        )}
      </header>
    );
  }