/* eslint-disable */
import moment from "moment";
import { getCapitalizedWord } from "./getCapitalizedWord";

export function convertToCSV(data: any[]) {
  if (!data || !data.length) return "";

  // Columns to exclude
  const excludeColumns = [
    "vehicle_ownership_document",
    "car_images_summary",
    "created_at",
    "updated_at",
    "updated_by",
    "branch",
  ];

  // Mapping of column names to user-friendly headers
  const headerMapping: { [key: string]: string } = {
    id: "ID",
    first_name: "First Name",
    middle_name: "Middle Name",
    last_name: "Last Name",
    plate_number: "Plate Number",
    chassis_number: "Chassis Number",
    vehicle: "Vehicle ID",
    vehicle_insurance_status: "Insurance Status",
    phone: "Phone",
    branch_name: "Branch",
    policy_number: "Policy Number",
    sum_insured: "Sum Insured",
    premium_amount: "Premium Amount",
    period_of_insurance: "Issued Date",
    expire_of_insurance: "Expiry Date",
    loan_status: "Loan Status",
    request_date: "Request Date",
    request_status: "Request Status",
    age: "Age",
    address: "Address",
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
