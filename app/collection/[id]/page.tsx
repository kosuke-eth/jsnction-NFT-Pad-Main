import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Heart, Share2, MoreHorizontal, Search, Grid3X3, List, TrendingUp, Users, Layers, Calendar } from "lucide-react"

// Mock data for collections
const collections = {
  "1": {
    id: "1",
    name: "サイバーパンク侍",
    description: "AIが生成した未来的な侍のコレクション。伝統と技術が融合した独特の世界観を表現しています。",
    image: "/janction-logo-tech.jpeg",
    banner: "/cyberpunk-samurai-digital-art.jpg",
    creator: {
      name: "AI Creator",
      avatar: "/placeholder.svg?height=40&width=40",
      verified: true,
    },
    stats: {
      items: 10000,
      owners: 3420,
      floorPrice: 0.5,
      volume: 1250.8,
    },
    category: "AI Generated",
    created: "2024年3月15日",
    blockchain: "Ethereum",
  },
  "2": {
    id: "2",
    name: "デジタル桜",
    description: "日本の美しい桜をデジタルアートで表現したコレクション。四季の移ろいを感じられる作品群です。",
    image: "/digital-cherry-blossom-art.jpg",
    banner: "/digital-cherry-blossom-art.jpg",
    creator: {
      name: "Sakura Artist",
      avatar: "/placeholder.svg?height=40&width=40",
      verified: true,
    },
    stats: {
      items: 5000,
      owners: 2100,
      floorPrice: 0.3,
      volume: 890.2,
    },
    category: "Nature",
    created: "2024年2月20日",
    blockchain: "Ethereum",
  },
}

// Mock NFT data for the collection
const mockNFTs = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  name: `アイテム #${i + 1}`,
  image:
    i % 4 === 0
      ? "/cyberpunk-samurai-digital-art.jpg"
      : i % 4 === 1
        ? "/digital-cherry-blossom-art.jpg"
        : i % 4 === 2
          ? "/mystic-dragon-fantasy-art.jpg"
          : "/space-explorer-astronaut-art.jpg",
  price: (Math.random() * 2 + 0.1).toFixed(2),
  rarity: ["Common", "Rare", "Epic", "Legendary"][Math.floor(Math.random() * 4)],
  lastSale: (Math.random() * 1.5 + 0.2).toFixed(2),
}))

export default function CollectionPage({ params }: { params: { id: string } }) {
  const collection = collections[params.id as keyof typeof collections]

  if (!collection) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Banner Section */}
      <div className="relative h-80 overflow-hidden">
        <Image src={collection.banner || "/placeholder.svg"} alt={collection.name} fill className="object-cover" />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Collection Info */}
      <div className="container mx-auto px-4 -mt-20 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Collection Avatar */}
          <div className="flex-shrink-0">
            <div className="w-40 h-40 rounded-2xl overflow-hidden border-4 border-background shadow-xl">
              <Image
                src={collection.image || "/placeholder.svg"}
                alt={collection.name}
                width={160}
                height={160}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Collection Details */}
          <div className="flex-1 space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-4xl font-bold text-foreground">{collection.name}</h1>
                <Badge variant="secondary">{collection.category}</Badge>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">{collection.description}</p>
            </div>

            {/* Creator Info */}
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src={collection.creator.avatar || "/placeholder.svg"} />
                <AvatarFallback>{collection.creator.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm text-muted-foreground">作成者</p>
                <p className="font-medium text-foreground">{collection.creator.name}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Layers className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">アイテム数</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{collection.stats.items.toLocaleString()}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">オーナー数</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{collection.stats.owners.toLocaleString()}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">フロア価格</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{collection.stats.floorPrice} JCT</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">総取引量</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{collection.stats.volume} JCT</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button size="lg" className="px-8">
                <Heart className="w-4 h-4 mr-2" />
                お気に入り
              </Button>
              <Button variant="outline" size="lg">
                <Share2 className="w-4 h-4 mr-2" />
                シェア
              </Button>
              <Button variant="outline" size="icon">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Collection Items */}
      <div className="container mx-auto px-4 py-12">
        <Tabs defaultValue="items" className="space-y-8">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="items">アイテム</TabsTrigger>
            <TabsTrigger value="activity">アクティビティ</TabsTrigger>
            <TabsTrigger value="analytics">分析</TabsTrigger>
          </TabsList>

          <TabsContent value="items" className="space-y-6">
            {/* Filters and Search */}
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              <div className="flex gap-3 items-center">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input placeholder="アイテムを検索..." className="pl-10 w-80" />
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="レアリティ" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">すべて</SelectItem>
                    <SelectItem value="common">Common</SelectItem>
                    <SelectItem value="rare">Rare</SelectItem>
                    <SelectItem value="epic">Epic</SelectItem>
                    <SelectItem value="legendary">Legendary</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-3 items-center">
                <Select defaultValue="price-low">
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="並び順" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="price-low">価格: 安い順</SelectItem>
                    <SelectItem value="price-high">価格: 高い順</SelectItem>
                    <SelectItem value="newest">新着順</SelectItem>
                    <SelectItem value="oldest">古い順</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex border rounded-lg">
                  <Button variant="ghost" size="sm" className="rounded-r-none">
                    <Grid3X3 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="rounded-l-none">
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* NFT Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {mockNFTs.map((nft) => (
                <Link key={nft.id} href={`/nft/${nft.id}`}>
                  <Card className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <CardContent className="p-0">
                      <div className="aspect-square relative overflow-hidden rounded-t-lg">
                        <Image
                          src={nft.image || "/placeholder.svg"}
                          alt={nft.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <Badge
                          className="absolute top-3 right-3"
                          variant={nft.rarity === "Legendary" ? "default" : "secondary"}
                        >
                          {nft.rarity}
                        </Badge>
                      </div>
                      <div className="p-4 space-y-3">
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {nft.name}
                        </h3>
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-sm text-muted-foreground">価格</p>
                            <p className="font-bold text-foreground">{nft.price} JCT</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">最終取引</p>
                            <p className="text-sm text-foreground">{nft.lastSale} JCT</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <div className="text-center py-12">
              <p className="text-muted-foreground">アクティビティデータを読み込み中...</p>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="text-center py-12">
              <p className="text-muted-foreground">分析データを読み込み中...</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
