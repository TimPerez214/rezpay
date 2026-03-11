export function calculateCategoryTotals(transactions) {

  const totals = {};

  transactions.forEach(tx => {

    if (tx.amount < 0) {

      const category = tx.parentCategory;

      if (!totals[category]) {
        totals[category] = 0;
      }

      totals[category] += Math.abs(tx.amount);

    }

  });

  return totals;

}