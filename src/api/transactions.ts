import HTTP from "./config";
import { API } from "../constants/api";
import type { ITransactionFilters } from "../Interfaces/ITransactions";

export const getTransactions = (
  offset: number,
  limit: number,
  search: string,
  filters: ITransactionFilters,
  bankId?: string,
  excludeBankIds?: string[]
) => {
  const params = new URLSearchParams();
  params.append("offset", offset.toString());
  params.append("limit", limit.toString());
  if (search) params.append("search", search);
  if (filters.start_date) params.append("from_date", filters.start_date);
  if (filters.end_date) params.append("to_date", filters.end_date);
  if (filters.status?.length > 0) {
    filters.status.forEach((status) => {
      params.append("txn_status", status);
    });
  }
  if (filters.payment_method)
    params.append("payment_method", filters.payment_method);
  if (filters.sender) params.append("sender", filters.sender);
  if (filters.receiver) params.append("receiver", filters.receiver);

  // Add new parameters
  if (bankId) params.append("bank_id", bankId);
  if (excludeBankIds && excludeBankIds.length > 0) {
    excludeBankIds.forEach((id) => {
      params.append("exclude_bank_id", id);
    });
  }

  return HTTP.get(`${API.TRANSACTIONS}?${params.toString()}`, {
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then((response) => {
      console.log("transactions response", response);
      return response;
    })
    .catch((error) => {
      console.log("error response -------++---", error);

      // Let the config.ts interceptor handle all errors
      throw error;
    });
};
