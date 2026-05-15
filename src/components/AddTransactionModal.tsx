"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Plus, Calendar, Tag, CreditCard, DollarSign } from "lucide-react";
import { addTransaction } from "@/app/actions/transactions";
import { cn } from "@/lib/utils";

import { Calculator } from "./Calculator";

interface AddTransactionModalProps {
  accounts: { id: string; name: string }[];
  buckets: { id: string; name: string }[];
}

export function AddTransactionModal({ accounts, buckets }: AddTransactionModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [amount, setAmount] = useState("0");
  const [isExpense, setIsExpense] = useState(true);

  async function handleSubmit(formData: FormData) {
    setIsPending(true);
    try {
      // Calculate final amount based on expense toggle
      const numericAmount = parseFloat(amount);
      const finalAmount = isExpense ? -Math.abs(numericAmount) : Math.abs(numericAmount);
      
      const data = new FormData();
      data.append("description", formData.get("description") as string);
      data.append("amount", String(finalAmount));
      data.append("accountId", formData.get("accountId") as string);
      data.append("bucketId", formData.get("bucketId") as string);
      data.append("date", formData.get("date") as string);

      await addTransaction(data);
      setIsOpen(false);
      setAmount("0");
    } catch (error) {
      console.error(error);
      alert("Failed to add transaction");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-bold hover:opacity-90 transition-all shadow-[0_0_20px_rgba(124,58,237,0.4)] active:scale-95"
      >
        <Plus className="w-5 h-5" />
        Add Transaction
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-card border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-border flex justify-between items-center bg-card">
                <h3 className="text-xl font-bold">New Transaction</h3>
                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-muted rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto max-h-[80vh] custom-scrollbar">
                <form action={handleSubmit} className="p-6 space-y-6">
                  {/* Type Toggle */}
                  <div className="flex bg-secondary p-1 rounded-2xl">
                    <button 
                      type="button"
                      onClick={() => setIsExpense(true)}
                      className={cn(
                        "flex-1 py-2 rounded-xl text-sm font-bold transition-all",
                        isExpense ? "bg-card text-white shadow-sm" : "text-muted-foreground"
                      )}
                    >
                      Expense
                    </button>
                    <button 
                      type="button"
                      onClick={() => setIsExpense(false)}
                      className={cn(
                        "flex-1 py-2 rounded-xl text-sm font-bold transition-all",
                        !isExpense ? "bg-card text-white shadow-sm" : "text-muted-foreground"
                      )}
                    >
                      Income
                    </button>
                  </div>

                  {/* Calculator Section */}
                  <Calculator 
                    onValueChange={(val) => setAmount(val)} 
                    onConfirm={() => {}} 
                  />

                  <div className="space-y-4 pt-4 border-t border-border">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Description</label>
                      <div className="relative">
                        <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input 
                          name="description"
                          required
                          placeholder="e.g. Starbucks, Rent, Salary"
                          className="w-full bg-secondary/50 border border-border rounded-2xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Account</label>
                        <div className="relative">
                          <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <select 
                            name="accountId"
                            required
                            className="w-full bg-secondary/50 border border-border rounded-2xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none cursor-pointer"
                          >
                            <option value="">Select Account</option>
                            {accounts.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Bucket (Optional)</label>
                        <div className="relative">
                          <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <select 
                            name="bucketId"
                            className="w-full bg-secondary/50 border border-border rounded-2xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none cursor-pointer"
                          >
                            <option value="">No Bucket</option>
                            {buckets.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <input 
                            name="date"
                            type="date"
                            defaultValue={new Date().toISOString().split('T')[0]}
                            className="w-full bg-secondary/50 border border-border rounded-2xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={isPending}
                    className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-bold text-lg hover:opacity-90 transition-all shadow-[0_0_20px_rgba(124,58,237,0.4)] disabled:opacity-50 flex items-center justify-center gap-2 mt-4"
                  >
                    {isPending ? "Adding..." : "Save Transaction"}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
