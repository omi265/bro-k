import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Wallet, 
  TrendingUp, 
  Plus,
  Activity,
  Zap,
  Target
} from "lucide-react";
import { cn } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import { AddTransactionModal } from "@/components/AddTransactionModal";
import { DashboardCharts } from "@/components/DashboardCharts";

export const dynamic = "force-dynamic";

export default async function Home() {
  const accounts = await prisma.account.findMany({
    select: { id: true, name: true, type: true, balance: true }
  });
  const buckets = await prisma.bucket.findMany({
    include: {
      transactions: {
        where: {
          date: {
            gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
          }
        }
      }
    }
  });

  const recentTransactions = await prisma.transaction.findMany({
    take: 5,
    orderBy: { date: 'desc' },
  });

  // Calculations
  const totalBalance = accounts
    .filter(a => ['CHECKING', 'SAVINGS', 'CASH'].includes(a.type))
    .reduce((sum, a) => sum + a.balance, 0);

  const netWorth = accounts.reduce((sum, a) => {
    if (['CREDIT_CARD', 'LOAN'].includes(a.type)) return sum - a.balance;
    return sum + a.balance;
  }, 0);

  // Monthly spend
  const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const monthlyTransactions = await prisma.transaction.findMany({
    where: {
      date: { gte: startOfMonth },
      amount: { lt: 0 }
    }
  });
  const monthlySpend = Math.abs(monthlyTransactions.reduce((sum, t) => sum + t.amount, 0));

  // Chart Data Preparation
  const spendingData = buckets.map(b => ({
    name: b.name,
    amount: Math.abs(b.transactions.reduce((sum, t) => sum + t.amount, 0))
  })).sort((a, b) => b.amount - a.amount);

  // Mock Net Worth Trend (6 months)
  const months = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
  const netWorthData = months.map((m, i) => ({
    date: m,
    value: netWorth - (5 - i) * 1200 + (Math.random() * 500)
  }));

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="p-12 space-y-12 max-w-[1600px] mx-auto">
      <header className="flex flex-col sm:flex-row justify-between items-end gap-4">
        <div>
          <h2 className="text-5xl font-black tracking-tighter text-white">Dashboard</h2>
          <p className="text-zinc-500 font-medium text-lg">Cyber-Noir Refined.</p>
        </div>
        <AddTransactionModal 
          accounts={accounts.map(a => ({ id: a.id, name: a.name }))} 
          buckets={buckets.map(b => ({ id: b.id, name: b.name }))} 
        />
      </header>

      {/* BENTO GRID */}
      <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[200px] gap-6">
        
        {/* Main Net Worth Bento Item */}
        <div className="md:col-span-8 md:row-span-2 bento-card p-10 flex flex-col justify-between group">
           <div className="flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-xs font-black uppercase text-zinc-500 tracking-[0.2em]">Net Worth Growth</span>
                <h3 className="text-6xl font-black tracking-tighter">{formatCurrency(netWorth)}</h3>
              </div>
              <div className="bg-green-500/10 text-green-500 px-4 py-2 rounded-xl text-sm font-black flex items-center gap-1">
                <TrendingUp size={16} />
                +5.4%
              </div>
           </div>
           <div className="h-40 w-full mt-4">
              <DashboardCharts netWorthData={netWorthData} spendingData={[]} onlyNetWorth />
           </div>
        </div>

        {/* Total Balance Bento Item */}
        <div className="md:col-span-4 md:row-span-1 bento-card p-8 flex flex-col justify-between">
           <div className="flex justify-between items-start">
             <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest text-nowrap">Liquid Balance</span>
             <Wallet className="text-purple-500" size={20} />
           </div>
           <div>
             <div className="text-4xl font-black tracking-tighter">{formatCurrency(totalBalance)}</div>
             <p className="text-xs text-zinc-500 mt-1 font-bold">+2.5% vs last month</p>
           </div>
        </div>

        {/* Monthly Spend Bento Item */}
        <div className="md:col-span-4 md:row-span-1 bento-card p-8 flex flex-col justify-between">
           <div className="flex justify-between items-start">
             <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest text-nowrap">Monthly Spend</span>
             <ArrowDownRight className="text-red-500" size={20} />
           </div>
           <div>
             <div className="text-4xl font-black tracking-tighter">{formatCurrency(monthlySpend)}</div>
             <p className="text-xs text-red-500 mt-1 font-bold">12% over budget</p>
           </div>
        </div>

        {/* Recent Activity Bento Item */}
        <div className="md:col-span-7 md:row-span-2 bento-card p-10 overflow-hidden flex flex-col">
           <div className="flex justify-between items-center mb-8">
             <h3 className="text-xl font-bold">Recent Activity</h3>
             <Activity size={20} className="text-purple-500" />
           </div>
           <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
             {recentTransactions.map((tx) => (
               <div key={tx.id} className="flex justify-between items-center group/item cursor-pointer">
                 <div className="flex items-center gap-4">
                   <div className={cn(
                     "w-12 h-12 rounded-2xl flex items-center justify-center transition-all group-hover/item:scale-110",
                     tx.amount < 0 ? "bg-red-500/10 text-red-500" : "bg-green-500/10 text-green-500"
                   )}>
                     {tx.amount < 0 ? <ArrowDownRight size={20} /> : <ArrowUpRight size={20} />}
                   </div>
                   <div>
                     <p className="font-bold text-lg group-hover/item:text-purple-500 transition-colors">{tx.description}</p>
                     <p className="text-xs text-zinc-500 font-bold uppercase tracking-tighter">
                       {new Date(tx.date).toLocaleDateString()} • {formatCurrency(tx.amount)}
                     </p>
                   </div>
                 </div>
                 <div className={cn("text-xl font-black", tx.amount < 0 ? "text-white" : "text-green-500")}>
                    {formatCurrency(tx.amount)}
                 </div>
               </div>
             ))}
           </div>
        </div>

        {/* Spending Radar Bento Item */}
        <div className="md:col-span-5 md:row-span-2 bento-card p-8 flex flex-col">
           <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest mb-4">Allocation Radar</span>
           <div className="flex-1 min-h-0">
              <DashboardCharts netWorthData={[]} spendingData={spendingData} onlyRadar />
           </div>
        </div>

        {/* Markets Mini Bento */}
        <div className="md:col-span-3 md:row-span-1 bento-card p-8 flex items-center justify-between">
           <div className="space-y-1">
              <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Markets</span>
              <p className="font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                NASDAQ +1.2%
              </p>
           </div>
           <Target className="opacity-20" size={32} />
        </div>

        {/* Quest Mini Bento */}
        <div className="md:col-span-3 md:row-span-1 bento-card p-8 flex items-center justify-between bg-purple-600 text-white border-none cyber-glow-strong">
           <div className="space-y-1">
              <span className="text-[10px] font-black uppercase opacity-60 text-white">Quest</span>
              <p className="font-bold">Debt Free Lv. 8</p>
           </div>
           <Zap size={32} fill="white" />
        </div>

        <div className="md:col-span-6 md:row-span-1 bento-card p-8 flex items-center justify-between group cursor-pointer overflow-hidden relative">
           <div className="space-y-1 z-10">
              <h4 className="text-xl font-black tracking-tight group-hover:text-purple-400 transition-colors">READY TO INVEST?</h4>
              <p className="text-sm font-medium text-zinc-500">You have $1,200 unallocated this month.</p>
           </div>
           <div className="bg-purple-600 text-white p-4 rounded-2xl group-hover:scale-110 transition-transform z-10">
              <Plus size={24} />
           </div>
           <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-purple-600/10 transition-all" />
        </div>

      </div>
    </div>
  );
}
