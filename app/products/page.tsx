'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/product-card'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { ChevronDown, X } from 'lucide-react'
import { useState } from 'react'

const allProducts = [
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
    category: 'Refrigerators',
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
    category: 'Washing Machines',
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
    category: 'Air Conditioners',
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
    category: 'Kitchen Appliances',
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
    category: 'Water Purifiers',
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
    category: 'Kitchen Appliances',
  },
  {
    id: '7',
    name: 'Double Door Refrigerator 550L',
    price: 65000,
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 234,
    emiMonthly: 5417,
    emiTenure: 12,
    discount: 20,
    category: 'Refrigerators',
  },
  {
    id: '8',
    name: 'Semi-Automatic Washing Machine',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1584622181563-430f63602d4b?w=400&h=300&fit=crop',
    rating: 4.3,
    reviews: 189,
    emiMonthly: 1000,
    emiTenure: 12,
    discount: 7,
    category: 'Washing Machines',
  },
  {
    id: '9',
    name: 'Window AC 1.2 Ton',
    price: 25000,
    image: 'https://images.unsplash.com/photo-1585771642795-9e6e34f82110?w=400&h=300&fit=crop',
    rating: 4.6,
    reviews: 312,
    emiMonthly: 2083,
    emiTenure: 12,
    discount: 10,
    category: 'Air Conditioners',
  },
]

const categories = ['All', 'Refrigerators', 'Washing Machines', 'Air Conditioners', 'Kitchen Appliances', 'Water Purifiers']

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [priceRange, setPriceRange] = useState([0, 100000])
  const [sortBy, setSortBy] = useState('popular')
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  const filteredProducts = allProducts.filter((product) => {
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory
    const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1]
    return categoryMatch && priceMatch
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      default:
        return 0
    }
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="px-4 py-8 border-b border-border">
          <h1 className="text-3xl font-bold text-foreground mb-2">Browse Products</h1>
          <p className="text-muted-foreground">
            {sortedProducts.length} products found
          </p>
        </div>

        <div className="flex gap-6 px-4 py-8">
          {/* Sidebar Filters - Desktop */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="font-bold text-foreground mb-3">Category</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${
                        selectedCategory === cat
                          ? 'bg-secondary text-white'
                          : 'hover:bg-muted text-foreground'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-6 border-t border-border pt-6">
                <h3 className="font-bold text-foreground mb-3">Price Range</h3>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  min={0}
                  max={100000}
                  step={5000}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-3">
                  <span>₹{priceRange[0].toLocaleString('en-IN')}</span>
                  <span>₹{priceRange[1].toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Sort */}
              <div className="border-t border-border pt-6">
                <h3 className="font-bold text-foreground mb-3">Sort By</h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                >
                  <option value="popular">Popular</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rating</option>
                </select>
              </div>
            </div>
          </div>

          {/* Mobile Filter Button */}
          <div className="lg:hidden w-full mb-4">
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="w-full flex items-center justify-between px-4 py-3 bg-card border border-border rounded-lg hover:bg-muted transition-colors"
            >
              <span className="font-medium text-foreground">Filters & Sort</span>
              <ChevronDown className={`w-5 h-5 transition-transform ${showMobileFilters ? 'rotate-180' : ''}`} />
            </button>

            {showMobileFilters && (
              <div className="mt-4 bg-card border border-border rounded-2xl p-6">
                {/* Category Filter */}
                <div className="mb-6">
                  <h3 className="font-bold text-foreground mb-3">Category</h3>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors text-sm ${
                          selectedCategory === cat
                            ? 'bg-secondary text-white'
                            : 'hover:bg-muted text-foreground'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div className="mb-6 border-t border-border pt-6">
                  <h3 className="font-bold text-foreground mb-3">Price Range</h3>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    min={0}
                    max={100000}
                    step={5000}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-3">
                    <span>₹{priceRange[0].toLocaleString('en-IN')}</span>
                    <span>₹{priceRange[1].toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Sort */}
                <div className="border-t border-border pt-6">
                  <h3 className="font-bold text-foreground mb-3">Sort By</h3>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                  >
                    <option value="popular">Popular</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rating</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 bg-card border border-border rounded-2xl">
                <p className="text-lg text-muted-foreground mb-4">No products found</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedCategory('All')
                    setPriceRange([0, 100000])
                  }}
                  className="border-border hover:bg-secondary/10 rounded-lg"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
