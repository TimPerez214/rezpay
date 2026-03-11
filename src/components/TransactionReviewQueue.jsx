import { useState } from "react";
import { categories } from "../data/categories";

export default function TransactionReviewQueue({
  transactions,
  onCategorize
}) {

  const reviewTransactions = transactions.filter(
    (t) =>
      !(t.splits && t.splits.length > 0) &&
      (!t.parentCategory || t.parentCategory === "Uncategorized" ||
        !t.category || t.category === "Uncategorized")
  );

  if (reviewTransactions.length === 0) return null;

  return (

    <div className="bg-[#111827] border border-gray-800 rounded-xl p-6 mb-6">

      <h2 className="text-lg text-white mb-4">
        Transaction Review Queue
      </h2>

      <div className="space-y-4">

        {reviewTransactions.map((t, index) => (

          <TransactionRow
            key={getTransactionKey(t, index)}
            transaction={t}
            onCategorize={onCategorize}
          />

        ))}

      </div>

    </div>

  );

}

function getTransactionKey(transaction, index) {

  return (
    transaction.transaction_id ||
    transaction.pending_transaction_id ||
    `${transaction.name || transaction.description || "transaction"}-${transaction.date || "no-date"}-${index}`
  );

}

function TransactionRow({ transaction, onCategorize }) {

  const [parent, setParent] = useState("");
  const [category, setCategory] = useState("");

  const merchant =
    transaction.name ||
    transaction.description ||
    transaction.merchant_name ||
    "Unknown";

  const amount = Math.abs(transaction.amount).toFixed(2);

  const parentObj = categories.find(
    (c) => c.name === parent
  );

  function handleCategorize() {

    if (!parent || !category) return;

    onCategorize(transaction, parent, category);

  }

  return (

    <div className="flex items-center justify-between">

      <div className="text-gray-300">

        {`${merchant} - $${amount}`}

      </div>

      <div className="flex gap-2">

        <select
          value={parent}
          onChange={(e) => {
            setParent(e.target.value);
            setCategory("");
          }}
          className="bg-gray-900 border border-gray-700 rounded px-2 py-1"
        >

          <option value="">Parent</option>

          {categories.map((c) => (

            <option key={c.name} value={c.name}>
              {c.name}
            </option>

          ))}

        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-gray-900 border border-gray-700 rounded px-2 py-1"
        >

          <option value="">Category</option>

          {parentObj?.children.map((child) => (

            <option key={child} value={child}>
              {child}
            </option>

          ))}

        </select>

        <button
          onClick={handleCategorize}
          className="bg-blue-600 hover:bg-blue-500 px-3 py-1 rounded"
        >
          Categorize
        </button>

      </div>

    </div>

  );

}
