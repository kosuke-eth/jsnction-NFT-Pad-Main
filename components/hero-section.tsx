import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles, Zap, Palette, TrendingUp } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-50" />

      {/* Gradient Orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
            <span className="gradient-text">AI駆動の</span>
            <br />
            <span className="text-foreground">NFTマーケットプレース</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto leading-relaxed">
            テキストからユニークな画像を生成し、単一作品からジェネラティブコレクションまで、あらゆるNFTを簡単に創造
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button asChild size="lg" className="text-lg px-8 py-6">
              <Link href="/create">
                <Sparkles className="mr-2 h-5 w-5" />
                AI NFT作成を開始
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
              <Link href="/marketplace">マーケットプレースを探索</Link>
            </Button>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="p-6 bg-card/50 backdrop-blur border-border/50 hover:bg-card/70 transition-all duration-300">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/20 mb-4 mx-auto">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">AI画像生成</h3>
              <p className="text-muted-foreground text-sm">テキストプロンプトから瞬時にユニークなNFTアートを生成</p>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur border-border/50 hover:bg-card/70 transition-all duration-300">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-accent/20 mb-4 mx-auto">
                <Palette className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">ジェネラティブコレクション</h3>
              <p className="text-muted-foreground text-sm">複数の特性を組み合わせて大規模なNFTコレクションを一括生成</p>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur border-border/50 hover:bg-card/70 transition-all duration-300">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-chart-3/20 mb-4 mx-auto">
                <TrendingUp className="h-6 w-6 text-chart-3" />
              </div>
              <h3 className="text-lg font-semibold mb-2">標準マーケット機能</h3>
              <p className="text-muted-foreground text-sm">OpenSeaと同等の売買、コレクション管理、プロフィール機能</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
