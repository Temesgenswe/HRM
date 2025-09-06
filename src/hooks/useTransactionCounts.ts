import { useQuery } from "@tanstack/react-query";
import { getTransactions } from "../api/transactions";

export const useTransactionCounts = () => {
  const OTHER_BANK_ID = import.meta.env.VITE_API_BOA_CODE;
  // Fetch all transactions count
  const allTransactions = useQuery({
    queryKey: ["transaction-counts", "all"],
    queryFn: () =>
      getTransactions(1, 10, "", {
        status: ["SUCCESS", "PENDING", "FAILED", "UNDER_REVIEW", "REJECTED"],
        payment_method: "",
        sender: "",
        receiver: "",
        start_date: "",
        end_date: "",
      }),
    select: (data) => data?.data?.total_count || 0,
  });

  // Fetch successful transactions count
  const successfulTransactions = useQuery({
    queryKey: ["transaction-counts", "successful"],
    queryFn: () =>
      getTransactions(1, 1, "", {
        status: ["SUCCESS"],
        payment_method: "",
        sender: "",
        receiver: "",
        start_date: "",
        end_date: "",
      }),
    select: (data) => data?.data?.total_count || 0,
  });

  // Fetch pending transactions count
  const pendingTransactions = useQuery({
    queryKey: ["transaction-counts", "pending"],
    queryFn: () =>
      getTransactions(1, 1, "", {
        status: ["PENDING"],
        payment_method: "",
        sender: "",
        receiver: "",
        start_date: "",
        end_date: "",
      }),
    select: (data) => data?.data?.total_count || 0,
  });

  // Fetch rejected transactions count
  const rejectedTransactions = useQuery({
    queryKey: ["transaction-counts", "rejected"],
    queryFn: () =>
      getTransactions(1, 1, "", {
        status: ["REJECTED"],
        payment_method: "",
        sender: "",
        receiver: "",
        start_date: "",
        end_date: "",
      }),
    select: (data) => data?.data?.total_count || 0,
  });

  // Fetch decision manager transactions count
  const decisionManagerTransactions = useQuery({
    queryKey: ["transaction-counts", "decision-manager"],
    queryFn: () =>
      getTransactions(1, 1, "", {
        status: ["UNDER_REVIEW"],
        payment_method: "",
        sender: "",
        receiver: "",
        start_date: "",
        end_date: "",
      }),
    select: (data) => data?.data?.total_count || 0,
  });

  // Fetch TO BOA transactions count
  const toBOATransactions = useQuery({
    queryKey: ["transaction-counts", "to-boa"],
    queryFn: () =>
      getTransactions(
        1,
        10,
        "",
        {
          status: [],
          payment_method: "",
          sender: "",
          receiver: "",
          start_date: "",
          end_date: "",
        },
        OTHER_BANK_ID
      ),
    select: (data) => data?.data?.total_count || 0,
  });

  // Fetch TO OTHER BANK transactions count
  const toOtherBankTransactions = useQuery({
    queryKey: ["transaction-counts", "to-other-bank"],
    queryFn: () =>
      getTransactions(
        1,
        1,
        "",
        {
          status: [],
          payment_method: "",
          sender: "",
          receiver: "",
          start_date: "",
          end_date: "",
        },
        undefined,
        [OTHER_BANK_ID]
      ),
    select: (data) => data?.data?.total_count || 0,
  });

  return {
    allTransactions: allTransactions.data || 0,
    successfulTransactions: successfulTransactions.data || 0,
    pendingTransactions: pendingTransactions.data || 0,
    rejectedTransactions: rejectedTransactions.data || 0,
    decisionManagerTransactions: decisionManagerTransactions.data || 0,
    toBOATransactions: toBOATransactions.data || 0,
    toOtherBankTransactions: toOtherBankTransactions.data || 0,
    isLoading:
      allTransactions.isLoading ||
      successfulTransactions.isLoading ||
      pendingTransactions.isLoading ||
      rejectedTransactions.isLoading ||
      decisionManagerTransactions.isLoading ||
      toBOATransactions.isLoading ||
      toOtherBankTransactions.isLoading,
  };
};
