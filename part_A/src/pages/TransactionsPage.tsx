import { useTransactions } from "../hooks/useTransactions";
import { TransactionsToolbar } from "../components/TransactionsToolbar";
import { AddTransactionForm } from "../components/AddTransactionForm";
import { TransactionList } from "../components/TransactionList";

export function TransactionsPage() {
  const {
    isLoading,
    visibleTransactions,
    error,
    statusFilter,
    sortDirection,
    setStatusFilter,
    setSortDirection,
    addTransaction,
    removeTransaction,
    updateStatus,
  } = useTransactions();

  return (
    <div className="pageContainer">
      <header className="pageHeader">
        <h1>Transactions</h1>
      </header>

      {isLoading ? (
        <div>Loading...</div>
      ) : error ? (
        <div>Error: {error}</div>
      ) : (
        <div className="sectionsGrid">
          <section className="card">
            <div className="cardHeader">
              <h2>Results</h2>
              <div>Total: {visibleTransactions.length}</div>
            </div>
            <div className="cardBody">
              <TransactionsToolbar
                statusFilter={statusFilter}
                sortDirection={sortDirection}
                onStatusFilterChange={setStatusFilter}
                onSortDirectionChange={setSortDirection}
              />
              <TransactionList
                transactions={visibleTransactions}
                onUpdateStatus={updateStatus}
                onRemoveTransaction={removeTransaction}
              />
            </div>
          </section>

          <section className="card">
            <div className="cardHeader">
              <h2>Add Transaction</h2>
            </div>
            <div className="cardBody">
              <AddTransactionForm onAddTransaction={addTransaction} />
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
