import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"

export default function TransactionChart() {
  return (
    <Card className="col-span-2 bg-white border-[#e5e5e5]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-[#000000]">Transactions</CardTitle>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" className="text-[#000000] bg-[#f7f7f7]">
              Monthly
            </Button>
            <Button variant="ghost" size="sm" className="text-[#707070]">
              Quarter
            </Button>
            <Button variant="ghost" size="sm" className="text-[#707070]">
              Annual
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64 bg-gradient-to-b from-[#ffead7] to-[#fff9ed] rounded-lg flex items-end justify-center p-4">
          <div className="text-center text-[#707070]">
            <p className="text-sm">Chart visualization would go here</p>
            <p className="text-xs">Sept - Jul timeline with $1M peak</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
