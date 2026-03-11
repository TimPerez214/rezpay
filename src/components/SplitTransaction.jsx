import { useState } from "react";
import { categories } from "../data/categories";

export default function SplitTransaction({ transaction, onSave, onCancel }) {

  const amount = Math.abs(transaction.amount);

  const [splits, setSplits] = useState([
    {
      parentCategory: categories[0].name,
      category: categories[0].children[0],
      amount: amount
    }
  ]);

  function updateSplit(index, field, value) {

    setSplits((prev) => {

      return prev.map((split, splitIndex) => {

        if (splitIndex !== index) return split;

        if (field === "parentCategory") {

          const parent = categories.find(
            (category) => category.name === value
          );

          return {
            ...split,
            parentCategory: value,
            category: parent?.children[0] || ""
          };

        }

        return {
          ...split,
          [field]: value
        };

      });

    });

  }

  function addSplit() {

    setSplits([
      ...splits,
      {
        parentCategory: categories[0].name,
        category: categories[0].children[0],
        amount: 0
      }
    ]);

  }

  function removeSplit(index) {

    if (splits.length === 1) return;

    const updated = splits.filter((_, i) => i !== index);

    setSplits(updated);

  }

  function total() {

    return splits.reduce(
      (sum, s) => sum + Math.abs(Number(s.amount || 0)),
      0
    );

  }

  function save() {

    const cleaned = splits.map((s) => ({
      parentCategory: s.parentCategory,
      category: s.category,
      amount: Math.abs(Number(s.amount))
    }));

    onSave(transaction, cleaned);

  }

  const valid = total() === amount;

  return (

    <div className="bg-[#111827] border border-gray-800 rounded-xl p-6 mb-6">

      <h2 className="text-lg text-white mb-4">
        Split Transaction
      </h2>

      <div className="space-y-3">

        {splits.map((split, index) => {

          const parent = categories.find(
            (c) => c.name === split.parentCategory
          );

          return (

            <div
              key={index}
              className="grid grid-cols-3 gap-4 items-center"
            >

              <select
                value={split.parentCategory}
                onChange={(e) =>
                  updateSplit(index, "parentCategory", e.target.value)
                }
                className="bg-gray-900 border border-gray-700 rounded px-3 py-2"
              >
                {categories.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>

              <select
                value={split.category}
                onChange={(e) =>
                  updateSplit(index, "category", e.target.value)
                }
                className="bg-gray-900 border border-gray-700 rounded px-3 py-2"
              >
                {parent.children.map((child) => (
                  <option key={child} value={child}>
                    {child}
                  </option>
                ))}
              </select>

              <input
                type="number"
                value={split.amount}
                onChange={(e) =>
                  updateSplit(index, "amount", e.target.value)
                }
                className="bg-gray-900 border border-gray-700 rounded px-3 py-2 text-right"
              />

              {splits.length > 1 && (

                <button
                  onClick={() => removeSplit(index)}
                  className="text-red-400 text-sm"
                >
                  Remove
                </button>

              )}

            </div>

          );

        })}

      </div>

      <div className="mt-4 text-sm text-gray-400">

        Total Split: ${total().toFixed(2)}

        {!valid && (

          <span className="ml-4 text-yellow-400">
            Must equal ${amount.toFixed(2)}
          </span>

        )}

      </div>

      <div className="mt-6 flex gap-3">

        <button
          onClick={addSplit}
          className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded"
        >
          Add Split
        </button>

        <button
          disabled={!valid}
          onClick={save}
          className={`px-4 py-2 rounded ${
            valid
              ? "bg-green-600 hover:bg-green-500"
              : "bg-gray-700 text-gray-500 cursor-not-allowed"
          }`}
        >
          Save Split
        </button>

        <button
          onClick={onCancel}
          className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded"
        >
          Cancel
        </button>

      </div>

    </div>

  );

}
