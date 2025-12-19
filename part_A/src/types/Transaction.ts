export type TransactionStatus = "approved" | "pending" | "rejected";

export interface Transaction {
  id: string;
  customerName: string;
  amount: number;
  date: string; // ISO date string
  status: TransactionStatus;
  description?: string;
}

