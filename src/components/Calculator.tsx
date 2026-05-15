"use client";

import { useState, useEffect } from "react";
import { Delete, Divide, Minus, Plus, X, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface CalculatorProps {
  onValueChange: (value: string) => void;
  onConfirm: () => void;
}

export function Calculator({ onValueChange, onConfirm }: CalculatorProps) {
  const [input, setInput] = useState("0");

  const handleNumber = (num: string) => {
    setInput((prev) => (prev === "0" ? num : prev + num));
  };

  const handleOperator = (op: string) => {
    const lastChar = input[input.length - 1];
    if (["+", "-", "*", "/"].includes(lastChar)) {
      setInput((prev) => prev.slice(0, -1) + op);
    } else {
      setInput((prev) => prev + op);
    }
  };

  const handleDelete = () => {
    setInput((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0"));
  };

  const handleClear = () => {
    setInput("0");
  };

  const handleCalculate = () => {
    try {
      // Safely evaluate simple math expressions
      // Only allow numbers and operators
      const sanitized = input.replace(/[^-+*/0-9.]/g, '');
      const result = Function(`'use strict'; return (${sanitized})`)();
      const roundedResult = Math.round(result * 100) / 100;
      setInput(String(roundedResult));
    } catch (e) {
      // If error, just keep current input
    }
  };

  useEffect(() => {
    onValueChange(input);
  }, [input, onValueChange]);

  const buttons = [
    { label: "C", action: handleClear, type: "secondary" },
    { label: "÷", action: () => handleOperator("/"), type: "operator" },
    { label: "×", action: () => handleOperator("*"), type: "operator" },
    { label: "DEL", action: handleDelete, type: "secondary", icon: Delete },
    
    { label: "7", action: () => handleNumber("7") },
    { label: "8", action: () => handleNumber("8") },
    { label: "9", action: () => handleNumber("9") },
    { label: "−", action: () => handleOperator("-"), type: "operator" },
    
    { label: "4", action: () => handleNumber("4") },
    { label: "5", action: () => handleNumber("5") },
    { label: "6", action: () => handleNumber("6") },
    { label: "+", action: () => handleOperator("+"), type: "operator" },
    
    { label: "1", action: () => handleNumber("1") },
    { label: "2", action: () => handleNumber("2") },
    { label: "3", action: () => handleNumber("3") },
    { label: "=", action: handleCalculate, type: "primary" },
    
    { label: "0", action: () => handleNumber("0"), colSpan: 2 },
    { label: ".", action: () => handleNumber(".") },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-secondary/50 p-6 rounded-3xl border border-border text-right relative overflow-hidden group">
        <div className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-1">Amount</div>
        <div className="text-4xl font-black tracking-tighter truncate">
          {input}
        </div>
        <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all" />
      </div>

      <div className="grid grid-cols-4 gap-3">
        {buttons.map((btn, i) => (
          <button
            key={i}
            type="button"
            onClick={btn.action}
            className={cn(
              "h-14 flex items-center justify-center rounded-2xl font-bold text-lg transition-all active:scale-90",
              btn.colSpan === 2 ? "col-span-2" : "",
              btn.type === "primary" ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(124,58,237,0.3)] hover:opacity-90" :
              btn.type === "operator" ? "bg-secondary text-primary border border-border hover:bg-muted" :
              btn.type === "secondary" ? "bg-secondary text-muted-foreground border border-border hover:bg-muted" :
              "bg-secondary/50 text-white border border-border hover:bg-muted"
            )}
          >
            {btn.icon ? <btn.icon className="w-5 h-5" /> : btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}
