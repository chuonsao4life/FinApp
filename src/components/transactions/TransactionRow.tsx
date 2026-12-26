"use client";

import { ChevronRight } from "lucide-react";
import { useEntry } from "@/components/EntryProvider";
import { categoryLabel } from "@/lib/categories";
import { formatSigned } from "@/lib/money";
import type { Transaction } from "@/lib/types";
import { CategoryIcon } from "./CategoryIcon";

export function TransactionRow({ tx }: { tx: Transaction }) {
  const { openEdit } = useEntry();
  const income = tx.type === "income";
  const label = categoryLabel(tx.type, tx.category);
  return (
    <button
      type="button"
      onClick={() => openEdit(tx)}
      className="flex w-full touch-manipulation items-center gap-3 px-4 py-3 text-left transition-colors active:bg-raised"
    >
      <CategoryIcon id={tx.category} />
      <span className="min-w-0 flex-1">
        <span className="block truncate">{tx.note || label}</span>
        {tx.note && <span className="block text-sm text-muted">{label}</span>}
      </span>
      <span className={`font-medium whitespace-nowrap tabular-nums ${income ? "text-good" : ""}`}>
        {formatSigned(income ? tx.amount : -tx.amount)}
      </span>
      <ChevronRight size={16} className="shrink-0 text-muted/60" aria-hidden />
    </button>
  );
}
