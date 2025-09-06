export default function DashboardSidebar() {
  return (
    <div className="w-72 bg-white border-r border-[#e5e5e5] p-6">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8">
        <div className="w-8 h-8 bg-[#f1ab15] rounded-lg flex items-center justify-center">
          <div className="w-4 h-4 bg-white rounded-sm"></div>
        </div>
        <div>
          <h1 className="font-semibold text-[#000000]">BOA Remit</h1>
          <p className="text-xs text-[#707070]">Super Admin</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        <div className="flex items-center gap-3 px-4 py-3 bg-[#fff9ed] border-l-4 border-[#f1ab15] rounded-r-lg">
          <div className="w-5 h-5 bg-[#f1ab15] rounded flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-sm"></div>
          </div>
          <span className="text-[#000000] font-medium">Dashboard</span>
          <span className="ml-auto text-xs text-[#f1ab15] font-semibold">94K</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-3 text-[#707070] hover:bg-[#f7f7f7] rounded-lg">
          <div className="w-5 h-5 bg-[#f1ab15] rounded flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-sm"></div>
          </div>
          <span>All Transactions</span>
          <span className="ml-auto text-xs font-semibold">24K</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-3 text-[#707070] hover:bg-[#f7f7f7] rounded-lg">
          <div className="w-5 h-5 bg-[#20744a] rounded flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-sm"></div>
          </div>
          <span>Successful Transactions</span>
          <span className="ml-auto text-xs font-semibold">83K</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-3 text-[#707070] hover:bg-[#f7f7f7] rounded-lg">
          <div className="w-5 h-5 bg-[#509def] rounded flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-sm"></div>
          </div>
          <span>Pending Transactions</span>
          <span className="ml-auto text-xs font-semibold">435</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-3 text-[#707070] hover:bg-[#f7f7f7] rounded-lg">
          <div className="w-5 h-5 bg-[#f1ab15] rounded flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-sm"></div>
          </div>
          <span>To BOA Customer</span>
          <span className="ml-auto text-xs font-semibold">72K</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-3 text-[#707070] hover:bg-[#f7f7f7] rounded-lg">
          <div className="w-5 h-5 bg-[#f27fff] rounded flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-sm"></div>
          </div>
          <span>To Other Bank</span>
          <span className="ml-auto text-xs font-semibold">10K</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-3 text-[#707070] hover:bg-[#f7f7f7] rounded-lg">
          <div className="w-5 h-5 bg-[#f1ab15] rounded flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-sm"></div>
          </div>
          <span>Under Decision Manager</span>
          <span className="ml-auto text-xs font-semibold">211</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-3 text-[#707070] hover:bg-[#f7f7f7] rounded-lg">
          <div className="w-5 h-5 bg-[#ef5350] rounded flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-sm"></div>
          </div>
          <span>Rejected Transactions</span>
          <span className="ml-auto text-xs font-semibold">33</span>
        </div>
      </nav>

      {/* Promotional Banner */}
      <div className="mt-8 bg-[#000000] rounded-lg p-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-20 h-20 bg-[#f1ab15] opacity-20 rounded-full -mr-10 -mt-10"></div>
        <div className="relative z-10">
          <p className="text-[#f1ab15] text-xs font-medium">BOA Remit</p>
          <h3 className="text-white text-2xl font-bold mt-1">100%</h3>
          <h3 className="text-white text-2xl font-bold">OFF</h3>
        </div>
      </div>
    </div>
  )
}
