"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Grid3X3, List } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

// Mock collections data
const collections = [
  {
    id: 1,
    name: "AI Warriors",
    description: "サイバーパンクな戦士たちのコレクション",
    creator: "CryptoArtist",
    creatorAvatar: "/placeholder.svg?key=creator1",
    items: 10000,
    owners: 3245,
    floorPrice: "2.0 JCT",
    volume: "1,250.5 JCT",
    change: "+12.5%",
    image: "/cyberpunk-samurai-digital-art.jpg",
    banner: "/placeholder.svg?key=banner1",
    verified: true,
    category: "AI Generated",
  },
  {
    id: 2,
    name: "Tech Genesis",
    description: "未来的なロボットとAIのコレクション",
    creator: "FutureBot",
    creatorAvatar: "/placeholder.svg?key=creator2",
    items: 5000,
    owners: 1876,
    floorPrice: "3.5 JCT",
    volume: "2,100.8 JCT",
    change: "+8.2%",
    image: "/quantum-robot-futuristic-art.jpg",
    banner: "/placeholder.svg?key=banner2",
    verified: true,
    category: "Robotics",
  },
  {
    id: 3,
    name: "Digital Nature",
    description: "AIが生成した美しい自然の風景",
    creator: "NatureAI",
    creatorAvatar: "/placeholder.svg?key=creator3",
    items: 7500,
    owners: 2134,
    floorPrice: "1.8 JCT",
    volume: "890.2 JCT",
    change: "-2.1%",
    image: "/digital-cherry-blossom-art.jpg",
    banner: "/placeholder.svg?key=banner3",
    verified: false,
    category: "Nature",
  },
  {
    id: 4,
    name: "Neon Cities",
    description: "サイバーパンクな都市の夜景コレクション",
    creator: "CityDreamer",
    creatorAvatar: "/placeholder.svg?key=creator4",
    items: 3000,
    owners: 987,
    floorPrice: "4.2 JCT",
    volume: "1,680.9 JCT",
    change: "+15.7%",
    image: "/neon-tokyo-cityscape-art.jpg",
    banner: "/placeholder.svg?key=banner4",
    verified: true,
    category: "Cityscape",
  },
  {
    id: 5,
    name: "Fantasy Realm",
    description: "魔法と幻想の世界を描いたコレクション",
    creator: "MysticArt",
    creatorAvatar: "/placeholder.svg?key=creator5",
    items: 8000,
    owners: 2567,
    floorPrice: "2.8 JCT",
    volume: "1,456.3 JCT",
    change: "+5.4%",
    image: "/mystic-dragon-fantasy-art.jpg",
    banner: "/placeholder.svg?key=banner5",
    verified: true,
    category: "Fantasy",
  },
  {
    id: 6,
    name: "Space Explorers",
    description: "宇宙探検をテーマにしたSFコレクション",
    creator: "SpaceArt",
    creatorAvatar: "/placeholder.svg?key=creator6",
    items: 4500,
    owners: 1234,
    floorPrice: "3.1 JCT",
    volume: "987.6 JCT",
    change: "-1.8%",
    image: "/space-explorer-astronaut-art.jpg",
    banner: "/placeholder.svg?key=banner6",
    verified: false,
    category: "Sci-Fi",
  },
]

