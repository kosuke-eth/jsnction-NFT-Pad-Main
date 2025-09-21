"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Settings, Copy, ExternalLink, Heart, Eye, TrendingUp, Wallet, Edit, Share2, Grid3X3, List } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

// Mock user data
const userData = {
  name: "CryptoArtist",
  username: "@cryptoartist",
  address: "0x1234567890abcdef1234567890abcdef12345678",
  avatar: "/placeholder.svg?key=profile",
  banner: "/placeholder.svg?key=banner",
  bio: "デジタルアーティスト | AI NFTクリエイター | Web3エンスージアスト",
  website: "https://cryptoartist.com",
  twitter: "@cryptoartist",
  discord: "CryptoArtist#1234",
  joinDate: "2024年1月",
  stats: {
    created: 45,
    owned: 23,
    collections: 8,
  },
}

const ownedNFTs = [
  {
    id: 1,
    title: "Cyber Samurai #001",
    collection: "AI Warriors",
    image: "/cyberpunk-samurai-digital-art.jpg",
    price: "2.5 JCT",
    likes: 234,
    views: 1200,
  },
  {
    id: 2,
    title: "Digital Sakura",
    collection: "Nature AI",
    image: "/digital-cherry-blossom-art.jpg",
    price: "1.8 JCT",
    likes: 189,
    views: 890,
  },
  {
    id: 3,
    title: "Neon Tokyo #042",
    collection: "City Dreams",
    image: "/neon-tokyo-cityscape-art.jpg",
    price: "3.2 JCT",
    likes: 456,
    views: 2100,
  },
]

const createdNFTs = [
  {
    id: 4,
    title: "Quantum Robot",
    collection: "Tech Genesis",
    image: "/quantum-robot-futuristic-art.jpg",
    price: "4.1 JCT",
    likes: 321,
    views: 1500,
  },
  {
    id: 5,
    title: "Mystic Dragon #007",
    collection: "Fantasy Realm",
    image: "/mystic-dragon-fantasy-art.jpg",
    price: "5.0 JCT",
    likes: 567,
    views: 2800,
  },
]

