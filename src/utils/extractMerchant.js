export function extractMerchant(description) {

  if (!description) return "";

  const normalized = description
    .toLowerCase()
    .replace(/[0-9]/g, "")
    .replace(/[^a-z\s]/g, "")
    .trim();

  const words = normalized.split(" ");

  const ignoreWords = [
    "inc",
    "llc",
    "store",
    "online",
    "payment",
    "purchase"
  ];

  const merchant = words
    .filter(w => !ignoreWords.includes(w))
    .slice(0, 2)
    .join(" ");

  return merchant;

}