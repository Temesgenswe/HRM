import { useState, useMemo } from "react";
import { Search, ChevronDown, Loader2 } from "lucide-react";
import excelIcon from "../../assets/images/svgs/remit/excel_icon.svg";
import { useTransactions } from "../../hooks/useTransactions";
import type {
  ITransaction,
  ITransactionFilters,
} from "../../Interfaces/ITransactions";
import { exportTransactionsToCSV } from "../../utils/csvExport";

const TransactionsTable = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;
  const [filters] = useState<ITransactionFilters>({
    status: ["SUCCESS", "FAILED", "PENDING", "UNDER_REVIEW", "REJECTED"],
    payment_method: "",
    sender: "",
    receiver: "",
    start_date: "",
    end_date: "",
  });

  const { data: allTransactions, isLoading } = useTransactions(
    currentPage,
    itemsPerPage,
    searchTerm,
    filters
  );

  // Filter transactions based on search term and date range
  const filteredTransactions = useMemo(() => {
    const filtered = allTransactions?.data?.data || [];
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

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "SUCCESSFUL":
        return "bg-green-100 text-green-800";
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      case "FAILED":
        return "bg-red-100 text-red-800";
      case "UNDER_REVIEW":
        return "bg-blue-100 text-blue-800";
      case "REJECTED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-[#E3E3E3] p-3 rounded-[14px]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-2">
        <h3 className="text-lg font-semibold text-[#03522D]">
          All Transactions
        </h3>

        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search transactions by reference, sender, receiver...."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent w-full sm:w-80"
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

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-[#FCFAF3]">
            <tr>
              <th className="px-6 py-1 text-left text-xs font-medium tracking-wider">
                Merchant Ref
              </th>
              <th className="px-6 py-1 text-left text-xs font-medium tracking-wider">
                Sender
              </th>
              <th className="px-6 py-1 text-left text-xs font-medium tracking-wider">
                Receiver
              </th>
              <th className="px-6 py-1 text-left text-xs font-medium tracking-wider">
                FT Reference
              </th>
              <th className="px-6 py-1 text-left text-xs font-medium tracking-wider">
                FCY Amount
              </th>
              <th className="px-6 py-1 text-left text-xs font-medium tracking-wider">
                ETB Amount
              </th>
              <th className="px-6 py-1 text-left text-xs font-medium tracking-wider">
                Rate
              </th>
              <th className="px-6 py-1 text-left text-xs font-medium tracking-wider">
                Bonus
              </th>
              <th className="px-6 py-1 text-left text-xs font-medium tracking-wider">
                Date
              </th>
              <th className="px-6 py-1 text-left text-xs font-medium tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredTransactions?.map(
              (transaction: ITransaction, index: number) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-3 py-2 whitespace-nowrap text-xs font-medium text-gray-900">
                    {transaction.reference_number}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap text-xs">
                    {transaction.sender}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap text-xs">
                    {transaction.receiver}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap text-xs">
                    {transaction.kacha_reference}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap text-xs">
                    {transaction.amount_with_currency}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap text-xs">
                    {transaction.amount_in_etb}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap text-xs">
                    {transaction.exchange_rate}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap text-xs">
                    {transaction.payment_method}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap text-xs">
                    {transaction.transaction_date
                      ? new Date(
                          transaction.transaction_date
                        ).toLocaleDateString()
                      : "-"}
                  </td>

                  <td className="px-3 py-2 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeClass(
                          transaction.transaction_status
                        )}`}
                      >
                        {transaction.transaction_status}
                      </span>
                    </div>
                  </td>
                </tr>
              )
            )}
            {isLoading && (
              <tr>
                <td colSpan={10} className="text-center">
                  <Loader2 className="h-4 w-4 animate-spin" />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-gray-700">
            Showing {startIndex + 1} to{" "}
            {Math.min(endIndex, filteredTransactions.length)} of{" "}
            {filteredTransactions.length} results
          </div>
          <div className="flex gap-2">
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
              className="px-3 py-1 text-sm border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* No results message */}
      {filteredTransactions.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          {searchTerm
            ? "No transactions found matching your search criteria."
            : "No transactions available."}
        </div>
      )}
    </div>
  );
};

export default TransactionsTable;
