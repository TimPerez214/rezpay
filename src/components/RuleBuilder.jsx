import { useState } from "react";
import { categories } from "../data/categories";
import { extractMerchant } from "../utils/extractMerchant";

export default function RuleBuilder({
  transaction,
  onSaveRule,
  onCancel
}) {

  const suggestedMerchant =
    extractMerchant(transaction.description);

  const [ruleValue, setRuleValue] =
    useState(suggestedMerchant);

  const [parentCategory, setParentCategory] =
    useState(categories[0].name);

  const [category, setCategory] =
    useState(categories[0].children[0]);

  function handleParentChange(parent) {

    const selectedParent = categories.find(
      (c) => c.name === parent
    );

    setParentCategory(parent);
    setCategory(selectedParent.children[0]);

  }

  function saveRule() {

    const newRule = {

      priority: 1,

      conditions: [
        {
          field: "descriptionNormalized",
          operator: "contains",
          value: ruleValue.toLowerCase()
        }
      ],

      parentCategory,
      category

    };

    onSaveRule(newRule);

  }

  return (

    <div className="bg-[#111827] border border-gray-800 rounded-xl p-6 mb-8">

      <h2 className="text-lg font-semibold text-white mb-6">
        Categorize Transaction
      </h2>

      <div className="text-sm text-gray-400 mb-6">
        {transaction.description}
      </div>

      <div className="space-y-4">

        {/* Rule keyword */}

        <div>

          <label className="text-sm text-gray-400">
            Rule Keyword
          </label>

          <input
            value={ruleValue}
            onChange={(e) =>
              setRuleValue(e.target.value)
            }
            className="mt-1 w-full bg-gray-900 border border-gray-700 rounded px-3 py-2"
          />

        </div>

        {/* Parent Category */}

        <div>

          <label className="text-sm text-gray-400">
            Parent Category
          </label>

          <select
            value={parentCategory}
            onChange={(e) =>
              handleParentChange(e.target.value)
            }
            className="mt-1 w-full bg-gray-900 border border-gray-700 rounded px-3 py-2"
          >

            {categories.map((c) => (

              <option key={c.name} value={c.name}>
                {c.name}
              </option>

            ))}

          </select>

        </div>

        {/* Sub Category */}

        <div>

          <label className="text-sm text-gray-400">
            Sub Category
          </label>

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            className="mt-1 w-full bg-gray-900 border border-gray-700 rounded px-3 py-2"
          >

            {categories
              .find((c) => c.name === parentCategory)
              .children.map((child) => (

                <option key={child} value={child}>
                  {child}
                </option>

              ))}

          </select>

        </div>

      </div>

      <div className="flex gap-3 mt-6">

        <button
          onClick={saveRule}
          className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded"
        >
          Save Rule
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