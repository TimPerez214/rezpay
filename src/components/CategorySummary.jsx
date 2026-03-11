import { categories } from "../data/categories";

export default function CategorySummary({ transactions, budgets }) {

  function childSpent(parentName, childName) {

    let total = 0;

    transactions.forEach((t) => {

      if (t.splits && t.splits.length > 0) {

        t.splits.forEach((s) => {

          if (
            s.parentCategory === parentName &&
            s.category === childName
          ) {

            total += Number(s.amount);

          }

        });

      }

      else if (
        t.parentCategory === parentName &&
        t.category === childName
      ) {

        total += Math.abs(Number(t.amount));

      }

    });

    return total;

  }

  function getBudgetStatusClass(spent, budget) {

    if (!budget) {
      return spent > 0 ? "text-red-400" : "text-green-400";
    }

    const ratio = spent / budget;

    if (ratio >= 1) return "text-red-400";
    if (ratio >= 0.8) return "text-yellow-400";

    return "text-green-400";

  }

  return (

    <div className="grid md:grid-cols-2 gap-6">

      {categories.map((parent) => {

        const parentBudget = parent.children.reduce(
          (sum, child) => sum + (budgets[child] || 0),
          0
        );

        let parentSpent = 0;

        parent.children.forEach((child) => {

          parentSpent += childSpent(parent.name, child);

        });

        if (parentSpent === 0 && parentBudget === 0) return null;

        return (

          <div
            key={parent.name}
            className="bg-[#111827] border border-gray-800 rounded-xl p-6"
          >

            <div className="flex justify-between mb-4">

              <h2 className="text-lg text-gray-200">
                {parent.name}
              </h2>

              <span className="text-lg">
                <span className={getBudgetStatusClass(parentSpent, parentBudget)}>
                  ${parentSpent.toFixed(2)}
                </span>
                <span className="text-white">
                  {" / "}
                  ${parentBudget.toFixed(2)}
                </span>
              </span>

            </div>

            <div className="space-y-2">

              {parent.children.map((child) => {

                const spent = childSpent(parent.name, child);
                const budget = budgets[child] || 0;

                if (spent === 0 && budget === 0) return null;

                return (

                  <div
                    key={child}
                    className="flex justify-between text-sm"
                  >

                    <span className="text-gray-400">
                      {child}
                    </span>

                    <span>
                      <span className={getBudgetStatusClass(spent, budget)}>
                        ${spent.toFixed(2)}
                      </span>
                      <span className="text-gray-200">
                        {" / "}
                        ${budget.toFixed(2)}
                      </span>
                    </span>

                  </div>

                );

              })}

            </div>

          </div>

        );

      })}

    </div>

  );

}
