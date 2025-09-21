import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Twitter, Github, Diamond as Discord, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/20 border-t border-border/40">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img src="/janction-text-logo.jpeg" alt="Janction NFT Pad" className="h-8 w-auto" />
            </div>
            <p className="text-muted-foreground text-sm">
              AI駆動のNFTマーケットプレースで、誰もが簡単にデジタルアートを創造・取引できます。
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="sm">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Discord className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Github className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Marketplace */}
          <div className="space-y-4">
            <h3 className="font-semibold">マーケットプレース</h3>
            <div className="space-y-2 text-sm">
              <Link href="/marketplace" className="block text-muted-foreground hover:text-foreground transition-colors">
                すべてのNFT
              </Link>
              <Link href="/collections" className="block text-muted-foreground hover:text-foreground transition-colors">
                コレクション
              </Link>
              <Link href="/trending" className="block text-muted-foreground hover:text-foreground transition-colors">
                トレンド
              </Link>
              <Link href="/new" className="block text-muted-foreground hover:text-foreground transition-colors">
                新着
              </Link>
            </div>
          </div>

          {/* Create */}
          <div className="space-y-4">
            <h3 className="font-semibold">作成</h3>
            <div className="space-y-2 text-sm">
              <Link href="/create" className="block text-muted-foreground hover:text-foreground transition-colors">
                NFT作成
              </Link>
              <Link href="/create/ai" className="block text-muted-foreground hover:text-foreground transition-colors">
                AI生成
              </Link>
              <Link
                href="/create/collection"
                className="block text-muted-foreground hover:text-foreground transition-colors"
              >
                コレクション作成
              </Link>
              <Link href="/upload" className="block text-muted-foreground hover:text-foreground transition-colors">
                ファイルアップロード
              </Link>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-semibold">サポート</h3>
            <div className="space-y-2 text-sm">
              <Link href="/help" className="block text-muted-foreground hover:text-foreground transition-colors">
                ヘルプセンター
              </Link>
              <Link href="/docs" className="block text-muted-foreground hover:text-foreground transition-colors">
                ドキュメント
              </Link>
              <Link href="/contact" className="block text-muted-foreground hover:text-foreground transition-colors">
                お問い合わせ
              </Link>
              <Link href="/terms" className="block text-muted-foreground hover:text-foreground transition-colors">
                利用規約
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border/40 mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Janction NFT Pad. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
