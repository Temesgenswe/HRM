/* eslint-disable */
import moment from "moment";
import { getCapitalizedWord } from "./getCapitalizedWord";

export function convertUserToCSV(data: any[]) {
  if (!data || !data.length) return "";

  // Columns to exclude
  const excludeColumns = [
    "created_at",
    "updated_at",
    "updated_by",
    "created_by",
    "branch",
  ];

  // Mapping of column names to user-friendly headers
  const headerMapping: { [key: string]: string } = {
    id: "ID",
    first_name: "First Name",
    middle_name: "Middle Name",
    last_name: "Last Name",
    username: "Email",
    phone: "Phone",
    role: "Role",
    "branch.name": "Branch Name",
  };

  // Get headers from first object and filter out excluded columns
  const headers = Object.keys(data[0]).filter(
    (header) => !excludeColumns.includes(header)
  );

  // Add branch name to headers if it exists
  if (data[0].branch && data[0].branch.name) {
    headers.push("branch.name");
  }

  // Create CSV header row with user-friendly names
  const headerRow = headers
    .map((header) => headerMapping[header] || header)
    .join(",");

  // Create CSV data rows
  const rows = data.map((obj) =>
    headers
      .map((header) => {
        let value = header === "branch.name" ? obj.branch?.name : obj[header];

        if (header === "branch.name") {
          value = obj.branch ? obj.branch.name : "";
        }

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
