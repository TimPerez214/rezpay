import { useState } from "react";
import { categories } from "../data/categories";

export default function CategorizeTransaction({
  transaction,
  onSave,
  onCancel
}) {

  const [parentCategory, setParentCategory] = useState(
    transaction.parentCategory && transaction.parentCategory !== "Uncategorized"
      ? transaction.parentCategory
      : ""
  );
  const [category, setCategory] = useState(
    transaction.category && transaction.category !== "Uncategorized"
      ? transaction.category
      : ""
  );

  const parent = categories.find(
    (item) => item.name === parentCategory
  );

  const merchant =
    transaction.name ||
    transaction.description ||
    transaction.merchant_name ||
    "Unknown";

  function handleSave() {

    if (!parentCategory || !category) return;

    onSave(transaction, parentCategory, category);

  }

  return (

    <div className="bg-[#111827] border border-gray-800 rounded-xl p-6 mb-6">

      <h2 className="text-lg text-white mb-4">
        Categorize Transaction
      </h2>

      <div className="text-gray-300 mb-4">
        {merchant} - ${Math.abs(transaction.amount).toFixed(2)}
      </div>

      <div className="grid md:grid-cols-2 gap-4">

        <select
          value={parentCategory}
          onChange={(e) => {
            setParentCategory(e.target.value);
            setCategory("");
          }}
          className="bg-gray-900 border border-gray-700 rounded px-3 py-2"
        >

          <option value="">Parent</option>

          {categories.map((item) => (

            <option key={item.name} value={item.name}>
              {item.name}
            </option>

          ))}

        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-gray-900 border border-gray-700 rounded px-3 py-2"
        >

          <option value="">Category</option>

          {parent?.children.map((child) => (

            <option key={child} value={child}>
              {child}
            </option>

          ))}

        </select>

      </div>

      <div className="mt-6 flex gap-3">

        <button
          disabled={!parentCategory || !category}
          onClick={handleSave}
          className={`px-4 py-2 rounded ${
            parentCategory && category
              ? "bg-green-600 hover:bg-green-500"
              : "bg-gray-700 text-gray-500 cursor-not-allowed"
          }`}
        >
          Save Category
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
