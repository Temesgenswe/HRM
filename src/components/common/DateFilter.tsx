import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import dateIcon from "../../assets/images/svgs/remit/date_icon.svg";

interface DateFilterProps {
  startDate: Date | null;
  endDate: Date | null;
  onStartDateChange: (date: Date | null) => void;
  onEndDateChange: (date: Date | null) => void;
  className?: string;
}

const DateFilter = ({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  className = "",
}: DateFilterProps) => {
  const clearDateFilters = () => {
    onStartDateChange(null);
    onEndDateChange(null);
  };

  return (
    <div className={`flex gap-2 items-center ${className}`}>
      <div className="relative">
        <img
          src={dateIcon}
          alt="date"
          className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400"
        />
        <DatePicker
          selected={startDate}
          onChange={(date) => onStartDateChange(date)}
          selectsStart
          startDate={startDate || undefined}
          endDate={endDate || undefined}
          placeholderText="Start Date"
          className="w-full sm:w-40 pr-4 py-2 h-[44px] border border-[#E3E3E3] rounded-[14px] pl-10"
          dateFormat="dd/MM/yyyy"
          maxDate={endDate || new Date()}
        />
      </div>
      <div className="relative">
        <img
          src={dateIcon}
          alt="date"
          className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400"
        />
        <DatePicker
          selected={endDate}
          onChange={(date) => onEndDateChange(date)}
          selectsEnd
          startDate={startDate || undefined}
          endDate={endDate || undefined}
          minDate={startDate || undefined}
          maxDate={new Date()}
          placeholderText="End Date"
          className="w-full sm:w-40 pr-4 py-2 h-[44px] border border-[#E3E3E3] rounded-[14px] pl-10"
          dateFormat="dd/MM/yyyy"
        />
      </div>
      {(startDate || endDate) && (
        <button
          onClick={clearDateFilters}
          className="px-3 py-2 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-md hover:bg-gray-50"
        >
          Clear
        </button>
      )}
    </div>
  );
};

export default DateFilter;
