export interface IFilter {
  requestStatus: string;
  requestDate: string;
  loanStatus: string;
  insuranceExpiry: string;
  branch: string;
  request_date_after: string;
  request_date_before: string;
  insurance_expiray_date_before: string;
  insurance_expiray_date_after: string;
  insured_date_after: string;
  insured_date_before: string;
  amendmentStatus?: string;
}
