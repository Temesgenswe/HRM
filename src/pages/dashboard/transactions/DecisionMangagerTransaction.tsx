import { useState, useMemo } from "react";
import {
  Search,
  ChevronDown,
  Eye,
  X,
  XCircle,
  CircleCheck,
  Anchor,
} from "lucide-react";
import approveIcon from "../../../assets/images/svgs/remit/approve_icon.svg";
import rejectIcon from "../../../assets/images/svgs/remit/rejected_icon.svg";
import DateFilter from "../../../components/common/DateFilter";
import excelIcon from "../../../assets/images/svgs/remit/excel_icon.svg";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import HTTP from "../../../api/config";
// import { useToast } from "../../../hooks/use-toast";
import { toast } from "sonner";

import { useTransactions } from "../../../hooks/useTransactions";
import {
  type ITransactionFilters,
  type ITransaction,
} from "../../../Interfaces/ITransactions";
import { exportTransactionsToCSV } from "../../../utils/csvExport";

interface DecisionModalProps {
  isOpen: boolean;
  onClose: () => void;
  transaction: ITransaction | null;
  action: "approve" | "reject";
  onConfirm: (notes: string) => void;
  isLoading: boolean;
}

const DecisionModal = ({
  isOpen,
  onClose,
  transaction,
  action,
  onConfirm,
  isLoading,
}: DecisionModalProps) => {
  const [notes, setNotes] = useState("");

  if (!isOpen || !transaction) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(notes);
  };

  const isRejectAction = action === "reject";

  return (
    <div className="fixed inset-0 bg-black/40 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md mx-auto shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded flex items-center justify-center">
              <Anchor className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#F1AB15]">
                HRMS Project
              </h3>
              <p className="text-sm text-gray-600">Decision Manager</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Receipt-like Transaction Display */}
        <div className="p-4">
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-2 border-yellow-200 rounded-xl p-2 mb-4 relative overflow-hidden">
            {/* Receipt Pattern Background */}
            <div className="absolute inset-0 opacity-5">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage: `repeating-linear-gradient(
                  45deg,
                  transparent,
                  transparent 10px,
                  #000 10px,
                  #000 11px
                )`,
                }}
              ></div>
            </div>

            {/* Receipt Content */}
            <div className="relative z-10">
              {/* Receipt Header */}
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="text-xs text-gray-600">REFERENCE</div>
                  <div className="font-mono text-sm font-semibold">
                    {transaction.reference_number}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-600">DATE</div>
                  <div className="font-mono text-sm">
                    {new Date().toLocaleDateString()}
                  </div>
                </div>
              </div>

              {/* Amount Display */}
              <div className="text-center mb-2">
                <div className="text-3xl font-bold text-[#03522D] mb-2">
                  {transaction.amount_with_currency}
                </div>
                <div className="text-sm text-gray-600">Amount to Transfer</div>
              </div>

              {/* Transaction Details */}
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Sender:</span>
                  <span className="font-medium">{transaction.sender}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Receiver:</span>
                  <span className="font-medium">{transaction.receiver}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Exchange Rate:</span>
                  <span className="font-medium">
                    {transaction.exchange_rate}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ETB Amount:</span>
                  <span className="font-medium">
                    {transaction.amount_in_etb}
                  </span>
                </div>
              </div>

              {/* MICR Line */}
              <div className="mt-2 pt-3 border-t border-gray-300">
                <div className="text-xs font-mono text-gray-500 text-center">
                  ⑆{transaction.reference_number}⑆ {new Date().getFullYear()}{" "}
                  {transaction.kacha_reference}
                </div>
              </div>
            </div>
          </div>

          {/* Notes Section */}
          <form onSubmit={handleSubmit}>
            {isRejectAction && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Decision Notes <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#03522D] focus:border-transparent resize-none"
                  rows={3}
                  placeholder="Enter reason for rejection..."
                  required={isRejectAction}
                />
                {isRejectAction && notes.trim() === "" && (
                  <p className="text-xs text-red-500 mt-1">
                    Reason is required for rejection
                  </p>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 text-gray-600 border-2 border-gray-300 rounded-xl hover:bg-gray-50 font-medium transition-colors"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className={`flex-1 px-4 py-3 text-white rounded-xl font-medium transition-colors ${
                  action === "approve"
                    ? "bg-[#F1AB15] hover:bg-[#02401f] text-white"
                    : "bg-red-600 hover:bg-red-700"
                } disabled:opacity-50 disabled:cursor-not-allowed`}
                disabled={isLoading || (isRejectAction && !notes.trim())}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    {action === "approve" ? (
                      <>
                        <CircleCheck className="w-4 h-4" />
                        Approve
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        Reject
                      </>
                    )}
                  </div>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const DecisionMangagerTransaction = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTransaction, setSelectedTransaction] =
    useState<ITransaction | null>(null);
  const [modalAction, setModalAction] = useState<"approve" | "reject" | null>(
    null
  );

  const itemsPerPage = 10;
  const [filters, setFilters] = useState<ITransactionFilters>({
    status: ["UNDER_REVIEW"],
    payment_method: "",
    sender: "",
    receiver: "",
    start_date: "",
    end_date: "",
  });

  // Helper function to format date as YYYY-MM-DD
  const formatDateToYYYYMMDD = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const { data: allTransactions, isLoading } = useTransactions(
    currentPage,
    itemsPerPage,
    searchTerm,
    filters
  );

  const queryClient = useQueryClient();
  // const { toast } = useToast();

  // Approve transaction mutation
  const approveMutation = useMutation({
    mutationFn: async ({
      transactionId,
      notes,
    }: {
      transactionId: string;
      notes: string;
    }) => {
      const response = await HTTP.patch(`v1/transactions/approve`, {
        rejection_reason: notes,
        reference_number: transactionId,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      setModalAction(null);
      setSelectedTransaction(null);
      toast.success("Transaction approved successfully");
    },
    onError: (error: any) => {
      console.error("Error approving transaction:", error?.data?.message);
      toast.error(error?.data?.message || "Failed to approve transaction");
    },
  });

  // Reject transaction mutation
  const rejectMutation = useMutation({
    mutationFn: async ({
      transactionId,
      notes,
    }: {
      transactionId: string;
      notes: string;
    }) => {
      const response = await HTTP.patch(`v1/transactions/reject`, {
        rejection_reason: notes,
        reference_number: transactionId,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      setModalAction(null);
      setSelectedTransaction(null);
      toast.success("Transaction rejected successfully");
    },
    onError: (error: any) => {
      console.error("Error rejecting transaction:", error?.data?.message);
      toast.error(error?.data?.message || "Failed to reject transaction");
    },
  });

  // Filter transactions based on search term and date range
  const filteredTransactions = useMemo(() => {
    const filtered = allTransactions?.data?.data || [
      {
        reference_number: "1234567890",
        sender: "John Doe",
        receiver: "Jane Doe",
        kacha_reference: "1234567890",
        amount_with_currency: "1000",
        amount_in_etb: "1000",
        exchange_rate: "1",
        payment_method: "CASH",
        transaction_date: "2025-01-01",
        transaction_status: "UNDER_REVIEW",
        decision_manager: "John Doe",
        decision_date: "2025-01-01",
        decision_notes: "Decision notes",
      },
      {
        reference_number: "1234567890",
        sender: "John Doe",
        receiver: "Jane Doe",
        kacha_reference: "1234567890",
        amount_with_currency: "1000",
        amount_in_etb: "1000",
        exchange_rate: "1",
        payment_method: "CASH",
        transaction_date: "2025-01-01",
        transaction_status: "UNDER_REVIEW",
        decision_manager: "John Doe",
        decision_date: "2025-01-01",
        decision_notes: "Decision notes",
      },
      {
        reference_number: "1234567890",
        sender: "John Doe",
        receiver: "Jane Doe",
        kacha_reference: "1234567890",
        amount_with_currency: "1000",
        amount_in_etb: "1000",
        exchange_rate: "1",
        payment_method: "CASH",
        transaction_date: "2025-01-01",
        transaction_status: "UNDER_REVIEW",
        decision_manager: "John Doe",
        decision_date: "2025-01-01",
        decision_notes: "Decision notes",
      },
    ];
    return filtered;
  }, [
    allTransactions?.data?.data,
    searchTerm,
    filters.start_date,
    filters.end_date,
  ]);

  // Pagination
  const totalPages = Math.ceil(
    (allTransactions?.data?.total_count || 0) / itemsPerPage
  );
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  // Export functions
  const exportToCSV = () => {
    if (filteredTransactions.length === 0) {
      alert("No data to export");
      return;
    }

    const filename = `decision-manager-transactions-${
      new Date().toISOString().split("T")[0]
    }.csv`;
    exportTransactionsToCSV(filteredTransactions, filename);
  };

  const handleApprove = (transaction: ITransaction) => {
    setSelectedTransaction(transaction);
    setModalAction("approve");
  };

  const handleReject = (transaction: ITransaction) => {
    setSelectedTransaction(transaction);
    setModalAction("reject");
  };

  const handleConfirmDecision = (notes: string) => {
    if (!selectedTransaction) return;

    if (modalAction === "approve") {
      approveMutation.mutate({
        transactionId: String(
          selectedTransaction.id || selectedTransaction.reference_number
        ),
        notes,
      });
    } else if (modalAction === "reject") {
      rejectMutation.mutate({
        transactionId: String(
          selectedTransaction.id || selectedTransaction.reference_number
        ),
        notes,
      });
    }
  };

  // const getStatusBadgeClass = (status: string) => {
  //   switch (status) {
  //     case "UNDER_REVIEW":
  //       return "bg-yellow-100 text-yellow-800";
  //     case "PENDING_APPROVAL":
  //       return "bg-blue-100 text-blue-800";
  //     case "APPROVED":
  //       return "bg-green-100 text-green-800";
  //     case "REJECTED":
  //       return "bg-red-100 text-red-800";
  //     default:
  //       return "bg-gray-100 text-gray-800";
  //   }
  // };

  return (
    <div className="space-y-2">
      {/* Search and Export Section */}
      <div className="bg-white rounded-lg shadow-sm border border-[#E3E3E3] p-2 rounded-[16px]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h3 className="text-lg font-semibold text-[#03522D]">
            Decision Manager
          </h3>

          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <div className="relative">
              <DateFilter
                startDate={
                  filters.start_date ? new Date(filters.start_date) : null
                }
                endDate={filters.end_date ? new Date(filters.end_date) : null}
                onStartDateChange={(date: Date | null) => {
                  setFilters((prev) => ({
                    ...prev,
                    start_date: date ? formatDateToYYYYMMDD(date) : "",
                  }));
                }}
                onEndDateChange={(date: Date | null) => {
                  setFilters((prev) => ({
                    ...prev,
                    end_date: date ? formatDateToYYYYMMDD(date) : "",
                  }));
                }}
                className=""
              />
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search transactions by reference, sender, receiver, decision manager...."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-4 pr-4 py-2 h-[44px] border border-[#E3E3E3] rounded-[14px] w-full sm:w-80"
              />
            </div>

            {/* Export Buttons */}
            <div className="flex gap-2">
              <button
                onClick={exportToCSV}
                className="flex items-center gap-2 px-4 py-2 h-[44px] text-[#707070] border border-[#E3E3E3] rounded-[14px] transition-colors"
              >
                <img src={excelIcon} alt="excel" className="h-4 w-4" />
                Export Excel
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#03522D]"></div>
            <p className="mt-2 text-gray-600">Loading transactions...</p>
          </div>
        )}

        {/* Table */}
        {!isLoading && (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-[#FCFAF3]">
                <tr>
                  <th className="px-3 py-2 text-left text-xs font-medium tracking-wider">
                    Reference Number
                  </th>
                  <th className="px-3 py-2 text-left text-xs font-medium tracking-wider">
                    Sender
                  </th>
                  <th className="px-3 py-2 text-left text-xs font-medium tracking-wider">
                    Receiver
                  </th>
                  <th className="px-3 py-2 text-left text-xs font-medium tracking-wider">
                    Kacha Reference
                  </th>
                  <th className="px-3 py-2 text-left text-xs font-medium tracking-wider">
                    Amount (FCY)
                  </th>
                  <th className="px-3 py-2 text-left text-xs font-medium tracking-wider">
                    Amount (ETB)
                  </th>
                  <th className="px-3 py-2 text-left text-xs font-medium tracking-wider">
                    Exchange Rate
                  </th>
                  <th className="px-3 py-2 text-left text-xs font-medium tracking-wider">
                    Payment Method
                  </th>
                  <th className="px-3 py-2 text-left text-xs font-medium tracking-wider">
                    Transaction Date
                  </th>
                  {/* <th className="px-3 py-2 text-left text-xs font-medium tracking-wider">
                    Status
                  </th> */}
                  <th className="px-3 py-2 text-left text-xs font-medium tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredTransactions.map(
                  (transaction: ITransaction, index: number) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-3 py-3 whitespace-nowrap text-xs">
                        {transaction.reference_number || "-"}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-xs">
                        {transaction.sender || "-"}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-xs">
                        {transaction.receiver || "-"}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-xs">
                        {transaction.kacha_reference || "-"}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-xs">
                        {transaction.amount_with_currency || "-"}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-xs">
                        {transaction.amount_in_etb || "-"}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-xs">
                        {transaction.exchange_rate || "-"}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-xs">
                        {transaction.payment_method || "-"}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-xs">
                        {transaction.transaction_date
                          ? new Date(
                              transaction.transaction_date
                            ).toLocaleDateString()
                          : "-"}
                      </td>
                      {/* <td className="px-3 py-3 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeClass(
                            transaction.transaction_status
                          )}`}
                        >
                          {transaction.transaction_status}
                        </span>
                      </td> */}
                      <td className="px-3 py-3 whitespace-nowrap">
                        <div className="flex items-center justify-center bg-[#EFEFEF] rounded-[14px]">
                          <button
                            className="flex items-center justify-center hover:bg-gray-200 rounded p-3 bg-[#EFEFEF]"
                            title="View Details"
                          >
                            <Eye className="h-4 w-4 text-gray-700" />
                          </button>
                          <button
                            onClick={() => handleApprove(transaction)}
                            className="flex items-center justify-center hover:bg-green-100 rounded p-3 bg-[#CCFFE5]"
                            title="Approve Transaction"
                            disabled={
                              approveMutation.isPending ||
                              rejectMutation.isPending
                            }
                          >
                            <img
                              src={approveIcon}
                              alt="approve"
                              className="h-4 w-4"
                            />
                          </button>
                          <button
                            onClick={() => handleReject(transaction)}
                            className="flex items-center justify-center hover:bg-red-100 rounded p-3 bg-[#FFD7D7]"
                            title="Reject Transaction"
                            disabled={
                              approveMutation.isPending ||
                              rejectMutation.isPending
                            }
                          >
                            <img
                              src={rejectIcon}
                              alt="reject"
                              className="h-4 w-full fill-red-700"
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {!isLoading && totalPages >= 1 && (
          <div className="flex items-center justify-between mt-6">
            <div className="text-sm text-gray-700">
              Showing {startIndex + 1} to{" "}
              {Math.min(endIndex, allTransactions?.data?.total_count || 0)} of{" "}
              {allTransactions?.data?.total_count || 0} results
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 text-sm border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Previous
              </button>
              <span className="px-3 py-1 text-sm text-gray-700">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() =>
                  setCurrentPage(Math.min(totalPages, currentPage + 1))
                }
                disabled={currentPage === totalPages}
                className="px-3 py-2 text-sm border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* No results message */}
        {!isLoading && filteredTransactions.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            {searchTerm || filters.start_date || filters.end_date
              ? "No decision manager transactions found matching your search criteria."
              : allTransactions?.data?.data?.length === 0
              ? "No decision manager transactions available from the API."
              : "No decision manager transactions available."}
          </div>
        )}
      </div>

      {/* Decision Modal */}
      <DecisionModal
        isOpen={modalAction !== null}
        onClose={() => {
          setModalAction(null);
          setSelectedTransaction(null);
        }}
        transaction={selectedTransaction}
        action={modalAction || "approve"}
        onConfirm={handleConfirmDecision}
        isLoading={approveMutation.isPending || rejectMutation.isPending}
      />
    </div>
  );
};

export default DecisionMangagerTransaction;
