import { Search, Download, FileSpreadsheet } from "lucide-react"
import { Button } from "./ui/button"
import { Input } from "./ui/input"

export default function DashboardHeader() {
  return (
    <div className="flex items-center justify-between mb-8">
      <h1 className="text-2xl font-semibold text-[#000000]">Dashboard</h1>
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#707070] w-4 h-4" />
          <Input
            placeholder="Search transactions by reference, sender, receiver...."
            className="pl-10 w-80 bg-white border-[#e5e5e5]"
          />
        </div>
        <Button variant="outline" className="bg-[#ffead7] border-[#f1ab15] text-[#b25300] hover:bg-[#ffead7]/80">
          <Download className="w-4 h-4 mr-2" />
          Export CSV
        </Button>
        <Button variant="outline" className="bg-[#e5f6ff] border-[#509def] text-[#203974] hover:bg-[#e5f6ff]/80">
          <FileSpreadsheet className="w-4 h-4 mr-2" />
          Export Excel
        </Button>
      </div>
    </div>
  )
}
