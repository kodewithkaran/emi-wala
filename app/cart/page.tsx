'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Trash2, ArrowLeft, Package, Shield, Truck } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useCart } from '@/lib/cart-context'
import { useAuth } from '@/lib/auth-context'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, updateEMI, cartTotal, clearCart } = useCart()
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  const subtotal = cartTotal
  const discount = subtotal * 0.1
  const tax = Math.round(subtotal * 0.05)
  const total = subtotal - discount + tax

  const handleCheckout = () => {
    if (!isAuthenticated) {
      router.push('/auth')
      return
    }
    router.push('/checkout')
  }

  const removeItem = (productId: string) => {
    removeFromCart(productId)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <span>/</span>
          <span className="text-foreground">Shopping Cart</span>
        </div>

        <h1 className="text-3xl font-bold text-foreground mb-8">Shopping Cart</h1>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-card border border-border rounded-2xl p-4 flex gap-4 items-start hover:shadow-md transition-shadow"
                  >
                    {/* Product Image */}
                    <div className="w-24 h-24 bg-muted rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden relative">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.productName}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-foreground line-clamp-2 mb-2">{item.productName}</h3>
                      <p className="text-2xl font-bold text-secondary mb-3">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </p>

                      {/* EMI Info */}
                      <p className="text-sm text-muted-foreground mb-3">
                        ₹{Math.round((item.price * item.quantity) / item.emiTenure).toLocaleString()} × {item.emiTenure} months
                      </p>

                      {/* Quantity Control */}
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-muted-foreground">Quantity:</span>
                        <div className="flex items-center border border-border rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="px-3 py-1 hover:bg-muted transition-colors"
                          >
                            −
                          </button>
                          <span className="px-4 py-1 border-l border-r border-border">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="px-3 py-1 hover:bg-muted transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeItem(item.productId)}
                      className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition-colors flex-shrink-0"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Continue Shopping */}
            <Link href="/products">
              <Button
                variant="outline"
                className="mt-6 border-border hover:bg-secondary/10 rounded-lg w-full bg-transparent"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Continue Shopping
              </Button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-card border border-border rounded-2xl">
            <Package className="w-16 h-16 text-muted-foreground mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">Add some premium appliances to get started!</p>
            <Link href="/products">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white rounded-lg">
                Shop Now
              </Button>
            </Link>
          </div>
        )}

        {/* Order Summary */}
        <div className="mt-8">
          <Card className="border-border p-6 sticky top-24">
            <h3 className="text-xl font-bold text-foreground mb-4">Order Summary</h3>

            <div className="space-y-3 mb-4 pb-4 border-b border-border">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium text-foreground">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Discount (10%)</span>
                <span className="font-medium text-secondary">-₹{Math.round(discount).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax (5%)</span>
                <span className="font-medium text-foreground">₹{Math.round(tax).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
            </div>

            <div className="flex justify-between mb-6">
              <span className="font-bold text-foreground">Total</span>
              <span className="text-2xl font-bold text-secondary">
                ₹{Math.round(total).toLocaleString('en-IN')}
              </span>
            </div>

            <Button 
              onClick={handleCheckout}
              size="lg" 
              className="w-full bg-secondary hover:bg-secondary/90 text-white rounded-lg"
            >
              Proceed to Checkout
            </Button>

            <div className="mt-4 p-3 bg-secondary/10 border border-secondary/20 rounded-lg">
              <p className="text-xs text-muted-foreground">
                EMI available for items above ₹10,000. Flexible tenure options from 3 to 48 months.
              </p>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
