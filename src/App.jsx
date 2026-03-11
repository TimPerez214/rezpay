import { useState } from "react";
import Sidebar from "./components/Sidebar";
import CategorySummary from "./components/CategorySummary";
import TransactionsTable from "./components/TransactionsTable";
import TransactionReviewQueue from "./components/TransactionReviewQueue";
import SplitTransaction from "./components/SplitTransaction";
import CategorizeTransaction from "./components/CategorizeTransaction";
import BudgetManager from "./components/BudgetManager";
import ConnectBank from "./components/ConnectBank";
import { applyRules } from "./utils/applyRules";
import mockTransactions from "./data/mockTransactions";

export default function App() {

  const [transactions, setTransactions] = useState(mockTransactions);
  const [rules, setRules] = useState([]);
  const [budgets, setBudgets] = useState({});
  const [splitTransaction, setSplitTransaction] = useState(null);
  const [categorizeSelection, setCategorizeSelection] = useState(null);
  const [activeView, setActiveView] = useState("dashboard");

  const categorizedTransactions = applyRules(transactions, rules);

  function loadTransactions(plaidTransactions) {

    setTransactions(plaidTransactions);

  }

  function categorizeTransaction(transaction, parentCategory, category) {

    setTransactions((prev) => {

      return prev.map((t) => {

        if (isSameTransaction(t, transaction)) {

          return {
            ...t,
            parentCategory,
            category
          };

        }

        return t;

      });

    });

    setCategorizeSelection(null);

  }

  function saveSplits(transaction, splits) {

    setTransactions((prev) => {

      return prev.map((t) => {

        if (t.transaction_id === transaction.transaction_id) {

          return {
            ...t,
            splits
          };

        }

        return t;

      });

    });

    setSplitTransaction(null);

  }

  function updateBudgets(newBudgets) {

    setBudgets(newBudgets);

  }

  return (

    <div className="flex min-h-screen bg-[#0B1220] text-gray-200">

      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
      />

      <div className="flex-1 p-10">

        {activeView === "dashboard" && (

          <>
            <ConnectBank onLoadTransactions={loadTransactions} />

            <CategorySummary
              transactions={categorizedTransactions}
              budgets={budgets}
            />

            <TransactionReviewQueue
              transactions={categorizedTransactions}
              onCategorize={categorizeTransaction}
            />

            {splitTransaction && (

              <SplitTransaction
                transaction={splitTransaction}
                onSave={saveSplits}
                onCancel={() => setSplitTransaction(null)}
              />

            )}

            {categorizeSelection && (

              <CategorizeTransaction
                transaction={categorizeSelection}
                onSave={categorizeTransaction}
                onCancel={() => setCategorizeSelection(null)}
              />

            )}

            <TransactionsTable
              transactions={categorizedTransactions}
              onCategorize={setCategorizeSelection}
              onSplit={setSplitTransaction}
            />
          </>

        )}

        {activeView === "budgets" && (

          <BudgetManager
            budgets={budgets}
            onSaveBudgets={updateBudgets}
          />

        )}

      </div>

    </div>

  );

}

function isSameTransaction(left, right) {

  if (
    left.transaction_id &&
    right.transaction_id &&
    left.transaction_id === right.transaction_id
  ) {
    return true;
  }

  if (
    left.pending_transaction_id &&
    right.pending_transaction_id &&
    left.pending_transaction_id === right.pending_transaction_id
  ) {
    return true;
  }

  return (
    left.date === right.date &&
    left.amount === right.amount &&
    (left.name || left.description) ===
      (right.name || right.description)
  );

}
