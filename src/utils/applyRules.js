export function applyRules(transactions, rules) {

  return transactions.map((tx) => {

    const normalizedTransaction = normalizeTransaction(tx);

    const matchingRule = findMatchingRule(normalizedTransaction, rules);

    if (matchingRule) {

      return {
        ...tx,
        ...normalizedTransaction,
        parentCategory: matchingRule.parentCategory,
        category: matchingRule.category
      };

    }

    return {
      ...tx,
      ...normalizedTransaction,
      parentCategory: tx.parentCategory || "Uncategorized",
      category: tx.category || "Uncategorized"
    };

  });

}

/*
-----------------------------
Normalize Transaction Format
-----------------------------
*/

function normalizeTransaction(tx) {

  const description =
    tx.merchant_name ||
    tx.name ||
    tx.description ||
    "";

  return {

    id: tx.id || tx.transaction_id,
    transaction_id: tx.transaction_id,
    pending_transaction_id: tx.pending_transaction_id,

    date: tx.date,

    description: description,

    descriptionNormalized: description.toLowerCase(),

    amount: tx.amount

  };

}

/*
-----------------------------
Find Matching Rule
-----------------------------
*/

function findMatchingRule(transaction, rules) {

  const sortedRules = [...rules].sort(
    (a, b) => (a.priority || 999) - (b.priority || 999)
  );

  return sortedRules.find(rule =>
    ruleMatches(transaction, rule)
  );

}

/*
-----------------------------
Evaluate Rule Conditions
-----------------------------
*/

function ruleMatches(transaction, rule) {

  if (!rule.conditions || rule.conditions.length === 0)
    return false;

  return rule.conditions.every(condition =>
    evaluateCondition(transaction, condition)
  );

}

/*
-----------------------------
Condition Evaluation
-----------------------------
*/

function evaluateCondition(transaction, condition) {

  const fieldValue = transaction[condition.field];

  switch (condition.operator) {

    case "contains":
      return fieldValue
        ?.toLowerCase()
        .includes(condition.value.toLowerCase());

    case "starts_with":
      return fieldValue
        ?.toLowerCase()
        .startsWith(condition.value.toLowerCase());

    case "equals":
      return fieldValue === condition.value;

    case "greater_than":
      return Number(fieldValue) > Number(condition.value);

    case "less_than":
      return Number(fieldValue) < Number(condition.value);

    case "regex":
      return new RegExp(condition.value).test(fieldValue);

    default:
      return false;

  }

}
