import type { ReactNode } from "react";
import { Search, ChevronDown } from "lucide-react";
import DateFilter from "./DateFilter";
import excelIcon from "../../assets/images/svgs/remit/excel_icon.svg";
import { formatDateToYYYYMMDD } from "../../utils/format";
import { type ITransactionFilters } from "../../Interfaces/ITransactions";

interface TransactionPageLayoutProps {
  title: string;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  filters: ITransactionFilters;
  onFiltersChange: (filters: ITransactionFilters) => void;
  onExportExcel: () => void;
  onExportCSV: () => void;
  children: ReactNode;
}

const TransactionPageLayout = ({
  title,
  searchTerm,
  onSearchChange,
  filters,
  onFiltersChange,
  onExportExcel,
  onExportCSV,
  children,
}: TransactionPageLayoutProps) => {
  return (
    <div className="space-y-2">
      <div className="bg-white rounded-lg shadow-sm border border-[#E3E3E3] p-2 rounded-[16px]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h3 className="text-lg font-semibold text-[#03522D]">{title}</h3>

          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <div className="relative">
              <DateFilter
                startDate={
                  filters.start_date ? new Date(filters.start_date) : null
                }
                endDate={filters.end_date ? new Date(filters.end_date) : null}
                onStartDateChange={(date: Date | null) => {
                  onFiltersChange({
                    ...filters,
                    start_date: date ? formatDateToYYYYMMDD(date) : "",
                  });
                }}
                onEndDateChange={(date: Date | null) => {
                  onFiltersChange({
                    ...filters,
                    end_date: date ? formatDateToYYYYMMDD(date) : "",
                  });
                }}
                className=""
              />
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search transactions by reference, sender, receiver...."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 pr-4 py-2 h-[44px] border border-[#E3E3E3] rounded-[14px] w-full sm:w-80"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={onExportCSV}
                className="flex items-center gap-2 px-4 py-2 h-[44px] text-[#707070] border border-[#E3E3E3] rounded-[14px] transition-colors hover:bg-gray-50"
                title="Export to CSV"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Export CSV
              </button>
              <button
                onClick={onExportExcel}
                className="flex items-center gap-2 px-4 py-2 h-[44px] text-[#707070] border border-[#E3E3E3] rounded-[14px] transition-colors hover:bg-gray-50"
                title="Export to Excel"
              >
                <img src={excelIcon} alt="excel" className="h-4 w-4" />
                Export Excel
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {children}
      </div>
    </div>
  );
};

export default TransactionPageLayout;
