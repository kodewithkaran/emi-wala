'use client'

import { Star, ShoppingCart, Heart } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { useCart } from '@/lib/cart-context'
import { useRouter } from 'next/navigation'

interface ProductCardProps {
  id: string
  name: string
  price: number
  image: string
  rating: number
  reviews: number
  emiMonthly: number
  emiTenure: number
  discount?: number
  priority?: boolean
}

export function ProductCard({
  id,
  name,
  price,
  image,
  rating,
  reviews,
  emiMonthly,
  emiTenure,
  discount,
  priority = false,
}: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)
  const { addToCart } = useCart()
  const router = useRouter()
  const discountedPrice = discount ? price * (1 - discount / 100) : price

  const handleAddToCart = () => {
    addToCart({
      productId: id,
      productName: name,
      price: discountedPrice,
      quantity: 1,
      image,
      emiTenure,
      emiInterestRate: 6.5,
    })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleViewProduct = () => {
    router.push(`/products/detail?id=${id}`)
  }

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative bg-muted h-48 overflow-hidden">
        <Image
          src={image || "/placeholder.svg"}
          alt={name}
          fill
          priority={priority}
          className="object-cover hover:scale-110 transition-transform duration-300"
        />
        {discount && (
          <div className="absolute top-3 right-3 bg-secondary text-white px-2 py-1 rounded-lg text-xs font-bold">
            {discount}% OFF
          </div>
        )}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-3 left-3 bg-white/90 hover:bg-white p-2 rounded-full transition-colors"
        >
          <Heart
            className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-foreground'}`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Title */}
        <h3 className="font-semibold text-foreground line-clamp-2 mb-2">{name}</h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground ml-1">({reviews})</span>
        </div>

        {/* Pricing */}
        <div className="mb-3">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-xl font-bold text-foreground">
              ₹{Math.round(discountedPrice).toLocaleString('en-IN')}
            </span>
            {discount && (
              <span className="text-sm text-muted-foreground line-through">
                ₹{price.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* EMI Highlight */}
          <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-2 mb-3">
            <p className="text-xs text-muted-foreground mb-0.5">EMI Starting From</p>
            <p className="font-bold text-secondary text-sm">
              ₹{Math.round(emiMonthly).toLocaleString('en-IN')}/month
            </p>
            <p className="text-xs text-muted-foreground">for {emiTenure} months</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-auto">
          <Button 
            onClick={handleAddToCart}
            className={`flex-1 rounded-lg text-white font-medium transition-colors ${
              addedToCart 
                ? 'bg-green-600 hover:bg-green-600' 
                : 'bg-secondary hover:bg-secondary/90'
            }`}
            size="sm"
          >
            <ShoppingCart className="w-4 h-4 mr-1" />
            {addedToCart ? 'Added!' : 'Add to Cart'}
          </Button>
          <Button
            onClick={handleViewProduct}
            variant="outline"
            size="sm"
            className="flex-1 rounded-lg border-border hover:bg-secondary/10 bg-transparent"
          >
            View
          </Button>
        </div>
      </div>
    </div>
  )
}
