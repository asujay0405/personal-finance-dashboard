import type { Expense } from "../types";
import { formatCurrency, formatDate } from "../utils/expenseUtils";

type ExpenseTableProps = {
  expenses: Expense[];
  onDelete: (id: string) => void;
  onEdit: (expense: Expense) => void;
};

export function ExpenseTable({ expenses, onDelete, onEdit }: ExpenseTableProps) {
  return (
    <section className="panel table-panel" aria-labelledby="expenses-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Transaction history</p>
          <h2 id="expenses-title">Expenses</h2>
        </div>
        <span className="record-count">{expenses.length} {expenses.length === 1 ? "item" : "items"}</span>
      </div>

      {expenses.length === 0 ? (
        <div className="empty-state">
          <p>No matching expenses.</p>
          <span>Try adjusting the filters or add a new transaction.</span>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Description</th>
                <th scope="col">Category</th>
                <th className="amount-column" scope="col">Amount</th>
                <th scope="col"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id}>
                  <td data-label="Date">{formatDate(expense.date)}</td>
                  <td data-label="Description" className="description-cell">{expense.description}</td>
                  <td data-label="Category"><span className="category-pill">{expense.category}</span></td>
                  <td data-label="Amount" className="amount-cell">{formatCurrency(expense.amount)}</td>
                  <td className="actions-cell">
                    <button className="icon-button" onClick={() => onEdit(expense)} type="button">Edit</button>
                    <button
                      className="icon-button danger"
                      onClick={() => {
                        if (window.confirm(`Delete “${expense.description}”?`)) onDelete(expense.id);
                      }}
                      type="button"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
