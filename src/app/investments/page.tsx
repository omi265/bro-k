import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/utils";
import { TrendingUp, Plus, History, ArrowUpRight } from "lucide-react";
import { addAccount } from "@/app/actions/management";

export const dynamic = "force-dynamic";

export default async function InvestmentsPage() {
  const investmentAccounts = await prisma.account.findMany({
    where: { type: 'INVESTMENT' },
    include: {
      valuations: {
        orderBy: { date: 'desc' },
        take: 5
      }
    }
  });

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Investments</h2>
          <p className="text-muted-foreground text-lg">Track your portfolio and asset growth.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Manage & Add */}
        <div className="space-y-8">
          <div className="bg-card border border-border p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-bold">Add Investment</h3>
            <form action={addAccount} className="space-y-4">
              <input type="hidden" name="type" value="INVESTMENT" />
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Asset Name</label>
                <input 
                  name="name"
                  required
                  placeholder="e.g. S&P 500 Index"
                  className="w-full bg-secondary/50 border border-border rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Initial Value</label>
                <input 
                  name="balance"
                  type="number"
                  step="0.01"
                  required
                  placeholder="0.00"
                  className="w-full bg-secondary/50 border border-border rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
              </div>
              <button className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-2xl font-bold hover:opacity-90 transition-all shadow-[0_0_15px_rgba(124,58,237,0.3)]">
                <Plus className="w-5 h-5" />
                Add Asset
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Assets List */}
        <div className="lg:col-span-2 space-y-6">
          {investmentAccounts.length === 0 && (
            <div className="bg-card border border-dashed border-border p-12 rounded-3xl text-center">
              <p className="text-muted-foreground">No investment assets tracked yet.</p>
            </div>
          )}
          
          {investmentAccounts.map((account) => (
            <div key={account.id} className="bg-card border border-border p-8 rounded-3xl space-y-6 group hover:border-primary/50 transition-colors">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{account.name}</h3>
                    <p className="text-sm text-muted-foreground">Investment Portfolio</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-white">{formatCurrency(account.balance)}</p>
                  <span className="text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-lg">
                    +0.00%
                  </span>
                </div>
              </div>

              <div className="pt-6 border-t border-border">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Recent Valuations</h4>
                  <button className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
                    <History className="w-3 h-3" />
                    History
                  </button>
                </div>
                <div className="space-y-3">
                   {account.valuations.length === 0 ? (
                     <p className="text-xs text-muted-foreground italic">No valuations recorded yet.</p>
                   ) : (
                     account.valuations.map((v) => (
                       <div key={v.id} className="flex justify-between items-center text-sm">
                         <span className="text-muted-foreground">{new Date(v.date).toLocaleDateString()}</span>
                         <span className="font-bold">{formatCurrency(v.value)}</span>
                       </div>
                     ))
                   )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
