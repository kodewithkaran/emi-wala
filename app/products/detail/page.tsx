'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { EMICalculator } from '@/components/emi-calculator'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Star, Heart, Share2, Truck, Shield, RotateCw } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

export default function ProductDetailPage() {
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)

  const product = {
    name: 'Smart Refrigerator 650L with Ice Maker',
    price: 85000,
    discount: 15,
    rating: 4.8,
    reviews: 324,
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&h=500&fit=crop',
    emiMonthly: 7083,
    emiTenure: 12,
    description:
      'Experience premium cooling with our smart refrigerator. Features advanced temperature control, energy-efficient compressor, and sleek stainless steel design. Perfect for large families.',
    features: [
      'Capacity: 650 Liters',
      'Energy Rating: 5-Star',
      'Cooling Technology: Inverter Compressor',
      'Temperature Control: Digital Display',
      'Ice Maker: Automatic',
      'Warranty: 5 Years (Compressor) + 1 Year Full',
    ],
    specifications: {
      'Dimensions': '182 x 84 x 80 cm',
      'Weight': '95 kg',
      'Power': '220V AC, 50Hz',
      'Annual Energy Consumption': '625 kWh',
      'Color': 'Stainless Steel',
      'Finish': 'Fingerprint Resistant',
    },
    discountedPrice: 85000 * 0.85,
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <a href="/" className="hover:text-foreground">Home</a>
          <span>/</span>
          <a href="/products" className="hover:text-foreground">Products</a>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        {/* Product Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Product Images */}
          <div className="flex flex-col gap-4">
            <div className="bg-muted rounded-2xl h-96 md:h-[500px] flex items-center justify-center overflow-hidden relative">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                priority
                className="object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[...Array(4)].map((_, i) => (
                <button
                  key={i}
                  className="bg-muted rounded-lg h-20 flex items-center justify-center hover:border-2 hover:border-secondary transition-colors relative overflow-hidden"
                >
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={`View ${i + 1}`}
                    fill
                    className="object-cover rounded-lg"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            {/* Title & Rating */}
            <div className="mb-4">
              <h1 className="text-3xl font-bold text-foreground mb-3">{product.name}</h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-secondary/10 rounded-2xl p-4 mb-6">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-3xl font-bold text-secondary">
                  ₹{Math.round(product.discountedPrice).toLocaleString('en-IN')}
                </span>
                <span className="text-lg text-muted-foreground line-through">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                <span className="bg-secondary text-white px-2 py-1 rounded-lg text-sm font-bold">
                  {product.discount}% OFF
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                EMI starting from ₹{product.emiMonthly.toLocaleString('en-IN')} for {product.emiTenure} months @ 6.5% p.a.
              </p>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="flex items-center gap-2 p-3 bg-card border border-border rounded-lg">
                <Truck className="w-5 h-5 text-secondary flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium text-foreground">Free Delivery</p>
                  <p className="text-xs text-muted-foreground">Pan India</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-card border border-border rounded-lg">
                <Shield className="w-5 h-5 text-secondary flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium text-foreground">5 Year Warranty</p>
                  <p className="text-xs text-muted-foreground">Compressor</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-card border border-border rounded-lg">
                <RotateCw className="w-5 h-5 text-secondary flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium text-foreground">Easy Returns</p>
                  <p className="text-xs text-muted-foreground">30 Days</p>
                </div>
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="flex gap-4 mb-6">
              <div className="flex items-center border border-border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-muted transition-colors"
                >
                  −
                </button>
                <span className="px-6 py-2 font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-muted transition-colors"
                >
                  +
                </button>
              </div>

              <Button size="lg" className="flex-1 bg-secondary hover:bg-secondary/90 text-white rounded-lg">
                Add to Cart
              </Button>

              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="px-6 py-2 border border-border rounded-lg hover:bg-muted transition-colors flex items-center justify-center"
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-foreground'}`} />
              </button>

              <button className="px-6 py-2 border border-border rounded-lg hover:bg-muted transition-colors flex items-center justify-center">
                <Share2 className="w-5 h-5 text-foreground" />
              </button>
            </div>

            {/* Description */}
            <div className="border-t border-border pt-6">
              <h3 className="font-bold text-foreground mb-2">About this product</h3>
              <p className="text-sm text-muted-foreground mb-4">{product.description}</p>

              <h4 className="font-bold text-foreground mb-3">Key Features</h4>
              <ul className="space-y-2">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-secondary mt-1">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* EMI Calculator & Specifications */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-foreground mb-6">Specifications</h2>
            <Card className="border-border">
              <div className="divide-y divide-border">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-4">
                    <span className="font-medium text-foreground">{key}</span>
                    <span className="text-muted-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* EMI Calculator */}
          <div>
            <EMICalculator initialPrice={product.price} />
          </div>
        </div>

        {/* Reviews Section */}
        <div className="border-t border-border pt-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Customer Reviews</h2>
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No reviews yet. Be the first to review this product!</p>
              <Button className="bg-secondary hover:bg-secondary/90 text-white rounded-lg">
                Write a Review
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
