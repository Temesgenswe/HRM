/* eslint-disable */
import moment from "moment";
import { getCapitalizedWord } from "./getCapitalizedWord";

export function convertBranchToCSV(data: any[]) {
  if (!data || !data.length) return "";

  // Columns to exclude
  const excludeColumns = ["created_at", "updated_at", "updated_by"];

  // Mapping of column names to user-friendly headers
  const headerMapping: { [key: string]: string } = {
    id: "ID",
    name: "Branch Name",
    address: "Address",
    phone: "Phone Number ",
    email: "Email",
  };

  // Get headers from first object and filter out excluded columns
  const headers = Object.keys(data[0]).filter(
    (header) => !excludeColumns.includes(header)
  );

  // Create CSV header row with user-friendly names
  const headerRow = headers
    .map((header) => headerMapping[header] || header)
    .join(",");

  // Create CSV data rows
  const rows = data.map((obj) =>
    headers
      .map((header) => {
        const value = obj[header];

        if (!value) {
          return "";
        }
        if (
          header.includes("date") ||
          header.includes("expire_of_insurance") ||
          (header.includes("period_of_insurance") && value)
        ) {
          return moment(value).format("YYYY-MM-DD");
        }

        if (header.includes("status")) {
          return getCapitalizedWord(value);
        }
        // Handle special characters and commas
        const stringValue = String(value).replace(/"/g, '""');
        return `"${stringValue}"`;
      })
      .join(",")
  );

  // Combine header and rows
  return `${headerRow}\n${rows.join("\n")}`;
}
