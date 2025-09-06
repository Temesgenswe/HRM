import { Card, CardContent } from "./ui/card"

interface StatCard {
  title: string
  value: string
  iconBg: string
  iconColor?: string
}

const statsData: StatCard[] = [
  {
    title: "Successful Transactions",
    value: "463,894",
    iconBg: "#20744a",
    iconColor: "white",
  },
  {
    title: "Pending Transactions",
    value: "894",
    iconBg: "#509def",
    iconColor: "white",
  },
  {
    title: "BOA Customer Transactions",
    value: "463,494",
    iconBg: "#f1ab15",
    iconColor: "white",
  },
  {
    title: "All Transactions",
    value: "663,894",
    iconBg: "#000000",
    iconColor: "#f1ab15",
  },
]

export default function StatsCards() {
  return (
    <div className="grid grid-cols-4 gap-6 mb-8">
      {statsData.map((stat, index) => (
        <Card key={index} className="bg-white border-[#e5e5e5]">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: stat.iconBg }}
              >
                <div className="w-6 h-6 rounded-sm" style={{ backgroundColor: stat.iconColor }}></div>
              </div>
              <div>
                <p className="text-[#707070] text-sm">{stat.title}</p>
                <p className="text-2xl font-bold text-[#000000]">{stat.value}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
