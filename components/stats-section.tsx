import { Card } from "@/components/ui/card"
import { Users, ImageIcon, Zap, TrendingUp } from "lucide-react"

const stats = [
  {
    icon: Users,
    value: "10,000+",
    label: "アクティブユーザー",
    description: "世界中のクリエイター",
  },
  {
    icon: ImageIcon,
    value: "50,000+",
    label: "AI生成NFT",
    description: "プラットフォーム上で作成",
  },
  {
    icon: Zap,
    value: "1,000+",
    label: "コレクション",
    description: "ジェネラティブアート",
  },
  {
    icon: TrendingUp,
    value: "500 JCT",
    label: "総取引量",
    description: "過去30日間",
  },
]

export function StatsSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">プラットフォーム統計</h2>
          <p className="text-muted-foreground text-lg">Janction NFT Padの成長を数字で見る</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="p-6 text-center bg-card/50 backdrop-blur border-border/50 hover:bg-card/70 transition-all duration-300"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/20 mb-4 mx-auto">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="text-3xl font-bold mb-2 gradient-text">{stat.value}</div>
              <div className="text-lg font-semibold mb-1">{stat.label}</div>
              <div className="text-sm text-muted-foreground">{stat.description}</div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
