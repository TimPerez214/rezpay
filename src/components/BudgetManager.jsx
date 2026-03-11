import { useState, useEffect } from "react";
import { categories } from "../data/categories";
import { apiUrl } from "../utils/apiBaseUrl";

export default function BudgetManager({ budgets, onSaveBudgets }) {

  const [localBudgets, setLocalBudgets] = useState({});
  const [saveTimer, setSaveTimer] = useState(null);

  useEffect(() => {
    setLocalBudgets(budgets || {});
  }, [budgets]);

  async function persistBudgets(updatedBudgets) {

    await fetch(
      apiUrl("/api/budgets"),
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedBudgets)
      }
    );

    onSaveBudgets(updatedBudgets);

  }

  function updateBudget(category, value) {

    const updated = {
      ...localBudgets,
      [category]: Number(value)
    };

    setLocalBudgets(updated);

    if (saveTimer) clearTimeout(saveTimer);

    const timer = setTimeout(() => {

      persistBudgets(updated);

    }, 1000);

    setSaveTimer(timer);

  }

  return (

    <div className="grid md:grid-cols-2 gap-6">

      {categories.map((parent) => {

        const parentBudget = parent.children.reduce(
          (sum, child) => sum + (localBudgets[child] || 0),
          0
        );

        return (

          <div
            key={parent.name}
            className="bg-[#111827] border border-gray-800 rounded-xl p-6"
          >

            <div className="flex justify-between mb-4">

              <h2 className="text-lg text-gray-200">
                {parent.name}
              </h2>

              <span className="text-white text-lg">
                ${parentBudget.toFixed(2)}
              </span>

            </div>

            <div className="space-y-2">

              {parent.children.map((child) => {

                const value = localBudgets[child] || "";

                return (

                  <div
                    key={child}
                    className="flex items-center text-sm"
                  >

                    <span className="text-gray-400 w-48">
                      {child}
                    </span>

                    <div className="flex-1 border-b border-dotted border-gray-700 mx-3"></div>

                    <input
                      type="number"
                      value={value}
                      onChange={(e) =>
                        updateBudget(child, e.target.value)
                      }
                      className="bg-gray-900 border border-gray-700 rounded px-2 py-1 w-24 text-right"
                    />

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