export default function CollectionsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("volume")
  const [category, setCategory] = useState("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const filteredCollections = collections.filter((collection) => {
    const matchesSearch =
      collection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      collection.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = category === "all" || collection.category === category
    return matchesSearch && matchesCategory
  })

  const sortedCollections = [...filteredCollections].sort((a, b) => {
    switch (sortBy) {
      case "volume":
        return Number.parseFloat(b.volume.replace(/[^0-9.]/g, "")) - Number.parseFloat(a.volume.replace(/[^0-9.]/g, ""))
      case "floor":
        return (
          Number.parseFloat(b.floorPrice.replace(/[^0-9.]/g, "")) -
          Number.parseFloat(a.floorPrice.replace(/[^0-9.]/g, ""))
        )
      case "items":
        return b.items - a.items
      case "owners":
        return b.owners - a.owners
      default:
        return 0
    }
  })

  return (
    <div className="min-h-screen">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">コレクション</h1>
          <p className="text-muted-foreground text-lg">Janction NFT Padで人気のコレクションを探索しましょう</p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="コレクションを検索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="カテゴリー" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">すべて</SelectItem>
                <SelectItem value="AI Generated">AI生成</SelectItem>
                <SelectItem value="Robotics">ロボティクス</SelectItem>
                <SelectItem value="Nature">自然</SelectItem>
                <SelectItem value="Cityscape">都市風景</SelectItem>
                <SelectItem value="Fantasy">ファンタジー</SelectItem>
                <SelectItem value="Sci-Fi">SF</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="並び替え" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="volume">取引量</SelectItem>
                <SelectItem value="floor">フロア価格</SelectItem>
                <SelectItem value="items">アイテム数</SelectItem>
                <SelectItem value="owners">所有者数</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex border rounded-lg">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="rounded-r-none"
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="rounded-l-none"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Collections Grid/List */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedCollections.map((collection) => (
              <Card
                key={collection.id}
                className="overflow-hidden nft-card-hover bg-card/50 backdrop-blur border-border/50"
              >
                <div className="relative">
                  <img
                    src={collection.banner || "/placeholder.svg"}
                    alt={`${collection.name} banner`}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute -bottom-6 left-4">
                    <img
                      src={collection.image || "/placeholder.svg"}
                      alt={collection.name}
                      className="w-12 h-12 rounded-lg border-2 border-background object-cover"
                    />
                  </div>
                  {collection.verified && <Badge className="absolute top-3 right-3 bg-primary">認証済み</Badge>}
                </div>

                <div className="p-4 pt-8">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg">{collection.name}</h3>
                    <div
                      className={`text-sm font-medium ${
                        collection.change.startsWith("+") ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {collection.change}
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{collection.description}</p>

                  <div className="flex items-center space-x-2 mb-4">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={collection.creatorAvatar || "/placeholder.svg"} />
                      <AvatarFallback>{collection.creator[0]}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm text-muted-foreground">by {collection.creator}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                    <div>
                      <p className="text-muted-foreground">フロア価格</p>
                      <p className="font-semibold text-primary">{collection.floorPrice}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">取引量</p>
                      <p className="font-semibold">{collection.volume}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">アイテム</p>
                      <p className="font-semibold">{collection.items.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">所有者</p>
                      <p className="font-semibold">{collection.owners.toLocaleString()}</p>
                    </div>
                  </div>

                  <Button className="w-full" size="sm" asChild>
                    <Link href={`/collection/${collection.id}`}>コレクションを見る</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {sortedCollections.map((collection) => (
              <Card key={collection.id} className="p-4 bg-card/50 backdrop-blur border-border/50">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img
                      src={collection.image || "/placeholder.svg"}
                      alt={collection.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    {collection.verified && <Badge className="absolute -top-1 -right-1 text-xs bg-primary">✓</Badge>}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-lg">{collection.name}</h3>
                        <div
                          className={`text-sm font-medium ${
                            collection.change.startsWith("+") ? "text-green-500" : "text-red-500"
                          }`}
                        >
                          {collection.change}
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-2 line-clamp-1">{collection.description}</p>

                    <div className="flex items-center space-x-2 mb-2">
                      <Avatar className="h-5 w-5">
                        <AvatarImage src={collection.creatorAvatar || "/placeholder.svg"} />
                        <AvatarFallback>{collection.creator[0]}</AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-muted-foreground">by {collection.creator}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6 text-sm">
                        <div>
                          <span className="text-muted-foreground">フロア: </span>
                          <span className="font-semibold text-primary">{collection.floorPrice}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">取引量: </span>
                          <span className="font-semibold">{collection.volume}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">アイテム: </span>
                          <span className="font-semibold">{collection.items.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">所有者: </span>
                          <span className="font-semibold">{collection.owners.toLocaleString()}</span>
                        </div>
                      </div>

                      <Button size="sm" asChild>
                        <Link href={`/collection/${collection.id}`}>詳細</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {sortedCollections.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">検索条件に一致するコレクションが見つかりませんでした。</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
