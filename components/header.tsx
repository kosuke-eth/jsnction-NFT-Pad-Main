"use client"

import { Button } from "@/components/ui/button"
import { Search, Wallet, User, Menu } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <img src="/janction-castle-logo.jpeg" alt="Janction NFT Market" className="h-12 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/marketplace"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              マーケットプレース
            </Link>
            <Link href="/create" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              NFT作成
            </Link>
            <Link
              href="/collections"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              コレクション
            </Link>
            <Link href="/profile" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              マイページ
            </Link>
          </nav>

          {/* Search and Actions */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="NFTを検索..."
                  className="pl-10 pr-4 py-2 w-64 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="hidden md:flex items-center space-x-2 bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
            >
              <Wallet className="h-4 w-4" />
              <span>ウォレット接続</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="hidden md:flex text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              <User className="h-4 w-4" />
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <Link
                href="/marketplace"
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                マーケットプレース
              </Link>
              <Link href="/create" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                NFT作成
              </Link>
              <Link
                href="/collections"
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                コレクション
              </Link>
              <Link href="/profile" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                マイページ
              </Link>
              <div className="pt-4 border-t border-gray-200">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                >
                  <Wallet className="h-4 w-4 mr-2" />
                  ウォレット接続
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
