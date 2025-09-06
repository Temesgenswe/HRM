import { type ITransaction } from "../../Interfaces/ITransactions";
import { getTransactionStatusBadgeClass } from "../../utils/format";
import { Eye, CheckCircle, CircleX } from "lucide-react";

interface TransactionTableProps {
  transactions: ITransaction[];
  isLoading: boolean;
  onApprove?: (transaction: ITransaction) => void;
  onReject?: (transaction: ITransaction) => void;
  onView?: (transaction: ITransaction) => void;
  showActions?: boolean;
}

const TransactionTable = ({
  transactions,
  isLoading,
  onApprove,
  onReject,
  onView,
  showActions = false,
}: TransactionTableProps) => {
  if (isLoading) {
    return (
      <div className="text-center py-8">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#03522D]"></div>
        <p className="mt-2 text-gray-600">Loading transactions...</p>
      </div>
    );
  }

  return (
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
            <th className="px-3 py-2 text-left text-xs font-medium tracking-wider">
              Status
            </th>
            {showActions && (
              <th className="px-3 py-2 text-left text-xs font-medium tracking-wider">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {transactions.map((transaction: ITransaction, index: number) => (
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
                  ? new Date(transaction.transaction_date).toLocaleDateString()
                  : "-"}
              </td>
              <td className="px-3 py-3 whitespace-nowrap">
                <span
                  className={`w-[120px] px-2 py-1 text-xs text-center font-semibold rounded-full ${getTransactionStatusBadgeClass(
                    transaction.transaction_status
                  )}`}
                >
                  {transaction.transaction_status}
                </span>
              </td>
              {showActions && (
                <td className="px-3 py-3 whitespace-nowrap">
                  <div className="flex items-center justify-center gap-2 bg-[#EFEFEF] rounded-[14px] p-1">
                    {onView && (
                      <button
                        onClick={() => onView(transaction)}
                        className="flex items-center justify-center hover:bg-gray-200 rounded p-1"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4 text-gray-700" />
                      </button>
                    )}
                    {onApprove && (
                      <button
                        onClick={() => onApprove(transaction)}
                        className="flex items-center justify-center hover:bg-green-100 rounded p-1"
                        title="Approve Transaction"
                      >
                        <CheckCircle className="h-4 w-4 text-green-700" />
                      </button>
                    )}
                    {onReject && (
                      <button
                        onClick={() => onReject(transaction)}
                        className="flex items-center justify-center hover:bg-red-100 rounded p-1"
                        title="Reject Transaction"
                      >
                        <CircleX className="h-4 w-4 text-red-700" />
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
