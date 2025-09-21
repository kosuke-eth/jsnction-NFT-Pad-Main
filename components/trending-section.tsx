import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Eye, TrendingUp } from "lucide-react"
import Link from "next/link"

const trendingNFTs = [
  {
    id: 1,
    title: "Cyber Samurai #001",
    collection: "AI Warriors",
    price: "2.5 JCT",
    image: "/cyberpunk-samurai-digital-art.jpg",
    likes: 234,
    views: 1200,
    isNew: true,
  },
  {
    id: 2,
    title: "Digital Sakura",
    collection: "Nature AI",
    price: "1.8 JCT",
    image: "/digital-cherry-blossom-art.jpg",
    likes: 189,
    views: 890,
    isNew: false,
  },
  {
    id: 3,
    title: "Neon Tokyo #042",
    collection: "City Dreams",
    price: "3.2 JCT",
    image: "/neon-tokyo-cityscape-art.jpg",
    likes: 456,
    views: 2100,
    isNew: true,
  },
  {
    id: 4,
    title: "Quantum Robot",
    collection: "Tech Genesis",
    price: "4.1 JCT",
    image: "/quantum-robot-futuristic-art.jpg",
    likes: 321,
    views: 1500,
    isNew: false,
  },
]

export function TrendingSection() {
  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <TrendingUp className="h-6 w-6 text-primary mr-2" />
            <Badge variant="secondary" className="text-sm">
              トレンド
            </Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">人気のNFTコレクション</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            コミュニティで最も注目されているAI生成NFTをチェック
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {trendingNFTs.map((nft) => (
            <Card key={nft.id} className="overflow-hidden nft-card-hover bg-card/50 backdrop-blur border-border/50">
              <div className="relative">
                <img src={nft.image || "/placeholder.svg"} alt={nft.title} className="w-full h-64 object-cover" />
                {nft.isNew && <Badge className="absolute top-3 left-3 bg-primary">NEW</Badge>}
                <Button variant="ghost" size="sm" className="absolute top-3 right-3 bg-background/80 backdrop-blur">
                  <Heart className="h-4 w-4" />
                </Button>
              </div>

              <div className="p-4">
                <div className="mb-2">
                  <p className="text-xs text-muted-foreground">{nft.collection}</p>
                  <h3 className="font-semibold text-lg">{nft.title}</h3>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-bold text-primary">{nft.price}</span>
                  <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                    <div className="flex items-center">
                      <Heart className="h-3 w-3 mr-1" />
                      {nft.likes}
                    </div>
                    <div className="flex items-center">
                      <Eye className="h-3 w-3 mr-1" />
                      {nft.views}
                    </div>
                  </div>
                </div>

                <Button className="w-full" size="sm">
                  詳細を見る
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/marketplace">すべてのNFTを見る</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
