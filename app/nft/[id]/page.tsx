"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, Share2, Flag, ExternalLink, Clock, TrendingUp, Eye, Users } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

// Mock data - in real app this would come from API/database
const nftData = {
  id: 1,
  title: "Cyber Samurai #001",
  collection: {
    name: "AI Warriors",
    verified: true,
    image: "/placeholder.svg?key=collection",
  },
  image: "/cyberpunk-samurai-digital-art.jpg",
  description:
    "A legendary cyber samurai warrior from the digital realm, enhanced with AI-generated details and neon aesthetics. This unique piece represents the fusion of traditional Japanese culture with futuristic cyberpunk elements.",
  price: "2.5 JCT",
  creator: {
    name: "AIArtist",
    address: "0x1234...5678",
    avatar: "/placeholder.svg?key=creator",
  },
  owner: {
    name: "CryptoCollector",
    address: "0x8765...4321",
    avatar: "/placeholder.svg?key=owner",
  },
  properties: [
    { trait_type: "Background", value: "Neon City", rarity: "15%" },
    { trait_type: "Armor", value: "Cyber Suit", rarity: "8%" },
    { trait_type: "Weapon", value: "Plasma Katana", rarity: "3%" },
    { trait_type: "Eyes", value: "Glowing Blue", rarity: "12%" },
  ],
  stats: {
    views: 1200,
    likes: 234,
    owners: 1,
  },
  history: [
    {
      event: "Sale",
      price: "2.5 JCT",
      from: "AIArtist",
      to: "CryptoCollector",
      date: "2024-01-15",
      txHash: "0xabc123...",
    },
    {
      event: "Mint",
      price: "-",
      from: "-",
      to: "AIArtist",
      date: "2024-01-10",
      txHash: "0xdef456...",
    },
  ],
}

export default function NFTDetailPage({ params }: { params: { id: string } }) {
  const [isLiked, setIsLiked] = useState(false)

  return (
    <div className="min-h-screen">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* NFT Image */}
          <div className="space-y-4">
            <Card className="overflow-hidden">
              <img
                src={nftData.image || "/placeholder.svg"}
                alt={nftData.title}
                className="w-full aspect-square object-cover"
              />
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setIsLiked(!isLiked)} className="flex-1">
                <Heart className={`h-4 w-4 mr-2 ${isLiked ? "fill-current text-red-500" : ""}`} />
                {nftData.stats.likes + (isLiked ? 1 : 0)}
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                シェア
              </Button>
              <Button variant="outline" size="sm">
                <Flag className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* NFT Details */}
          <div className="space-y-6">
            {/* Collection Info */}
            <div className="flex items-center space-x-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={nftData.collection.image || "/placeholder.svg"} />
                <AvatarFallback>AI</AvatarFallback>
              </Avatar>
              <Link href={`/collection/${nftData.collection.name}`} className="text-primary hover:underline">
                {nftData.collection.name}
              </Link>
              {nftData.collection.verified && (
                <Badge variant="secondary" className="text-xs">
                  認証済み
                </Badge>
              )}
            </div>

            {/* Title and Stats */}
            <div>
              <h1 className="text-3xl font-bold mb-2">{nftData.title}</h1>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Eye className="h-4 w-4 mr-1" />
                  {nftData.stats.views} views
                </div>
                <div className="flex items-center">
                  <Heart className="h-4 w-4 mr-1" />
                  {nftData.stats.likes} likes
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  {nftData.stats.owners} owner
                </div>
              </div>
            </div>

            {/* Price and Purchase */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">現在の価格</p>
                  <p className="text-3xl font-bold text-primary">{nftData.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">USD価格</p>
                  <p className="text-lg font-semibold">$125.50</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button className="flex-1" size="lg">
                  今すぐ購入
                </Button>
                <Button variant="outline" size="lg">
                  オファーを出す
                </Button>
              </div>

              <div className="mt-4 p-3 bg-muted/20 rounded-lg">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-2" />
                  セール終了まで: 2日 14時間 32分
                </div>
              </div>
            </Card>

            {/* Creator and Owner Info */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4">
                <p className="text-sm text-muted-foreground mb-2">作成者</p>
                <div className="flex items-center space-x-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={nftData.creator.avatar || "/placeholder.svg"} />
                    <AvatarFallback>AI</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{nftData.creator.name}</p>
                    <p className="text-xs text-muted-foreground">{nftData.creator.address}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <p className="text-sm text-muted-foreground mb-2">所有者</p>
                <div className="flex items-center space-x-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={nftData.owner.avatar || "/placeholder.svg"} />
                    <AvatarFallback>CC</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{nftData.owner.name}</p>
                    <p className="text-xs text-muted-foreground">{nftData.owner.address}</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="description">説明</TabsTrigger>
            <TabsTrigger value="properties">プロパティ</TabsTrigger>
            <TabsTrigger value="history">取引履歴</TabsTrigger>
            <TabsTrigger value="activity">アクティビティ</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">説明</h3>
              <p className="text-muted-foreground leading-relaxed">{nftData.description}</p>

              <div className="mt-6 pt-6 border-t border-border">
                <h4 className="font-semibold mb-3">詳細情報</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">コントラクトアドレス:</span>
                    <div className="flex items-center mt-1">
                      <span className="font-mono">0x1234...5678</span>
                      <Button variant="ghost" size="sm" className="ml-2 p-1">
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">トークンID:</span>
                    <p className="font-mono mt-1">1</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">トークン規格:</span>
                    <p className="mt-1">ERC-721</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">ブロックチェーン:</span>
                    <p className="mt-1">Janction Network</p>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="properties" className="mt-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {nftData.properties.map((property, index) => (
                <Card key={index} className="p-4 text-center">
                  <p className="text-sm text-muted-foreground mb-1">{property.trait_type}</p>
                  <p className="font-semibold mb-2">{property.value}</p>
                  <Badge variant="outline" className="text-xs">
                    {property.rarity}
                  </Badge>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="history" className="mt-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">取引履歴</h3>
              <div className="space-y-4">
                {nftData.history.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-muted/20 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        <span className="font-medium">{item.event}</span>
                      </div>
                      {item.price !== "-" && <span className="text-primary font-semibold">{item.price}</span>}
                    </div>
                    <div className="text-right text-sm text-muted-foreground">
                      <p>
                        {item.from} → {item.to}
                      </p>
                      <p>{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="mt-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">最近のアクティビティ</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-muted/20 rounded-lg">
                  <Heart className="h-4 w-4 text-red-500" />
                  <span className="text-sm">CryptoFan がこのNFTをお気に入りに追加しました</span>
                  <span className="text-xs text-muted-foreground ml-auto">2時間前</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-muted/20 rounded-lg">
                  <Eye className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">NFTCollector がこのNFTを閲覧しました</span>
                  <span className="text-xs text-muted-foreground ml-auto">5時間前</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-muted/20 rounded-lg">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-sm">価格が 2.0 JCT から 2.5 JCT に更新されました</span>
                  <span className="text-xs text-muted-foreground ml-auto">1日前</span>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Related NFTs */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">同じコレクションの他のNFT</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="overflow-hidden nft-card-hover bg-card/50 backdrop-blur border-border/50">
                <img
                  src={`/ceholder-svg-key-related.jpg?key=related${i}`}
                  alt={`Related NFT ${i}`}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold mb-2">Cyber Samurai #{i + 1}</h3>
                  <p className="text-primary font-bold">2.{i} JCT</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
