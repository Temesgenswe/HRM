import DashboardSidebar from "../../components/dashboard-sidebar";
import DashboardHeader from "../../components/dashboard-header";
import StatsCards from "../../components/stats-cards";
import TransactionChart from "../../components/transaction-chart";
import CountriesChart from "../../components/countries-chart";
import TransactionsTable from "../../components/transactions-table";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#fcfaf3] flex">
      <DashboardSidebar />

      {/* Main Content */}
      <div className="flex-1 p-6">
        <DashboardHeader />

        <StatsCards />

        {/* Charts Section */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <TransactionChart />

          <CountriesChart />
        </div>

        <TransactionsTable />
      </div>
    </div>
  );
}
