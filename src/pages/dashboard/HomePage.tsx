import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SpinnerDotted } from "spinners-react";

import { toast } from "react-hot-toast";
import whiteLogoIcon from "../../assets/images/svgs/remit/white_logo_icon.svg";
import yellowLogoIcon from "../../assets/images/svgs/remit/yellow_logo_icon.svg";
import KPICard from "../../components/common/KPICard";
import TransactionsChart from "../../components/dashboard/TransactionsChart";
import CurrencyExchangeTable from "../../components/dashboard/CurrencyExchangeTable";
import TransactionsTable from "../../components/dashboard/TransactionsTable";
import { useTransactionCounts } from "../../hooks/useTransactionCounts";

const HomePage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const hasShownSuccessToast = useRef(false);

  // Get real transaction counts
  const {
    allTransactions,
    successfulTransactions,
    pendingTransactions,
    toBOATransactions,
    isLoading: countsLoading,
  } = useTransactionCounts();

  // Mock data for the dashboard (keeping chart and currency data as they might be different endpoints)
  const [dashboardData] = useState({
    chartData: {
      monthly: [
        { month: "Sept", value: 25000 },
        { month: "Oct", value: 35000 },
        { month: "Nov", value: 45000 },
        { month: "Dec", value: 55000 },
        { month: "Jan", value: 75000 },
        { month: "Feb", value: 95000 },
        { month: "Mar", value: 85000 },
        { month: "Apr", value: 65000 },
        { month: "May", value: 55000 },
        { month: "Jun", value: 45000 },
        { month: "Jul", value: 35000 },
      ],
      quarterly: [
        { quarter: "Q1", value: 120000 },
        { quarter: "Q2", value: 180000 },
        { quarter: "Q3", value: 220000 },
        { quarter: "Q4", value: 280000 },
      ],
      annual: [
        { year: "2023", value: 800000 },
        { year: "2024", value: 1200000 },
      ],
    },
    currencyData: {
      monthly: {
        total: 67,
        change: 2.4,
        currencies: [
          { name: "USD", percentage: 45, color: "#10B981" },
          { name: "GBP", percentage: 31, color: "#F59E0B" },
          { name: "Euro", percentage: 24, color: "#3B82F6" },
        ],
        countries: [
          { name: "USA", volume: "$22.3 M", total: "$893.12 M" },
          { name: "UK", volume: "$6.3 M", total: "$69.15 M" },
          { name: "Canada", volume: "$14.3 M", total: "$93.49 M" },
          { name: "UAE", volume: "$1.3 B", total: "$69.12 B" },
          { name: "France", volume: "$932 K", total: "$3.12 M" },
        ],
      },
    },
    transactions: [
      {
        merchantRef: "764279402",
        sender: "Alemayehu Bekele",
        receiver: "Meron Tadesse",
        ftReference: "FT320349",
        fcyAmount: "USD 1,000.00",
        etbAmount: "ETB 500.00",
        rate: "0.5",
        bonus: "ETB 100.00",
        date: "31-12-2024",
        status: "SUCCESSFUL",
      },
      {
        merchantRef: "714070102",
        sender: "Alemayehu Bekele",
        receiver: "Kebede Alemu",
        ftReference: "FT320350",
        fcyAmount: "USD 2,500.00",
        etbAmount: "ETB 1,250.00",
        rate: "0.5",
        bonus: "ETB 250.00",
        date: "30-12-2024",
        status: "SUCCESSFUL",
      },
      {
        merchantRef: "714070103",
        sender: "Tigist Haile",
        receiver: "Yohannes Demeke",
        ftReference: "FT320351",
        fcyAmount: "GBP 500.00",
        etbAmount: "ETB 15,000.00",
        rate: "30.0",
        bonus: "ETB 1,500.00",
        date: "29-12-2024",
        status: "PENDING",
      },
      {
        merchantRef: "714070104",
        sender: "Bethel Tadesse",
        receiver: "Martha Assefa",
        ftReference: "FT320352",
        fcyAmount: "EUR 750.00",
        etbAmount: "ETB 22,500.00",
        rate: "30.0",
        bonus: "ETB 2,250.00",
        date: "28-12-2024",
        status: "SUCCESSFUL",
      },
      {
        merchantRef: "714070105",
        sender: "Daniel Mekonnen",
        receiver: "Ruth Haile",
        ftReference: "FT320353",
        fcyAmount: "USD 1,200.00",
        etbAmount: "ETB 600.00",
        rate: "0.5",
        bonus: "ETB 120.00",
        date: "27-12-2024",
        status: "FAILED",
      },
    ],
  });

  // Handle success toast after login - Fix infinite re-render
  useEffect(() => {
    if (location.state?.showSuccess && !hasShownSuccessToast.current) {
      toast.success("Login successful!");
      hasShownSuccessToast.current = true;
      // Clear the state to prevent showing the toast again on refresh
      navigate(location.pathname, { replace: true });
    }
  }, [location.state?.showSuccess, location.pathname, navigate]);

  return (
    <div className="space-y-2 p-2">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-[24px] font-semibold">Dashboard</h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[14px]">Last Updated:</span>
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-[14px] font-medium">
              {new Date().toLocaleDateString("en-US", {
                weekday: "short",
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
        <KPICard
          title="Successful Transactions"
          value={
            countsLoading
              ? <SpinnerDotted size={20} color="#000000" />
              : successfulTransactions.toLocaleString()
          }
          icon={whiteLogoIcon}
          bgColor="bg-[#8ADA7C]"
          className="shadow-[4px 4px 4px 0px #8ADA7C0D] h-[35px]"
        />
        <KPICard
          title="Pending Transactions"
          value={
            countsLoading ? <SpinnerDotted size={20} color="#000000" /> : pendingTransactions.toLocaleString()
          }
          icon={whiteLogoIcon}
          bgColor="bg-[#509DEF]"
        />
        <KPICard
          title="BOA Customer Transactions"
          value={
            countsLoading ? <SpinnerDotted size={20} color="#000000" /> : toBOATransactions.toLocaleString()
          }
          icon={whiteLogoIcon}
          bgColor="bg-[#F1AB15]"
        />
        <KPICard
          title="All Transactions"
          value={
            countsLoading ? <SpinnerDotted size={20} color="#000000" /> : allTransactions.toLocaleString()
          }
          icon={yellowLogoIcon}
          bgColor="bg-[#000000]"
        />
      </div>

      {/* Middle Section: Chart and Currency Exchange */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
        <div className="w-full h-auto">
          <TransactionsChart data={dashboardData.chartData} />
        </div>
        <div className="w-full">
          <CurrencyExchangeTable data={dashboardData.currencyData} />
        </div>
      </div>

      {/* Bottom Section: Transactions Table */}
      <TransactionsTable/>
    </div>
  );
};

export default HomePage;
