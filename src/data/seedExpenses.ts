import type { Expense } from "../types";

export const seedExpenses: Expense[] = [
  {
    id: "seed-grocery",
    amount: 84.5,
    category: "Groceries",
    date: "2026-11-30",
    description: "Weekly grocery shop",
  },
  {
    id: "seed-transport",
    amount: 28,
    category: "Transport",
    date: "2026-11-28",
    description: "Train and bus top-up",
  },
  {
    id: "seed-entertainment",
    amount: 36,
    category: "Entertainment",
    date: "2026-11-23",
    description: "Cinema tickets",
  },
  {
    id: "seed-utilities",
    amount: 62.8,
    category: "Utilities",
    date: "2026-11-18",
    description: "Internet bill",
  },
];
