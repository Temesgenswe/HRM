import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"
import { TrendingUp } from "lucide-react"

interface CountryData {
  country: string
  volume: string
  total: string
}

const countriesData: CountryData[] = [
  { country: "USA", volume: "$22.3 M", total: "$ 893.12 M" },
  { country: "UK", volume: "$6.3 M", total: "$ 69.15 M" },
  { country: "Canada", volume: "$14.3 M", total: "$ 93.49 M" },
  { country: "UAE", volume: "$1.3 B", total: "$ 69.12 B" },
  { country: "France", volume: "$932 K", total: "$ 3.12 M" },
]

export default function CountriesChart() {
  return (
    <Card className="bg-white border-[#e5e5e5]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-[#000000]">Countries</CardTitle>
          <Select defaultValue="monthly">
            <SelectTrigger className="w-24 h-8">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="quarterly">Quarterly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-[#000000]">67</span>
            <div className="flex items-center gap-1 text-[#20744a]">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">2.4%</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex gap-1">
              <div className="h-2 bg-[#20744a] rounded flex-1"></div>
              <div className="h-2 bg-[#f1ab15] rounded flex-1"></div>
              <div className="h-2 bg-[#509def] rounded flex-1"></div>
            </div>
            <div className="flex gap-4 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-[#20744a] rounded-full"></div>
                <span className="text-[#707070]">USD (45%)</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-[#f1ab15] rounded-full"></div>
                <span className="text-[#707070]">GBP (31%)</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-[#509def] rounded-full"></div>
                <span className="text-[#707070]">Euro(24)</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4">
            <div className="grid grid-cols-3 gap-2 text-xs">
              <span className="text-[#707070]">Countries</span>
              <span className="text-[#707070]">Volume</span>
              <span className="text-[#707070]">Total</span>
            </div>
            {countriesData.map((country, index) => (
              <div key={index} className="grid grid-cols-3 gap-2 text-sm">
                <span className="text-[#000000]">{country.country}</span>
                <span className="text-[#707070]">{country.volume}</span>
                <span className="text-[#000000]">{country.total}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
