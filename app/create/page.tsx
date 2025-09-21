"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sparkles, Upload, Eye, Layers, ImageIcon } from "lucide-react"
import { useState } from "react"

export default function CreatePage() {
  const [prompt, setPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImages, setGeneratedImages] = useState<string[]>([])
  const [sourceImages, setSourceImages] = useState<string[]>([])
  const [batchCount, setBatchCount] = useState(4)
  const [selectedCollection, setSelectedCollection] = useState("")

  const mockCollections = [
    { id: "1", name: "Cyber Warriors", items: 150 },
    { id: "2", name: "Digital Dreams", items: 89 },
    { id: "3", name: "Neon Nights", items: 234 },
  ]

  const handleGenerate = async () => {
    setIsGenerating(true)
    // Simulate AI generation with multiple images
    setTimeout(() => {
      const mockImages = [
        "/cyberpunk-samurai-digital-art.jpg",
        "/digital-cherry-blossom-art.jpg",
        "/mystic-dragon-fantasy-art.jpg",
        "/space-explorer-astronaut-art.jpg",
      ]
      setGeneratedImages(mockImages.slice(0, batchCount))
      setIsGenerating(false)
    }, 3000)
  }

  const handleSourceImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      const newImages = Array.from(files).map((file) => URL.createObjectURL(file))
      setSourceImages([...sourceImages, ...newImages])
    }
  }

  const removeSourceImage = (index: number) => {
    setSourceImages(sourceImages.filter((_, i) => i !== index))
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            <span className="bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">NFT作成</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            AIで生成、ファイルアップロード、またはコレクション作成でNFTを作成しましょう
          </p>
        </div>

        {/* Creation Method Selection */}
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="ai" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="ai" className="flex items-center space-x-2">
                <Sparkles className="h-4 w-4" />
                <span>AIで生成</span>
              </TabsTrigger>
              <TabsTrigger value="upload" className="flex items-center space-x-2">
                <Upload className="h-4 w-4" />
                <span>アップロード</span>
              </TabsTrigger>
              <TabsTrigger value="collection" className="flex items-center space-x-2">
                <Layers className="h-4 w-4" />
                <span>コレクション作成</span>
              </TabsTrigger>
            </TabsList>

            {/* AI Generation Tab */}
            <TabsContent value="ai" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Input Section */}
                <Card className="p-6 bg-white border-gray-200">
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">AI生成設定</h3>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-gray-700 mb-2 block">参考画像（オプション）</Label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 mb-4">
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={handleSourceImageUpload}
                          className="hidden"
                          id="source-images"
                        />
                        <label htmlFor="source-images" className="cursor-pointer flex flex-col items-center">
                          <ImageIcon className="h-8 w-8 text-gray-400 mb-2" />
                          <span className="text-sm text-gray-600">参考画像をアップロード</span>
                        </label>
                      </div>

                      {sourceImages.length > 0 && (
                        <div className="grid grid-cols-3 gap-2 mb-4">
                          {sourceImages.map((image, index) => (
                            <div key={index} className="relative">
                              <img
                                src={image || "/placeholder.svg"}
                                alt={`Source ${index + 1}`}
                                className="w-full h-20 object-cover rounded"
                              />
                              <Button
                                onClick={() => removeSourceImage(index)}
                                variant="ghost"
                                size="sm"
                                className="absolute -top-2 -right-2 h-6 w-6 p-0 bg-red-500 text-white rounded-full hover:bg-red-600"
                              >
                                ×
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="prompt" className="text-gray-700">
                        画像の説明
                      </Label>
                      <Textarea
                        id="prompt"
                        placeholder="例: A cool robot character with neon lights in a cyberpunk city"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        className="min-h-24 border-gray-200 focus:ring-purple-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="style" className="text-gray-700">
                          アートスタイル
                        </Label>
                        <Select>
                          <SelectTrigger className="border-gray-200">
                            <SelectValue placeholder="スタイルを選択" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="realistic">リアリスティック</SelectItem>
                            <SelectItem value="anime">アニメ</SelectItem>
                            <SelectItem value="cyberpunk">サイバーパンク</SelectItem>
                            <SelectItem value="fantasy">ファンタジー</SelectItem>
                            <SelectItem value="abstract">抽象的</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="resolution" className="text-gray-700">
                          解像度
                        </Label>
                        <Select>
                          <SelectTrigger className="border-gray-200">
                            <SelectValue placeholder="解像度を選択" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="512x512">512x512</SelectItem>
                            <SelectItem value="1024x1024">1024x1024</SelectItem>
                            <SelectItem value="1024x1536">1024x1536</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="batch-count" className="text-gray-700">
                        生成枚数
                      </Label>
                      <Select
                        value={batchCount.toString()}
                        onValueChange={(value) => setBatchCount(Number.parseInt(value))}
                      >
                        <SelectTrigger className="border-gray-200">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1枚</SelectItem>
                          <SelectItem value="2">2枚</SelectItem>
                          <SelectItem value="4">4枚</SelectItem>
                          <SelectItem value="6">6枚</SelectItem>
                          <SelectItem value="8">8枚</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="collection-select" className="text-gray-700">
                        コレクション選択
                      </Label>
                      <Select value={selectedCollection} onValueChange={setSelectedCollection}>
                        <SelectTrigger className="border-gray-200">
                          <SelectValue placeholder="コレクションを選択（オプション）" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">単体NFTとして作成</SelectItem>
                          {mockCollections.map((collection) => (
                            <SelectItem key={collection.id} value={collection.id}>
                              {collection.name} ({collection.items}点)
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <Button
                      onClick={handleGenerate}
                      disabled={!prompt || isGenerating}
                      className="w-full bg-purple-600 hover:bg-purple-700"
                      size="lg"
                    >
                      {isGenerating ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                          生成中...
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 mr-2" />
                          画像を生成
                        </>
                      )}
                    </Button>
                  </div>
                </Card>

                {/* Preview Section */}
                <Card className="p-6 bg-white border-gray-200">
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">生成結果</h3>
                  {generatedImages.length > 0 ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        {generatedImages.map((image, index) => (
                          <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                            <img
                              src={image || "/placeholder.svg"}
                              alt={`Generated NFT ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>

                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="nft-name" className="text-gray-700">
                            NFT名
                          </Label>
                          <Input id="nft-name" placeholder="NFTの名前を入力" className="border-gray-200" />
                        </div>
                        <div>
                          <Label htmlFor="nft-description" className="text-gray-700">
                            説明
                          </Label>
                          <Textarea id="nft-description" placeholder="NFTの説明を入力" className="border-gray-200" />
                        </div>
                        <Button className="w-full bg-purple-600 hover:bg-purple-700" size="lg">
                          NFTをミント ({generatedImages.length}枚)
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <Eye className="h-12 w-12 mx-auto mb-2 opacity-50" />
                        <p>生成された画像がここに表示されます</p>
                      </div>
                    </div>
                  )}
                </Card>
              </div>
            </TabsContent>

            {/* Upload Tab */}
            <TabsContent value="upload" className="space-y-8">
              <Card className="p-8 bg-white border-gray-200">
                <div className="text-center">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 mb-6">
                    <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-lg font-semibold mb-2 text-gray-900">ファイルをアップロード</h3>
                    <p className="text-gray-600 mb-4">
                      JPG, PNG, GIF, SVG, MP4, WEBM, MP3, WAV, OGG, GLB, GLTF (最大100MB)
                    </p>
                    <Button className="bg-purple-600 hover:bg-purple-700">ファイルを選択</Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="upload-name" className="text-gray-700">
                        NFT名
                      </Label>
                      <Input id="upload-name" placeholder="NFTの名前を入力" className="border-gray-200" />
                    </div>
                    <div>
                      <Label htmlFor="upload-collection" className="text-gray-700">
                        コレクション
                      </Label>
                      <Select>
                        <SelectTrigger className="border-gray-200">
                          <SelectValue placeholder="コレクションを選択（オプション）" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">単体NFTとして作成</SelectItem>
                          {mockCollections.map((collection) => (
                            <SelectItem key={collection.id} value={collection.id}>
                              {collection.name} ({collection.items}点)
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="mt-4">
                    <Label htmlFor="upload-description" className="text-gray-700">
                      説明
                    </Label>
                    <Textarea id="upload-description" placeholder="NFTの説明を入力" className="border-gray-200" />
                  </div>

                  <Button className="mt-6 bg-purple-600 hover:bg-purple-700" size="lg">
                    NFTを作成
                  </Button>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="collection" className="space-y-8">
              {/* Collection Basic Info */}
              <Card className="p-6 bg-white border-gray-200">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">新しいコレクション作成</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="collection-name" className="text-gray-700">
                      コレクション名
                    </Label>
                    <Input id="collection-name" placeholder="例: Robot Warriors" className="border-gray-200" />
                  </div>
                  <div>
                    <Label htmlFor="collection-symbol" className="text-gray-700">
                      シンボル
                    </Label>
                    <Input id="collection-symbol" placeholder="例: RW" className="border-gray-200" />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="collection-description" className="text-gray-700">
                      説明
                    </Label>
                    <Textarea
                      id="collection-description"
                      placeholder="コレクションの説明を入力"
                      className="border-gray-200"
                    />
                  </div>
                  <div>
                    <Label htmlFor="collection-category" className="text-gray-700">
                      カテゴリー
                    </Label>
                    <Select>
                      <SelectTrigger className="border-gray-200">
                        <SelectValue placeholder="カテゴリーを選択" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="art">アート</SelectItem>
                        <SelectItem value="gaming">ゲーミング</SelectItem>
                        <SelectItem value="music">音楽</SelectItem>
                        <SelectItem value="photography">写真</SelectItem>
                        <SelectItem value="sports">スポーツ</SelectItem>
                        <SelectItem value="utility">ユーティリティ</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="royalty-fee" className="text-gray-700">
                      ロイヤリティ手数料 (%)
                    </Label>
                    <Input
                      id="royalty-fee"
                      type="number"
                      step="0.1"
                      max="10"
                      placeholder="2.5"
                      className="border-gray-200"
                    />
                  </div>
                </div>
              </Card>

              {/* Collection Image */}
              <Card className="p-6 bg-white border-gray-200">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">コレクション画像</h3>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <h4 className="text-lg font-medium mb-2 text-gray-900">コレクションのカバー画像</h4>
                  <p className="text-gray-600 mb-4">推奨サイズ: 400x400px (JPG, PNG, GIF)</p>
                  <Button className="bg-purple-600 hover:bg-purple-700">画像をアップロード</Button>
                </div>
              </Card>

              {/* Create Collection Button */}
              <Card className="p-6 bg-white border-gray-200">
                <Button className="w-full bg-purple-600 hover:bg-purple-700" size="lg">
                  <Layers className="h-4 w-4 mr-2" />
                  コレクションを作成
                </Button>
                <p className="text-sm text-gray-600 text-center mt-4">コレクション作成後、個別のNFTを追加できます</p>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  )
}
