import { useState, useEffect } from "react";
import { apiUrl } from "../utils/apiBaseUrl";

export default function RuleManager() {

  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadRules();
  }, []);

  async function loadRules() {

    try {

      const response = await fetch(
        apiUrl("/api/rules")
      );

      if (!response.ok) {
        throw new Error("Failed to load rules");
      }

      const data = await response.json();

      setRules(data);
      setLoading(false);

    } catch (err) {

      console.error(err);
      setError(err.message);
      setLoading(false);

    }

  }

  async function deleteRule(id) {

    try {

      await fetch(
        apiUrl(`/api/rules/${id}`),
        { method: "DELETE" }
      );

      loadRules();

    } catch (err) {

      console.error("Delete failed", err);

    }

  }

  if (loading) {
    return (
      <div className="bg-[#111827] border border-gray-800 rounded-xl p-6">
        <div className="text-gray-400">Loading rules...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-[#111827] border border-gray-800 rounded-xl p-6">
        <div className="text-red-400">
          Error loading rules: {error}
        </div>
      </div>
    );
  }

  if (rules.length === 0) {
    return (
      <div className="bg-[#111827] border border-gray-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">
          Rule Manager
        </h2>

        <div className="text-gray-400 text-sm">
          No rules created yet.
        </div>

        <div className="text-gray-500 text-xs mt-2">
          Rules will appear here after you create them from a transaction.
        </div>

      </div>
    );
  }

  return (

    <div className="bg-[#111827] border border-gray-800 rounded-xl p-6">

      <h2 className="text-lg font-semibold text-white mb-6">
        Rule Manager
      </h2>

      <div className="space-y-3">

        {rules.map((rule) => {

          const condition = rule.conditions?.[0];

          return (

            <div
              key={rule.id}
              className="flex justify-between items-center border-b border-gray-800 pb-2"
            >

              <div className="text-sm text-gray-300">

                <div>

                  {condition?.field} {condition?.operator} "
                  {condition?.value}"

                </div>

                <div className="text-xs text-gray-500">

                  → {rule.parentCategory} / {rule.category}

                </div>

              </div>

              <button
                onClick={() => deleteRule(rule.id)}
                className="text-red-400 hover:text-red-300 text-sm"
              >
                Delete
              </button>

            </div>

          );

        })}

      </div>

    </div>

  );

}
