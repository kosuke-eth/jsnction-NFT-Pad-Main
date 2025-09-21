"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Heart, Eye, Filter, Grid3X3, List, Search } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

const nftItems = [
  {
    id: 1,
    title: "Cyber Samurai #001",
    collection: "AI Warriors",
    price: "2.5 JCT",
    image: "/cyberpunk-samurai-digital-art.jpg",
    likes: 234,
    views: 1200,
    isNew: true,
    category: "Art",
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
    category: "Photography",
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
    category: "Art",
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
    category: "3D",
  },
  {
    id: 5,
    title: "Mystic Dragon #007",
    collection: "Fantasy Realm",
    price: "5.0 JCT",
    image: "/mystic-dragon-fantasy-art.jpg",
    likes: 567,
    views: 2800,
    isNew: true,
    category: "Art",
  },
  {
    id: 6,
    title: "Space Explorer",
    collection: "Cosmic Journey",
    price: "2.9 JCT",
    image: "/space-explorer-astronaut-art.jpg",
    likes: 298,
    views: 1600,
    isNew: false,
    category: "3D",
  },
]

export default function MarketplacePage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [priceRange, setPriceRange] = useState("all")
  const [showFilters, setShowFilters] = useState(false)

  return (
    <div className="min-h-screen">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">NFTマーケットプレース</h1>
          <p className="text-muted-foreground text-lg">AI生成されたユニークなデジタルアートを発見し、購入しましょう</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="NFTを検索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Sort */}
            <Select defaultValue="newest">
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="並び替え" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">新着順</SelectItem>
                <SelectItem value="price-low">価格: 安い順</SelectItem>
                <SelectItem value="price-high">価格: 高い順</SelectItem>
                <SelectItem value="popular">人気順</SelectItem>
              </SelectContent>
            </Select>

            {/* View Mode */}
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            {/* Filter Toggle */}
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="lg:hidden">
              <Filter className="h-4 w-4 mr-2" />
              フィルター
            </Button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className={`lg:w-64 space-y-6 ${showFilters ? "block" : "hidden lg:block"}`}>
            <Card className="p-4">
              <h3 className="font-semibold mb-4">カテゴリー</h3>
              <div className="space-y-2">
                {["all", "Art", "Photography", "3D", "Music", "Video"].map((category) => (
                  <div key={category} className="flex items-center space-x-2">
                    <Checkbox
                      id={category}
                      checked={selectedCategory === category}
                      onCheckedChange={() => setSelectedCategory(category)}
                    />
                    <label htmlFor={category} className="text-sm cursor-pointer">
                      {category === "all" ? "すべて" : category}
                    </label>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold mb-4">価格帯</h3>
              <div className="space-y-2">
                {[
                  { value: "all", label: "すべて" },
                  { value: "0-1", label: "0 - 1 JCT" },
                  { value: "1-5", label: "1 - 5 JCT" },
                  { value: "5-10", label: "5 - 10 JCT" },
                  { value: "10+", label: "10 JCT以上" },
                ].map((range) => (
                  <div key={range.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={range.value}
                      checked={priceRange === range.value}
                      onCheckedChange={() => setPriceRange(range.value)}
                    />
                    <label htmlFor={range.value} className="text-sm cursor-pointer">
                      {range.label}
                    </label>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold mb-4">ステータス</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="new" />
                  <label htmlFor="new" className="text-sm cursor-pointer">
                    新着
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="auction" />
                  <label htmlFor="auction" className="text-sm cursor-pointer">
                    オークション中
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="buy-now" />
                  <label htmlFor="buy-now" className="text-sm cursor-pointer">
                    即購入可能
                  </label>
                </div>
              </div>
            </Card>
          </aside>

          {/* NFT Grid/List */}
          <div className="flex-1">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-muted-foreground">{nftItems.length}件のNFTが見つかりました</p>
            </div>

            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {nftItems.map((nft) => (
                  <Card
                    key={nft.id}
                    className="overflow-hidden nft-card-hover bg-card/50 backdrop-blur border-border/50"
                  >
                    <div className="relative">
                      <img src={nft.image || "/placeholder.svg"} alt={nft.title} className="w-full h-64 object-cover" />
                      {nft.isNew && <Badge className="absolute top-3 left-3 bg-primary">NEW</Badge>}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute top-3 right-3 bg-background/80 backdrop-blur"
                      >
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

                      <div className="flex gap-2">
                        <Button className="flex-1" size="sm" asChild>
                          <Link href={`/nft/${nft.id}`}>詳細を見る</Link>
                        </Button>
                        <Button variant="outline" size="sm">
                          購入
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {nftItems.map((nft) => (
                  <Card key={nft.id} className="p-4 bg-card/50 backdrop-blur border-border/50">
                    <div className="flex items-center space-x-4">
                      <img
                        src={nft.image || "/placeholder.svg"}
                        alt={nft.title}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="text-xs text-muted-foreground">{nft.collection}</p>
                            <h3 className="font-semibold text-lg">{nft.title}</h3>
                          </div>
                          {nft.isNew && <Badge className="bg-primary">NEW</Badge>}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-primary">{nft.price}</span>
                          <div className="flex items-center space-x-4">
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
                            <div className="flex gap-2">
                              <Button size="sm" asChild>
                                <Link href={`/nft/${nft.id}`}>詳細</Link>
                              </Button>
                              <Button variant="outline" size="sm">
                                購入
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {/* Pagination */}
            <div className="flex justify-center mt-8">
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" disabled>
                  前へ
                </Button>
                <Button variant="default" size="sm">
                  1
                </Button>
                <Button variant="outline" size="sm">
                  2
                </Button>
                <Button variant="outline" size="sm">
                  3
                </Button>
                <Button variant="outline" size="sm">
                  次へ
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
