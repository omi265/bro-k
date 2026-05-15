import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/utils";
import { Wallet, Plus, ArrowRight } from "lucide-react";
import { addBucket } from "@/app/actions/management";

export const dynamic = "force-dynamic";

export default async function BucketsPage() {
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

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Buckets</h2>
          <p className="text-muted-foreground text-lg">Manage your monthly budget envelopes.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Add Bucket Card */}
        <div className="bg-card border border-dashed border-border p-8 rounded-3xl flex flex-col items-center justify-center space-y-4 hover:border-primary/50 transition-colors group cursor-pointer">
           <form action={addBucket} className="w-full space-y-4">
              <h3 className="text-lg font-bold text-center">Create New Bucket</h3>
              <input 
                name="name"
                required
                placeholder="Bucket Name"
                className="w-full bg-secondary border border-border rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
              <input 
                name="budget"
                type="number"
                required
                placeholder="Monthly Budget"
                className="w-full bg-secondary border border-border rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
              <button className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-2xl font-bold hover:opacity-90 transition-all shadow-[0_0_15px_rgba(124,58,237,0.3)]">
                <Plus className="w-5 h-5" />
                Add Bucket
              </button>
           </form>
        </div>

        {buckets.map((bucket) => {
          const used = Math.abs(bucket.transactions.reduce((sum, t) => sum + t.amount, 0));
          const percent = Math.min((used / bucket.budget) * 100, 100);
          const remaining = Math.max(bucket.budget - used, 0);

          return (
            <div key={bucket.id} className="bg-card border border-border p-8 rounded-3xl space-y-6 group hover:border-primary/50 transition-colors">
              <div className="flex justify-between items-start">
                <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                  <Wallet className="w-6 h-6" />
                </div>
                <span className={cn(
                  "text-xs font-bold px-3 py-1 rounded-full",
                  percent > 90 ? "bg-red-500/10 text-red-500" : "bg-green-500/10 text-green-500"
                )}>
                  {Math.round(percent)}% Used
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-black tracking-tight">{bucket.name}</h3>
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-muted-foreground">Remaining</span>
                  <span className="text-white">{formatCurrency(remaining)}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="h-3 w-full bg-secondary rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full rounded-full transition-all duration-1000",
                      percent > 90 ? "bg-red-500" : percent > 75 ? "bg-yellow-500" : "bg-primary"
                    )} 
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs font-bold text-muted-foreground uppercase tracking-widest">
                  <span>Used: {formatCurrency(used)}</span>
                  <span>Goal: {formatCurrency(bucket.budget)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
