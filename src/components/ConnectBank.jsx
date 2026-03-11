import { useEffect, useState } from "react";
import { usePlaidLink } from "react-plaid-link";
import { apiUrl } from "../utils/apiBaseUrl";

export default function ConnectBank({ onLoadTransactions }) {

  const [linkToken, setLinkToken] = useState(null);
  const [isImporting, setIsImporting] = useState(false);

  // Get link token from backend
  useEffect(() => {

    async function fetchLinkToken() {

      try {

        const response = await fetch(
          apiUrl("/api/create-link-token"),
          { method: "POST" }
        );

        const data = await response.json();

        setLinkToken(data.link_token);

      } catch (error) {
        console.error("Error fetching link token", error);
      }

    }

    fetchLinkToken();

  }, []);

  const { open, ready } = usePlaidLink({

    token: linkToken,

    onSuccess: async (public_token) => {

      try {

        setIsImporting(true);

        const exchangeResponse = await fetch(
          apiUrl("/api/exchange-public-token"),
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              public_token
            })
          }
        );

        if (!exchangeResponse.ok) {
          throw new Error("Token exchange failed");
        }

        const transactionsResponse = await fetch(
          apiUrl("/api/transactions")
        );

        if (!transactionsResponse.ok) {
          throw new Error("Transaction import failed");
        }

        const transactions = await transactionsResponse.json();

        onLoadTransactions?.(transactions);

        alert("Bank connected and transactions imported successfully");

      } catch (error) {

        console.error("Error importing transactions", error);
        alert("Bank connected, but transactions could not be imported.");

      } finally {

        setIsImporting(false);

      }

    }

  });

  return (

    <button
      onClick={() => open()}
      disabled={!ready || isImporting}
      className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded text-white"
    >

      {isImporting ? "Importing..." : "Connect Bank"}

    </button>

  );

}
