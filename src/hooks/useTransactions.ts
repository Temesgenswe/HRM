import { useQuery } from "@tanstack/react-query";
import { getTransactions } from "../api/transactions";
import type { ITransactionFilters } from "../Interfaces/ITransactions";

export const useTransactions = (
  offset: number,
  limit: number,
  search: string,
  filters: ITransactionFilters,
  bankId?: string,
  excludeBankIds?: string[]
) => {
  return useQuery({
    queryKey: [
      "transactions",
      offset,
      limit,
      search,
      filters,
      bankId,
      excludeBankIds,
    ],
    queryFn: () =>
      getTransactions(offset, limit, search, filters, bankId, excludeBankIds),
  });
};
