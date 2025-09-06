import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface Currency {
  name: string;
  percentage: number;
  color: string;
}

interface Country {
  name: string;
  volume: string;
  total: string;
}

interface CurrencyData {
  total: number;
  change: number;
  currencies: Currency[];
  countries: Country[];
}

interface CurrencyExchangeTableProps {
  data: {
    monthly: CurrencyData;
  };
}

const CurrencyExchangeTable = ({ data }: CurrencyExchangeTableProps) => {
  const [selectedPeriod, setSelectedPeriod] = useState("Monthly");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const currencyData = data.monthly;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-[#E3E3E3] p-2 rounded-tr-[32px]">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-[#03522D]">Countries</h3>

        {/* Filter Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
          >
            {selectedPeriod}
            <ChevronDown
              className={`h-4 w-4 transition-transform ${
                isDropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-md shadow-lg z-10">
              {["Daily", "Weekly", "Monthly", "Quarterly", "Annual"].map(
                (period) => (
                  <button
                    key={period}
                    onClick={() => {
                      setSelectedPeriod(period);
                      setIsDropdownOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 first:rounded-t-md last:rounded-b-md"
                  >
                    {period}
                  </button>
                )
              )}
            </div>
          )}
        </div>
      </div>

      {/* Summary Metric */}
      <div className="flex items-center gap-2 mb-2">
        <div>
          <span className="text-3xl font-bold text-[#03522D]">
            {currencyData.total}
          </span>
        </div>
        <div className="flex items-center justify-center gap-1 bg-[#CFFFCF] rounded-full px-2 py-1 w-[100px]">
          <span className="text-sm font-medium">{currencyData.change}% ^</span>
        </div>
      </div>

      {/* Currency Distribution Bar */}
      <div className="mb-2">
        <div className="border-b-2 border-[#E3E3E3] pb-2"></div>
        <div className="flex h-4 overflow-hidden">
          {currencyData.currencies.map((currency) => (
            <div
              key={currency.name}
              className="h-full ml-2 rounded-full p-2"
              style={{
                width: `${currency.percentage}%`,
                backgroundColor: currency.color,
              }}
              title={`${currency.name} (${currency.percentage}%)`}
            />
          ))}
        </div>

        {/* Currency Labels */}
        <div className="flex justify-between text-xs text-gray-600 gap-2">
          {currencyData.currencies.map((currency) => (
            <span key={currency.name}>
              {currency.name} ({currency.percentage}%)
            </span>
          ))}
        </div>
      </div>

      {/* Countries Table */}
      <div>
        <div className="space-y-3">
          {currencyData.countries.map((country) => (
            <div
              key={country.name}
              className="flex items-center justify-between py-2 px-2"
            >
              <div className="flex items-center gap-3">
                <span className="font-medium text-gray-900">
                  {country.name}
                </span>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">
                  {country.volume}
                </div>
                {/* <div className="text-xs text-gray-500">{country.total}</div> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CurrencyExchangeTable;
