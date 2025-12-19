import type { Transaction } from "../types/Transaction";
import { TransactionRow } from "./TransactionRow";

interface TransactionListProps {
  transactions: Transaction[];
  onUpdateStatus: (id: string, status: Transaction["status"]) => void;
  onRemoveTransaction: (id: string) => void;
}

export function TransactionList({
  transactions,
  onUpdateStatus,
  onRemoveTransaction,
}: TransactionListProps) {
  if (transactions.length === 0) {
    return <div className="emptyState">No transactions found</div>;
  }

  return (
    <div className="list">
      <div className="listHeader">
        <div className="cell">Customer</div>
        <div className="cell">Date</div>
        <div className="cell">Amount</div>
        <div className="cell">Status</div>
        <div className="cell">Actions</div>
      </div>
      {transactions.map((transaction) => (
        <TransactionRow
          key={transaction.id}
          transaction={transaction}
          onUpdateStatus={onUpdateStatus}
          onRemoveTransaction={onRemoveTransaction}
        />
      ))}
    </div>
  );
}
