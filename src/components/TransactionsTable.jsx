export default function TransactionsTable({
  transactions,
  onSelectTransaction,
  onCategorize,
  onSplit
}) {

  if (!transactions || transactions.length === 0) {

    return (
      <div className="bg-[#111827] border border-gray-800 rounded-xl p-6">
        <div className="text-gray-400 text-sm">
          No transactions available
        </div>
      </div>
    );

  }

  return (

    <div className="bg-[#111827] border border-gray-800 rounded-xl p-6">

      <h2 className="text-lg font-semibold text-white mb-6">
        Transactions
      </h2>

      <table className="w-full text-sm">

        <thead>

          <tr className="text-gray-400 border-b border-gray-800">

            <th>Date</th>
            <th>Description</th>
            <th>Category</th>
            <th className="text-right">Amount</th>
            <th className="text-right">Actions</th>

          </tr>

        </thead>

        <tbody>

          {transactions.map((t, index) => {

            const key =
              t.transaction_id ||
              `${t.date}-${t.description}-${index}`;

            return (

              <tr
                key={key}
                className="border-b border-gray-800"
              >

                <td>{t.date}</td>

                <td>{t.description}</td>

                <td>
                  {t.parentCategory || "-"} / {t.category || "-"}
                </td>

                <td className="text-right">
                  ${Math.abs(t.amount).toFixed(2)}
                </td>

                <td className="text-right space-x-3">

                  <button
                    onClick={() => onSelectTransaction?.(t)}
                    className="text-blue-400 text-xs"
                  >
                    Rule
                  </button>

                  <button
                    onClick={() => onCategorize?.(t)}
                    className="text-green-400 text-xs"
                  >
                    Categorize
                  </button>

                  <button
                    onClick={() => onSplit?.(t)}
                    className="text-yellow-400 text-xs"
                  >
                    Split
                  </button>

                </td>

              </tr>

            );

          })}

        </tbody>

      </table>

    </div>

  );

}
