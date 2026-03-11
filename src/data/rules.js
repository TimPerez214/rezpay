export const rules = [

  {
    priority: 1,

    conditions: [
      {
        field: "descriptionNormalized",
        operator: "contains",
        value: "starbucks"
      }
    ],

    parentCategory: "Living Expenses",
    category: "Food (Out to Eat)"
  },

  {
    priority: 1,

    conditions: [
      {
        field: "descriptionNormalized",
        operator: "contains",
        value: "mcdonald"
      }
    ],

    parentCategory: "Living Expenses",
    category: "Food (Out to Eat)"
  },

  {
    priority: 1,

    conditions: [
      {
        field: "descriptionNormalized",
        operator: "contains",
        value: "mortgage"
      }
    ],

    parentCategory: "Home / Utilities",
    category: "Mortgage"
  },

  {
    priority: 2,

    conditions: [
      {
        field: "descriptionNormalized",
        operator: "contains",
        value: "costco"
      }
    ],

    parentCategory: "Food",
    category: "Groceries"
  }

];