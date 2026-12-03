import { useMemo, useState } from "react";
import { CategoryChart } from "./components/CategoryChart";
import { ExpenseFilters } from "./components/ExpenseFilters";
import { ExpenseForm } from "./components/ExpenseForm";
import { ExpenseTable } from "./components/ExpenseTable";
import { seedExpenses } from "./data/seedExpenses";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type { Expense, ExpenseDraft, Filters } from "./types";
import { allCategories, filterExpenses, formatCurrency, totalExpenses } from "./utils/expenseUtils";

const initialFilters: Filters = { category: "", startDate: "", endDate: "" };
const storageKey = "spendwise-expenses-v1";

function createId(): string {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default function App() {
  const [expenses, setExpenses] = useLocalStorage<Expense[]>(storageKey, seedExpenses);
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [expenseToEdit, setExpenseToEdit] = useState<Expense | null>(null);

  const visibleExpenses = useMemo(
    () => filterExpenses(expenses, filters).sort((first, second) => second.date.localeCompare(first.date)),
    [expenses, filters],
  );
  const categories = useMemo(() => allCategories(expenses), [expenses]);
  const total = useMemo(() => totalExpenses(visibleExpenses), [visibleExpenses]);

  function saveExpense(draft: ExpenseDraft) {
    if (expenseToEdit) {
      setExpenses((current) => current.map((expense) => (
        expense.id === expenseToEdit.id ? { ...draft, id: expense.id } : expense
      )));
      setExpenseToEdit(null);
      return;
    }

    setExpenses((current) => [{ ...draft, id: createId() }, ...current]);
  }

  function deleteExpense(id: string) {
    setExpenses((current) => current.filter((expense) => expense.id !== id));
    if (expenseToEdit?.id === id) setExpenseToEdit(null);
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <div>
          <p className="brand"><span>✦</span> Spendwise</p>
          <h1>Make every rupee visible.</h1>
          <p className="subtitle">A calm place to record, understand, and manage your daily spending.</p>
        </div>
        <aside className="total-card" aria-label="Total displayed expenditure">
          <span>Displayed expenditure</span>
          <strong>{formatCurrency(total)}</strong>
          <small>{visibleExpenses.length} {visibleExpenses.length === 1 ? "transaction" : "transactions"}</small>
        </aside>
      </header>

      <ExpenseFilters categories={categories} filters={filters} onChange={setFilters} />

      <div className="dashboard-grid">
        <ExpenseForm
          categories={categories}
          expenseToEdit={expenseToEdit}
          onCancel={() => setExpenseToEdit(null)}
          onSave={saveExpense}
        />
        <CategoryChart expenses={visibleExpenses} />
        <ExpenseTable expenses={visibleExpenses} onDelete={deleteExpense} onEdit={setExpenseToEdit} />
      </div>
    </main>
  );
}
