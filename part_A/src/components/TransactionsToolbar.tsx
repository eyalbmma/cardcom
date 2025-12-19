import type { ChangeEvent } from "react";
import type { TransactionStatus } from "../types/Transaction";
import type { SortDirection } from "../hooks/useTransactions";

interface TransactionsToolbarProps {
  statusFilter: TransactionStatus | "all";
  sortDirection: SortDirection;
  onStatusFilterChange: (filter: TransactionStatus | "all") => void;
  onSortDirectionChange: (direction: SortDirection) => void;
}

export function TransactionsToolbar({
  statusFilter,
  sortDirection,
  onStatusFilterChange,
  onSortDirectionChange,
}: TransactionsToolbarProps) {
  const handleStatusChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;
    onStatusFilterChange(value === "all" ? "all" : (value as TransactionStatus));
  };

  const handleSortToggle = () => {
    onSortDirectionChange(sortDirection === "asc" ? "desc" : "asc");
  };

  return (
    <div className="toolbar">
      <div className="toolbarRow">
        <div className="field">
          <label htmlFor="status-filter" className="fieldLabel">
            Filter by status:
          </label>
          <select
            id="status-filter"
            className="select"
            value={statusFilter}
            onChange={handleStatusChange}
          >
            <option value="all">All</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <button onClick={handleSortToggle} type="button" className="button">
          Sort: {sortDirection === "desc" ? "Newest" : "Oldest"}
        </button>
      </div>
    </div>
  );
}
