# Spendwise - Personal Finance Dashboard

An interview-ready TypeScript + React solution for the fourth test program: a simple expense-tracking application.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite. To make a production build:

```bash
npm run build
```

For a no-install preview, open `dist/index.html` directly in a browser. The
build script makes this file portable for `file://` use.

## Requirements covered

| Requirement | Implementation |
| --- | --- |
| Add, edit, delete expenses | Validated add/edit form; edit and delete actions in each table row. |
| Amount, category, date, description | Required fields in the form (amount must be greater than zero). |
| Expenses in a table | Responsive transaction-history table. |
| Category and date-range filters | Category, from-date, to-date, and clear controls. |
| Total expenditure | Header card totals the currently displayed (filtered) records. |
| Category-wise chart | Accessible, labelled horizontal bar chart of the current filtered data. |
| Local persistence | A `useLocalStorage` hook saves the full expense list under `spendwise-expenses-v1`. |

## Design notes to discuss in the interview

- The app has one source of truth for expenses. Derived values (the filtered list, total, and category totals) are calculated from it, avoiding duplicated state.
- Dates are stored as `YYYY-MM-DD`, so string comparison is safe for the inclusive range filter and avoids timezone shifts.
- The table, total, and chart intentionally react to the same filtered list. This makes the displayed summary internally consistent.
- `localStorage` gives a no-backend persistence layer. A production version could replace the storage hook with an API layer without changing the components' responsibilities.
- `crypto.randomUUID()` produces client-side identifiers, with a small fallback for older browsers.
