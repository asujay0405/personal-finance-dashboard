import { useEffect, useState, type FormEvent } from "react";
import type { Expense, ExpenseDraft } from "../types";

type ExpenseFormProps = {
  categories: string[];
  expenseToEdit: Expense | null;
  onSave: (draft: ExpenseDraft) => void;
  onCancel: () => void;
};

const emptyDraft: ExpenseDraft = {
  amount: 0,
  category: "",
  date: new Date().toISOString().slice(0, 10),
  description: "",
};

export function ExpenseForm({
  categories,
  expenseToEdit,
  onSave,
  onCancel,
}: ExpenseFormProps) {
  const [draft, setDraft] = useState<ExpenseDraft>(emptyDraft);
  const [error, setError] = useState("");

  useEffect(() => {
    setDraft(expenseToEdit ? { ...expenseToEdit } : emptyDraft);
    setError("");
  }, [expenseToEdit]);

  function update<K extends keyof ExpenseDraft>(
    field: K,
    value: ExpenseDraft[K],
  ) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedDescription = draft.description.trim();
    const trimmedCategory = draft.category.trim();

    if (!Number.isFinite(draft.amount) || draft.amount <= 0) {
      setError("Enter an amount greater than zero.");
      return;
    }

    if (!trimmedCategory || !draft.date || !trimmedDescription) {
      setError("Category, date, and description are required.");
      return;
    }

    onSave({
      ...draft,
      category: trimmedCategory,
      description: trimmedDescription,
    });

    if (!expenseToEdit) {
      setDraft(emptyDraft);
    }
  }

  const isEditing = Boolean(expenseToEdit);

  return (
    <section className="panel entry-panel" aria-labelledby="expense-form-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">
            {isEditing ? "Update a record" : "New transaction"}
          </p>
          <h2 id="expense-form-title">
            {isEditing ? "Edit expense" : "Add an expense"}
          </h2>
        </div>
      </div>

      <form className="expense-form" onSubmit={submit} noValidate>
        <label>
          Amount
          <div className="amount-input">
            <span aria-hidden="true">₹</span>
            <input
              aria-label="Amount"
              min="0.01"
              onChange={(event) => update("amount", Number(event.target.value))}
              required
              step="0.01"
              type="number"
              value={draft.amount || ""}
            />
          </div>
        </label>

        <label>
          Category
          <select
            onChange={(event) => update("category", event.target.value)}
            required
            value={draft.category}
          >
            <option disabled value="">
              Select a category
            </option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label>
          Date
          <input
            onChange={(event) => update("date", event.target.value)}
            required
            type="date"
            value={draft.date}
          />
        </label>

        <label className="description-field">
          Description
          <input
            maxLength={120}
            onChange={(event) => update("description", event.target.value)}
            placeholder="What was this for?"
            required
            value={draft.description}
          />
        </label>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <div className="form-actions">
          {isEditing && (
            <button
              className="button secondary"
              onClick={onCancel}
              type="button"
            >
              Cancel
            </button>
          )}

          <button className="button primary" type="submit">
            {isEditing ? "Save changes" : "Add expense"}
          </button>
        </div>
      </form>
    </section>
  );
}
