'use client'

import { ShoppingCart, Search, Menu, X, Home, LogOut, User } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth-context'
import { useCart } from '@/lib/cart-context'
import { useRouter } from 'next/navigation'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, signOut, isAuthenticated } = useAuth()
  const { cartCount } = useCart()
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
            <Home className="w-6 h-6 text-secondary" />
            <span>HomeTech</span>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search appliances..."
                className="w-full px-4 py-2 bg-input border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <Search className="absolute right-3 top-2.5 w-5 h-5 text-muted-foreground" />
            </div>
          </div>

          {/* Navigation Links - Desktop */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-secondary transition-colors">
              Home
            </Link>
            <Link href="/products" className="text-sm font-medium hover:text-secondary transition-colors">
              Products
            </Link>
            <Link href="/emi-calculator" className="text-sm font-medium hover:text-secondary transition-colors">
              EMI Calculator
            </Link>
            <Link href="/sellers" className="text-sm font-medium hover:text-secondary transition-colors">
              Sellers
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 lg:gap-4">
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-secondary text-white text-xs rounded-full flex items-center justify-center font-bold">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </Button>
            </Link>

            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-2">
                <Link href="/dashboard">
                  <Button variant="outline" size="sm" className="bg-transparent flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {user?.email?.split('@')[0]}
                  </Button>
                </Link>
                <Button
                  onClick={handleSignOut}
                  variant="outline"
                  size="sm"
                  className="bg-transparent flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <Link href="/auth">
                <Button variant="outline" size="sm" className="hidden sm:inline-flex bg-transparent">
                  Sign In
                </Button>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 hover:bg-secondary/10 rounded-lg transition-colors"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-3">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search..."
              className="w-full px-4 py-2 bg-input border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
            />
            <Search className="absolute right-3 top-2.5 w-5 h-5 text-muted-foreground" />
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="lg:hidden mt-4 pb-4 border-t border-border pt-4 flex flex-col gap-3">
            <Link href="/" className="block text-sm font-medium hover:text-secondary transition-colors">
              Home
            </Link>
            <Link href="/products" className="block text-sm font-medium hover:text-secondary transition-colors">
              Products
            </Link>
            <Link href="/emi-calculator" className="block text-sm font-medium hover:text-secondary transition-colors">
              EMI Calculator
            </Link>
            <Link href="/sellers" className="block text-sm font-medium hover:text-secondary transition-colors">
              Sellers
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
