import { formatCurrency, totalsByCategory } from "../utils/expenseUtils";
import type { Expense } from "../types";

type CategoryChartProps = {
  expenses: Expense[];
};

const colors = ["#5965e8", "#1da87a", "#ec895b", "#9b69d9", "#dc5c78", "#4896ce", "#d9a83d", "#607089"];

export function CategoryChart({ expenses }: CategoryChartProps) {
  const categoryTotals = totalsByCategory(expenses);
  const largestTotal = categoryTotals[0]?.[1] ?? 0;

  return (
    <section className="panel chart-panel" aria-labelledby="category-chart-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Spending breakdown</p>
          <h2 id="category-chart-title">By category</h2>
        </div>
      </div>

      {categoryTotals.length === 0 ? (
        <div className="empty-state compact"><p>No data to chart yet.</p></div>
      ) : (
        <ul className="bar-chart" aria-label="Expenditure by category">
          {categoryTotals.map(([category, total], index) => (
            <li key={category}>
              <div className="bar-chart-label">
                <span><i aria-hidden="true" style={{ backgroundColor: colors[index % colors.length] }} />{category}</span>
                <strong>{formatCurrency(total)}</strong>
              </div>
              <div className="bar-track" aria-hidden="true">
                <div
                  className="bar-fill"
                  style={{
                    backgroundColor: colors[index % colors.length],
                    width: `${Math.max((total / largestTotal) * 100, 2)}%`,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
