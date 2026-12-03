import type { Expense, Filters } from "../types";

export const defaultCategories = [
  "Groceries",
  "Dining",
  "Transport",
  "Utilities",
  "Entertainment",
  "Health",
  "Shopping",
  "Other",
];

export function filterExpenses(expenses: Expense[], filters: Filters): Expense[] {
  return expenses.filter((expense) => {
    const matchesCategory = !filters.category || expense.category === filters.category;
    const afterStart = !filters.startDate || expense.date >= filters.startDate;
    const beforeEnd = !filters.endDate || expense.date <= filters.endDate;
    return matchesCategory && afterStart && beforeEnd;
  });
}

export function totalExpenses(expenses: Expense[]): number {
  return expenses.reduce((total, expense) => total + expense.amount, 0);
}

export function totalsByCategory(expenses: Expense[]): [string, number][] {
  const totals = new Map<string, number>();
  expenses.forEach((expense) => {
    totals.set(expense.category, (totals.get(expense.category) ?? 0) + expense.amount);
  });

  return [...totals.entries()].sort(([, first], [, second]) => second - first);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export function allCategories(expenses: Expense[]): string[] {
  return [...new Set([...defaultCategories, ...expenses.map((expense) => expense.category)])].sort();
}
