"use client";

import { useState } from "react";
import { 
  TrendingUp, 
  Plus,
  Activity,
  Zap,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  PieChart as PieIcon,
  Search,
  Bell
} from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  ResponsiveContainer, 
  AreaChart, Area, 
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  BarChart, Bar
} from "recharts";

type BentoVariant = 'glass' | 'cyber' | 'neumorphic' | 'swiss' | 'modern';

export default function BentoRefinementGallery() {
  const [variant, setVariant] = useState<BentoVariant>('modern');

  const variants: Record<BentoVariant, { name: string; desc: string }> = {
    modern: { name: "Modern Minimal", desc: "Clean lines, subtle borders, and balanced spacing." },
    glass: { name: "Glassmorphism", desc: "Deep blurs, vibrant background gradients, and translucent layers." },
    cyber: { name: "Cyber-Noir", desc: "High-contrast blacks with intense neon purple glows." },
    neumorphic: { name: "Soft Tactile", desc: "Inner and outer shadows creating a soft, molded plastic look." },
    swiss: { name: "Swiss Grid", desc: "Bold typography, strict 4px borders, and high-impact layouts." }
  };

  const getPageBg = (v: BentoVariant) => {
    switch(v) {
      case 'modern': return "bg-zinc-50 text-zinc-900";
      case 'glass': return "bg-[#020210] text-white";
      case 'cyber': return "bg-black text-white";
      case 'neumorphic': return "bg-[#e0e5ec] text-zinc-600";
      case 'swiss': return "bg-white text-black";
    }
  };

  const getCardStyle = (v: BentoVariant) => {
    switch(v) {
      case 'modern': return "bg-white border border-zinc-200 rounded-[2rem] shadow-sm hover:shadow-md transition-all duration-300";
      case 'glass': return "bg-white/5 border border-white/10 backdrop-blur-xl rounded-[2.5rem] shadow-2xl hover:bg-white/10 transition-all";
      case 'cyber': return "bg-[#0a0a0a] border border-purple-500/20 rounded-3xl shadow-[0_0_20px_rgba(124,58,237,0.05)] hover:shadow-[0_0_30px_rgba(124,58,237,0.2)] hover:border-purple-500 transition-all duration-500";
      case 'neumorphic': return "bg-[#e0e5ec] rounded-[2.5rem] shadow-[20px_20px_60px_#bec3c9,-20px_-20px_60px_#ffffff] border-none";
      case 'swiss': return "bg-white border-4 border-black rounded-none shadow-[10px_10px_0px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all";
    }
  };

  const getPrimaryColor = (v: BentoVariant) => {
    switch(v) {
      case 'modern': return "#18181b";
      case 'glass': return "#a78bfa";
      case 'cyber': return "#7c3aed";
      case 'neumorphic': return "#7c3aed";
      case 'swiss': return "#000000";
    }
  };

  return (
    <div className={cn("min-h-screen transition-all duration-700 font-sans p-12", getPageBg(variant))}>
      {/* Background blobs for Glass theme */}
      {variant === 'glass' && (
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]" />
        </div>
      )}

      {/* Floating Selector */}
      <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 flex bg-white/10 backdrop-blur-xl border border-white/20 p-2 rounded-3xl shadow-2xl">
        {(Object.keys(variants) as BentoVariant[]).map((v) => (
          <button
            key={v}
            onClick={() => setVariant(v)}
            className={cn(
              "px-6 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all",
              variant === v ? "bg-purple-600 text-white shadow-xl scale-105" : "hover:bg-white/10 opacity-60"
            )}
          >
            {variants[v].name}
          </button>
        ))}
      </div>

      <div className="max-w-[1400px] mx-auto pt-20 space-y-12">
        <header className="flex justify-between items-end">
          <div>
            <h1 className={cn(
              "text-5xl font-black tracking-tighter mb-2",
              variant === 'swiss' && "uppercase text-7xl italic",
              variant === 'cyber' && "text-purple-500 drop-shadow-[0_0_10px_#7c3aed]"
            )}>Dashboard</h1>
            <p className="opacity-60 font-medium">{variants[variant].desc}</p>
          </div>
          <div className="flex gap-4">
             <div className={cn("p-4 flex items-center justify-center", variant === 'neumorphic' ? "rounded-full shadow-[inset_6px_6px_12px_#bec3c9,inset_-6px_-6px_12px_#ffffff]" : "bg-white/5 rounded-2xl")}>
               <Bell size={20} />
             </div>
             <button className={cn(
               "px-8 py-4 font-black uppercase tracking-widest text-sm flex items-center gap-3",
               variant === 'modern' && "bg-zinc-900 text-white rounded-2xl",
               variant === 'glass' && "bg-gradient-to-r from-purple-500 to-indigo-500 rounded-3xl",
               variant === 'cyber' && "bg-purple-600 text-white rounded-3xl shadow-[0_0_20px_#7c3aed66]",
               variant === 'neumorphic' && "rounded-full shadow-[6px_6px_12px_#bec3c9,-6px_-6px_12px_#ffffff] text-purple-600",
               variant === 'swiss' && "bg-black text-white rounded-none border-4 border-black shadow-[6px_6px_0px_#7c3aed]"
             )}>
               <Plus size={20} />
               Add Entry
             </button>
          </div>
        </header>

        {/* BENTO GRID REFINED */}
        <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[180px] gap-6">
          
          {/* Main Stat Card */}
          <div className={cn("md:col-span-8 md:row-span-2 p-10 flex flex-col justify-between group", getCardStyle(variant))}>
             <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-xs font-black uppercase opacity-40 tracking-[0.2em]">Net Worth Growth</span>
                  <h3 className="text-6xl font-black tracking-tighter">$42,500.20</h3>
                </div>
                <div className={cn(
                  "px-4 py-2 rounded-xl text-sm font-black flex items-center gap-1",
                  variant === 'neumorphic' ? "shadow-[inset_4px_4px_8px_#bec3c9,inset_-4px_-4px_8px_#ffffff] text-green-600" : "bg-green-500/10 text-green-500"
                )}>
                  <TrendingUp size={16} />
                  +12.4%
                </div>
             </div>
             <div className="h-32 w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={[{v:30},{v:40},{v:35},{v:50},{v:45},{v:60},{v:55},{v:80}]}>
                    <defs>
                      <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={getPrimaryColor(variant)} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={getPrimaryColor(variant)} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area 
                      type="monotone" 
                      dataKey="v" 
                      stroke={getPrimaryColor(variant)} 
                      strokeWidth={variant === 'swiss' ? 5 : 3} 
                      fill="url(#colorVal)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
             </div>
          </div>

          {/* Savings Rate Circle */}
          <div className={cn("md:col-span-4 md:row-span-2 p-10 flex flex-col items-center justify-center space-y-6", getCardStyle(variant))}>
             <div className="relative w-48 h-48">
                {/* Visual Circle Placeholder */}
                <div className={cn(
                  "absolute inset-0 rounded-full border-[16px] border-zinc-100 flex items-center justify-center",
                  variant === 'neumorphic' && "shadow-[6px_6px_12px_#bec3c9,-6px_-6px_12px_#ffffff,inset_6px_6px_12px_#bec3c9,inset_-6px_-6px_12px_#ffffff] border-none",
                  variant === 'cyber' && "border-zinc-900 shadow-[0_0_20px_#7c3aed44]"
                )}>
                  <div className="text-center">
                    <span className="text-4xl font-black tracking-tighter">32%</span>
                    <p className="text-[10px] font-black uppercase opacity-40">Savings</p>
                  </div>
                </div>
                {/* Small indicator */}
                <div className={cn(
                  "absolute top-0 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-purple-600 shadow-xl",
                  variant === 'cyber' && "shadow-[0_0_15px_#7c3aed]"
                )} />
             </div>
             <p className="text-sm font-medium opacity-60 text-center px-4">You're $400 away from your monthly saving goal.</p>
          </div>

          {/* Allocation Radar */}
          <div className={cn("md:col-span-4 md:row-span-2 p-8 overflow-hidden flex flex-col", getCardStyle(variant))}>
            <span className="text-xs font-black uppercase opacity-40 mb-4 tracking-[0.2em]">Spending Allocation</span>
            <div className="flex-1">
               <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={[
                    { s: 'Food', v: 120 }, { s: 'Rent', v: 150 }, { s: 'Ent', v: 80 }, { s: 'Tax', v: 110 }, { s: 'Ins', v: 90 }
                  ]}>
                    <PolarGrid stroke={variant === 'modern' ? '#eee' : '#ffffff10'} />
                    <PolarAngleAxis dataKey="s" tick={{fill: variant === 'swiss' ? '#000' : '#888', fontSize: 10}} />
                    <Radar dataKey="v" stroke={getPrimaryColor(variant)} fill={getPrimaryColor(variant)} fillOpacity={0.5} />
                  </RadarChart>
               </ResponsiveContainer>
            </div>
          </div>

          {/* Activity Mini Bento */}
          <div className={cn("md:col-span-5 md:row-span-2 p-10 space-y-6", getCardStyle(variant))}>
             <div className="flex justify-between items-center">
               <h4 className="text-lg font-black tracking-tight">Recent Activity</h4>
               <button className="text-xs font-bold text-purple-600 hover:underline">Full Report</button>
             </div>
             <div className="space-y-4">
                {[1,2,3].map(i => (
                  <div key={i} className="flex justify-between items-center group/item">
                    <div className="flex items-center gap-4">
                       <div className={cn(
                         "w-12 h-12 flex items-center justify-center",
                         variant === 'neumorphic' ? "rounded-full shadow-[4px_4px_8px_#bec3c9,-4px_-4px_8px_#ffffff]" : "bg-white/5 rounded-2xl border border-white/5"
                       )}>
                         {i === 1 ? <ArrowUpRight className="text-green-500" /> : <ArrowDownRight className="text-red-500" />}
                       </div>
                       <div>
                         <p className="font-bold text-sm">Apple One Subscription</p>
                         <p className="text-[10px] uppercase opacity-40 font-black">May 15 • Technology</p>
                       </div>
                    </div>
                    <span className="font-black text-sm">-$14.99</span>
                  </div>
                ))}
             </div>
          </div>

          {/* Small Feature Cards */}
          <div className={cn("md:col-span-3 md:row-span-1 p-8 flex items-center justify-between", getCardStyle(variant))}>
             <div className="space-y-1">
                <span className="text-[10px] font-black uppercase opacity-40">Markets</span>
                <p className="font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  NASDAQ +1.2%
                </p>
             </div>
             <Target className="opacity-20" size={32} />
          </div>

          <div className={cn("md:col-span-3 md:row-span-1 p-8 flex items-center justify-between bg-purple-600 text-white border-none shadow-xl", variant === 'neumorphic' && "shadow-[6px_6px_12px_#bec3c9,-6px_-6px_12px_#ffffff]")}>
             <div className="space-y-1">
                <span className="text-[10px] font-black uppercase opacity-60 text-white">Quest</span>
                <p className="font-bold">Debt Free Lv. 8</p>
             </div>
             <Zap size={32} fill="white" />
          </div>

        </div>
      </div>
    </div>
  );
}
