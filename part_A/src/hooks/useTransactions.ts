import { useState, useEffect, useMemo } from "react";
import type { Transaction, TransactionStatus } from "../types/Transaction";

export type SortDirection = "asc" | "desc";

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [statusFilter, setStatusFilter] = useState<TransactionStatus | "all">("all");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadTransactions = async () => {
      setError(null);
      setIsLoading(true);

      try {
        const delay = Math.random() * 300 + 300;
        await new Promise((resolve) => setTimeout(resolve, delay));

        const response = await fetch("/transactions.json");

        if (!response.ok) {
          throw new Error(`Failed to load transactions: ${response.status}`);
        }

        const data: Transaction[] = await response.json();
        setTransactions(data);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to load transactions";
        setError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    loadTransactions();
  }, []);

  const visibleTransactions = useMemo(() => {
    let filtered = [...transactions];

    if (statusFilter !== "all") {
      filtered = filtered.filter((t) => t.status === statusFilter);
    }

    filtered.sort((a, b) => {
      const dateA = Date.parse(a.date) || 0;
      const dateB = Date.parse(b.date) || 0;
      return sortDirection === "asc" ? dateA - dateB : dateB - dateA;
    });

    return filtered;
  }, [transactions, statusFilter, sortDirection]);

  const addTransaction = (transaction: Omit<Transaction, "id">) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString() + Math.random().toString(36).slice(2, 11),
    };
    setTransactions((prev) => [...prev, newTransaction]);
  };

  const removeTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const updateStatus = (id: string, status: TransactionStatus) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t))
    );
  };

  return {
    statusFilter,
    sortDirection,
    visibleTransactions,
    isLoading,
    error,
    setStatusFilter,
    setSortDirection,
    addTransaction,
    removeTransaction,
    updateStatus,
  };
}
