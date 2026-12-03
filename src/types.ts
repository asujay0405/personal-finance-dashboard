export type Expense = {
  id: string;
  amount: number;
  category: string;
  date: string;
  description: string;
};

export type ExpenseDraft = Omit<Expense, "id">;

export type Filters = {
  category: string;
  startDate: string;
  endDate: string;
};
