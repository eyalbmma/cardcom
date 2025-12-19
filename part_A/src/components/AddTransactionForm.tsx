import { useState } from "react";
import type { FormEvent } from "react";
import type { Transaction, TransactionStatus } from "../types/Transaction";

interface AddTransactionFormProps {
  onAddTransaction: (transaction: Omit<Transaction, "id">) => void;
}

export function AddTransactionForm({ onAddTransaction }: AddTransactionFormProps) {
  const [customerName, setCustomerName] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  const [status, setStatus] = useState<TransactionStatus>("pending");
  const [errors, setErrors] = useState<{
    customerName?: string;
    date?: string;
    amount?: string;
  }>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: { customerName?: string; date?: string; amount?: string } = {};

    if (!customerName.trim()) {
      newErrors.customerName = "Customer name is required";
    }

    if (!date) {
      newErrors.date = "Date is required";
    }

    const amountNum = parseFloat(amount);
    if (!amount || isNaN(amountNum) || amountNum <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onAddTransaction({
      customerName: customerName.trim(),
      date: date,
      amount: amountNum,
      status,
    });

    setCustomerName("");
    setDate("");
    setAmount("");
    setStatus("pending");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="formRow">
        <div className="field">
          <label htmlFor="customer-name" className="fieldLabel">
            Customer Name:
          </label>
          <input
            id="customer-name"
            className="input"
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
          {errors.customerName && <div className="errorText">{errors.customerName}</div>}
        </div>
      </div>

      <div className="formRow">
        <div className="field">
          <label htmlFor="transaction-date" className="fieldLabel">
            Date:
          </label>
          <input
            id="transaction-date"
            className="input"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          {errors.date && <div className="errorText">{errors.date}</div>}
        </div>
      </div>

      <div className="formRow">
        <div className="field">
          <label htmlFor="transaction-amount" className="fieldLabel">
            Amount:
          </label>
          <input
            id="transaction-amount"
            className="input"
            type="number"
            step="0.01"
            min="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          {errors.amount && <div className="errorText">{errors.amount}</div>}
        </div>
      </div>

      <div className="formRow">
        <div className="field">
          <label htmlFor="transaction-status" className="fieldLabel">
            Status:
          </label>
          <select
            id="transaction-status"
            className="select"
            value={status}
            onChange={(e) => setStatus(e.target.value as TransactionStatus)}
          >
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      <button type="submit" className="primaryButton">
        Add Transaction
      </button>
    </form>
  );
}
