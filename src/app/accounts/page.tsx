import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/utils";
import { CreditCard, Plus, Landmark, Wallet as WalletIcon, Coins } from "lucide-react";
import { addAccount } from "@/app/actions/management";

export const dynamic = "force-dynamic";

export default async function AccountsPage() {
  const accounts = await prisma.account.findMany({
    orderBy: { name: 'asc' }
  });

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  const getIcon = (type: string) => {
    switch(type) {
      case 'CREDIT_CARD': return CreditCard;
      case 'INVESTMENT': return Landmark;
      case 'SAVINGS': return Coins;
      default: return WalletIcon;
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Accounts</h2>
          <p className="text-muted-foreground text-lg">Manage your banks, cards, and cash.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add Account Card */}
        <div className="bg-card border border-border p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold">Add New Account</h3>
          <form action={addAccount} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Account Name</label>
              <input 
                name="name"
                required
                placeholder="e.g. Chase Sapphire"
                className="w-full bg-secondary/50 border border-border rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Type</label>
              <select 
                name="type"
                required
                className="w-full bg-secondary/50 border border-border rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none cursor-pointer"
              >
                <option value="CHECKING">Checking</option>
                <option value="SAVINGS">Savings</option>
                <option value="CREDIT_CARD">Credit Card</option>
                <option value="INVESTMENT">Investment</option>
                <option value="LOAN">Loan</option>
                <option value="CASH">Cash</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Current Balance</label>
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
              Add Account
            </button>
          </form>
        </div>

        {/* Accounts List */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-start">
          {accounts.map((account) => {
            const Icon = getIcon(account.type);
            const isNegative = ['CREDIT_CARD', 'LOAN'].includes(account.type);

            return (
              <div key={account.id} className="bg-card border border-border p-6 rounded-3xl flex items-center justify-between group hover:border-primary/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-secondary rounded-2xl text-muted-foreground group-hover:text-primary transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold">{account.name}</p>
                    <p className="text-xs text-muted-foreground uppercase tracking-tighter">{account.type.replace('_', ' ')}</p>
                  </div>
                </div>
                <p className={cn(
                  "font-black text-lg",
                  isNegative ? "text-white/80" : "text-white"
                )}>
                  {formatCurrency(account.balance)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
