
import type { ITransaction } from "../Interfaces/ITransactions";

// Generic CSV export function
export const exportToCSV = (data: any[], filename: string = "export.csv") => {
  if (!data || data.length === 0) {
    console.warn("No data to export");
    return;
  }

  // Get headers from the first data object
  const headers = Object.keys(data[0]);

  // Convert data to CSV rows
  const csvRows = data.map((record) => headers.map((header) => record[header]));

  // Combine headers and rows
  const csvContent = [headers, ...csvRows]
    .map((row) =>
      row
        .map((field) => {
          // Handle different field types
          if (field === null || field === undefined) return "";
          if (typeof field === "object") return JSON.stringify(field);
          return `"${field}"`;
        })
        .join(",")
    )
    .join("\n");

  // Create and download the CSV file
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

// Transaction CSV export function
export const exportTransactionsToCSV = (
  transactions: ITransaction[],
  filename: string = "transactions.csv"
) => {
  if (!transactions || transactions.length === 0) {
    console.warn("No transaction data to export");
    return;
  }

  // Define CSV headers for transactions
  const headers = [
    "Reference Number",
    "Sender",
    "Receiver",
    "Kacha Reference",
    "Amount (FCY)",
    "Amount (ETB)",
    "Exchange Rate",
    "Payment Method",
    "Transaction Date",
    "Status",
  ];

  // Convert transaction data to CSV rows
  const csvRows = transactions.map((transaction) => [
    transaction.reference_number || "",
    transaction.sender || "",
    transaction.receiver || "",
    transaction.kacha_reference || "",
    transaction.amount_with_currency || "",
    transaction.amount_in_etb || "",
    transaction.exchange_rate || "",
    transaction.payment_method || "",
    transaction.transaction_date
      ? new Date(transaction.transaction_date).toLocaleDateString()
      : "",
    transaction.transaction_status || "",
  ]);

  // Combine headers and rows
  const csvContent = [headers, ...csvRows]
    .map((row) => row.map((field) => `"${field}"`).join(","))
    .join("\n");

  // Create and download the CSV file
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

