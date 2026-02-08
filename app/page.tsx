'use client'

import { Button } from '@/components/ui/button'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Zap, Shield, Percent } from 'lucide-react'

const featuredProducts = [
  {
    id: '1',
    name: 'Smart Refrigerator 650L',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=300&fit=crop',
    rating: 4.8,
    reviews: 324,
    emiMonthly: 7083,
    emiTenure: 12,
    discount: 15,
  },
  {
    id: '2',
    name: 'Front Load Washing Machine',
    price: 45000,
    image: 'https://images.unsplash.com/photo-1584622181563-430f63602d4b?w=400&h=300&fit=crop',
    rating: 4.6,
    reviews: 512,
    emiMonthly: 3750,
    emiTenure: 12,
    discount: 10,
  },
  {
    id: '3',
    name: 'Inverter AC 1.5 Ton',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1585771642795-9e6e34f82110?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 287,
    emiMonthly: 2917,
    emiTenure: 12,
    discount: 12,
  },
  {
    id: '4',
    name: 'Premium Microwave Oven',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1584622182505-dc3474e61ee8?w=400&h=300&fit=crop',
    rating: 4.5,
    reviews: 198,
    emiMonthly: 1500,
    emiTenure: 12,
    discount: 8,
  },
  {
    id: '5',
    name: 'Water Purifier (RO+UV)',
    price: 22000,
    image: 'https://images.unsplash.com/photo-1585771642795-9e6e34f82110?w=400&h=300&fit=crop',
    rating: 4.9,
    reviews: 445,
    emiMonthly: 1833,
    emiTenure: 12,
    discount: 18,
  },
  {
    id: '6',
    name: 'Smart Induction Cooktop',
    price: 8500,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    rating: 4.4,
    reviews: 156,
    emiMonthly: 708,
    emiTenure: 12,
    discount: 5,
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="px-4 py-12 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight text-balance">
                Premium Home Appliances on Easy EMI
              </h1>
              <p className="text-lg text-muted-foreground mb-8 text-balance">
                Transform your home with our curated collection of premium appliances. Flexible EMI options starting
                from 6.5% annual interest.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/products" className="w-full sm:w-auto">
                  <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white rounded-lg w-full">
                    Shop Now <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/emi-calculator" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-border hover:bg-secondary/10 rounded-lg w-full bg-transparent"
                  >
                    Calculate EMI
                  </Button>
                </Link>
              </div>
            </div>

            {/* Hero Image */}
            <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl h-96 flex items-center justify-center overflow-hidden relative">
              <Image
                src="https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&h=400&fit=crop"
                alt="Premium home appliances on EMI"
                fill
                loading="eager"
                priority
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-lg transition-shadow">
            <Zap className="w-12 h-12 text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-bold text-foreground mb-2">Fast Approval</h3>
            <p className="text-sm text-muted-foreground">
              Get instant EMI approval with minimal documentation. Start your journey in minutes.
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-lg transition-shadow">
            <Shield className="w-12 h-12 text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-bold text-foreground mb-2">Secure & Safe</h3>
            <p className="text-sm text-muted-foreground">
              Bank-grade security with encryption. Your data is protected with industry standards.
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-lg transition-shadow">
            <Percent className="w-12 h-12 text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-bold text-foreground mb-2">Best Rates</h3>
            <p className="text-sm text-muted-foreground">
              Competitive interest rates from 6.5% onwards. No hidden charges or processing fees.
            </p>
          </div>
        </section>

        {/* Featured Products */}
        <section className="px-4 py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-foreground">Featured Products</h2>
            <Link href="/products">
              <Button variant="outline" className="border-border hover:bg-secondary/10 rounded-lg bg-transparent">
                View All <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} {...product} priority={index === 0} />
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 py-12 mb-8">
          <div className="bg-gradient-to-r from-secondary/20 to-secondary/10 border border-secondary/30 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Become a Seller</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Reach thousands of customers looking for premium appliances. Start your business with us today.
            </p>
            <Link href="/sellers">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white rounded-lg">
                Join as Seller
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
