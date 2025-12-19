import type { ChangeEvent } from "react";
import type { Transaction, TransactionStatus } from "../types/Transaction";

interface TransactionRowProps {
  transaction: Transaction;
  onUpdateStatus: (id: string, status: TransactionStatus) => void;
  onRemoveTransaction: (id: string) => void;
}

export function TransactionRow({
  transaction,
  onUpdateStatus,
  onRemoveTransaction,
}: TransactionRowProps) {
  const handleStatusChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onUpdateStatus(transaction.id, event.target.value as TransactionStatus);
  };

  const handleDelete = () => {
    onRemoveTransaction(transaction.id);
  };

  const formattedDate = new Date(transaction.date).toLocaleDateString();
  const isHighlighted = transaction.amount > 10000;

  return (
    <div className={`row ${isHighlighted ? "highlight" : ""}`}>
      <div className="cell">{transaction.customerName}</div>
      <div className="cell">{formattedDate}</div>
      <div className="cell">₪{transaction.amount.toLocaleString()}</div>
      <div className="cell">{transaction.status}</div>
      <div className="cell actions">
        <select
          id={`status-${transaction.id}`}
          className="select"
          value={transaction.status}
          onChange={handleStatusChange}
          aria-label="Update status"
        >
          <option value="approved">Approved</option>
          <option value="pending">Pending</option>
          <option value="rejected">Rejected</option>
        </select>
        <button onClick={handleDelete} type="button" className="button">
          Delete
        </button>
      </div>
    </div>
  );
}
