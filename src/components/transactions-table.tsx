import { Search, Download, FileSpreadsheet } from "lucide-react"
import { Button } from "./ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Input } from "./ui/input"
import { Badge } from "./ui/badge"

interface Transaction {
  merchantRef: string
  sender: string
  receiver: string
  ftReference: string
  fcyAmount: string
  etbAmount: string
  rate: string
  bonus: string
  date: string
  status: "SUCCESSFUL" | "PENDING" | "FAILED"
}

const transactionsData: Transaction[] = [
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
    merchantRef: "764279403",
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
]

export default function TransactionsTable() {
  const getStatusBadge = (status: Transaction["status"]) => {
    switch (status) {
      case "SUCCESSFUL":
        return <Badge className="bg-[#e5ffed] text-[#20744a] hover:bg-[#e5ffed]">SUCCESSFUL</Badge>
      case "PENDING":
        return <Badge className="bg-[#e5f6ff] text-[#509def] hover:bg-[#e5f6ff]">PENDING</Badge>
      case "FAILED":
        return <Badge className="bg-[#ffe5e5] text-[#d60104] hover:bg-[#ffe5e5]">FAILED</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  return (
    <Card className="bg-white border-[#e5e5e5]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-[#000000]">All Transactions</CardTitle>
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
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#e5e5e5]">
                <th className="text-left py-3 px-4 text-[#707070] font-medium">Merchant Ref</th>
                <th className="text-left py-3 px-4 text-[#707070] font-medium">Sender</th>
                <th className="text-left py-3 px-4 text-[#707070] font-medium">Receiver</th>
                <th className="text-left py-3 px-4 text-[#707070] font-medium">FT Reference</th>
                <th className="text-left py-3 px-4 text-[#707070] font-medium">FCY Amount</th>
                <th className="text-left py-3 px-4 text-[#707070] font-medium">ETB Amount</th>
                <th className="text-left py-3 px-4 text-[#707070] font-medium">Rate</th>
                <th className="text-left py-3 px-4 text-[#707070] font-medium">Bonus</th>
                <th className="text-left py-3 px-4 text-[#707070] font-medium">Date</th>
                <th className="text-left py-3 px-4 text-[#707070] font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactionsData.map((transaction, index) => (
                <tr key={index} className="border-b border-[#e5e5e5]">
                  <td className="py-3 px-4 text-[#000000]">{transaction.merchantRef}</td>
                  <td className="py-3 px-4 text-[#000000]">{transaction.sender}</td>
                  <td className="py-3 px-4 text-[#000000]">{transaction.receiver}</td>
                  <td className="py-3 px-4 text-[#000000]">{transaction.ftReference}</td>
                  <td className="py-3 px-4 text-[#000000]">{transaction.fcyAmount}</td>
                  <td className="py-3 px-4 text-[#000000]">{transaction.etbAmount}</td>
                  <td className="py-3 px-4 text-[#000000]">{transaction.rate}</td>
                  <td className="py-3 px-4 text-[#000000]">{transaction.bonus}</td>
                  <td className="py-3 px-4 text-[#000000]">{transaction.date}</td>
                  <td className="py-3 px-4">{getStatusBadge(transaction.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