const collections = [
  {
    id: 1,
    name: "AI Warriors",
    description: "サイバーパンクな戦士たちのコレクション",
    items: 10,
    floorPrice: "2.0 JCT",
    volume: "25.5 JCT",
    image: "/cyberpunk-samurai-digital-art.jpg",
  },
  {
    id: 2,
    name: "Tech Genesis",
    description: "未来的なロボットとAIのコレクション",
    items: 15,
    floorPrice: "3.5 JCT",
    volume: "52.5 JCT",
    image: "/quantum-robot-futuristic-art.jpg",
  },
]

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const copyAddress = () => {
    navigator.clipboard.writeText(userData.address)
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="relative mb-8">
          {/* Banner */}
          <div className="h-48 md:h-64 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg overflow-hidden">
            <img
              src={userData.banner || "/placeholder.svg"}
              alt="Profile Banner"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Profile Info */}
          <div className="relative -mt-16 px-6">
            <div className="flex flex-col md:flex-row items-start md:items-end space-y-4 md:space-y-0 md:space-x-6">
              <Avatar className="h-32 w-32 border-4 border-background">
                <AvatarImage src={userData.avatar || "/placeholder.svg"} />
                <AvatarFallback className="text-2xl">CA</AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h1 className="text-3xl font-bold">{userData.name}</h1>
                    <p className="text-muted-foreground">{userData.username}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <span className="text-sm font-mono bg-muted px-2 py-1 rounded">
                        {userData.address.slice(0, 6)}...{userData.address.slice(-4)}
                      </span>
                      <Button variant="ghost" size="sm" onClick={copyAddress}>
                        <Copy className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex space-x-2 mt-4 md:mt-0">
                    <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
                      <Edit className="h-4 w-4 mr-2" />
                      プロフィール編集
                    </Button>
                    <Button variant="outline">
                      <Share2 className="h-4 w-4 mr-2" />
                      シェア
                    </Button>
                    <Button variant="outline">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <p className="text-muted-foreground mt-4 max-w-2xl">{userData.bio}</p>

                <div className="flex items-center space-x-6 mt-4 text-sm">
                  <div>
                    <span className="font-semibold">{userData.stats.created}</span>
                    <span className="text-muted-foreground ml-1">作成済み</span>
                  </div>
                  <div>
                    <span className="font-semibold">{userData.stats.owned}</span>
                    <span className="text-muted-foreground ml-1">所有中</span>
                  </div>
                  <div>
                    <span className="font-semibold">{userData.stats.collections}</span>
                    <span className="text-muted-foreground ml-1">コレクション</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Edit Profile Modal */}
        {isEditing && (
          <Card className="p-6 mb-8">
            <h3 className="text-xl font-semibold mb-4">プロフィール編集</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="display-name">表示名</Label>
                <Input id="display-name" defaultValue={userData.name} />
              </div>
              <div>
                <Label htmlFor="username">ユーザー名</Label>
                <Input id="username" defaultValue={userData.username} />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="bio">自己紹介</Label>
                <Textarea id="bio" defaultValue={userData.bio} />
              </div>
              <div>
                <Label htmlFor="website">ウェブサイト</Label>
                <Input id="website" defaultValue={userData.website} />
              </div>
              <div>
                <Label htmlFor="twitter">Twitter</Label>
                <Input id="twitter" defaultValue={userData.twitter} />
              </div>
            </div>
            <div className="flex justify-end space-x-2 mt-6">
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                キャンセル
              </Button>
              <Button onClick={() => setIsEditing(false)}>保存</Button>
            </div>
          </Card>
        )}

        {/* Profile Tabs */}
        <Tabs defaultValue="owned" className="w-full">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <TabsList className="grid w-full md:w-auto grid-cols-4">
              <TabsTrigger value="owned">所有中</TabsTrigger>
              <TabsTrigger value="created">作成済み</TabsTrigger>
              <TabsTrigger value="collections">コレクション</TabsTrigger>
              <TabsTrigger value="activity">アクティビティ</TabsTrigger>
            </TabsList>

            <div className="flex items-center space-x-2 mt-4 md:mt-0">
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
          </div>

          <TabsContent value="owned">
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {ownedNFTs.map((nft) => (
                  <Card
                    key={nft.id}
                    className="overflow-hidden nft-card-hover bg-card/50 backdrop-blur border-border/50"
                  >
                    <div className="relative">
                      <img src={nft.image || "/placeholder.svg"} alt={nft.title} className="w-full h-64 object-cover" />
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
                          売却
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {ownedNFTs.map((nft) => (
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
                                売却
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
          </TabsContent>

          <TabsContent value="created">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {createdNFTs.map((nft) => (
                <Card key={nft.id} className="overflow-hidden nft-card-hover bg-card/50 backdrop-blur border-border/50">
                  <div className="relative">
                    <img src={nft.image || "/placeholder.svg"} alt={nft.title} className="w-full h-64 object-cover" />
                    <Badge className="absolute top-3 left-3 bg-accent">作成者</Badge>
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

                    <Button className="w-full" size="sm" asChild>
                      <Link href={`/nft/${nft.id}`}>詳細を見る</Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="collections">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {collections.map((collection) => (
                <Card
                  key={collection.id}
                  className="overflow-hidden nft-card-hover bg-card/50 backdrop-blur border-border/50"
                >
                  <img
                    src={collection.image || "/placeholder.svg"}
                    alt={collection.name}
                    className="w-full h-48 object-cover"
                  />

                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{collection.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{collection.description}</p>

                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">アイテム</p>
                        <p className="font-semibold">{collection.items}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">フロア価格</p>
                        <p className="font-semibold text-primary">{collection.floorPrice}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">取引量</p>
                        <p className="font-semibold">{collection.volume}</p>
                      </div>
                    </div>

                    <Button className="w-full mt-4" size="sm">
                      コレクションを見る
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="activity">
            <div className="space-y-4">
              <Card className="p-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/20">
                    <TrendingUp className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Cyber Samurai #001 を 2.5 JCT で購入しました</p>
                    <p className="text-sm text-muted-foreground">2時間前</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-accent/20">
                    <Wallet className="h-5 w-5 text-accent" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Quantum Robot を作成しました</p>
                    <p className="text-sm text-muted-foreground">1日前</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-chart-3/20">
                    <Heart className="h-5 w-5 text-chart-3" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Digital Sakura をお気に入りに追加しました</p>
                    <p className="text-sm text-muted-foreground">3日前</p>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  )
}
