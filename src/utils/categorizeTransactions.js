import { categorizationRules } from "../data/categorizationRules";

export function categorizeTransactions(transactions) {

  return transactions.map(tx => {

    const description = tx.description.toLowerCase();

    const rule = categorizationRules.find(rule =>
      description.includes(rule.match)
    );

    if (rule) {

      return {
        ...tx,
        parentCategory: rule.parent,
        category: rule.category
      };

    }

    return {
      ...tx,
      parentCategory: "Uncategorized",
      category: "Uncategorized"
    };

  });

}