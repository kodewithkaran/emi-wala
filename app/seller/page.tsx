'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  BarChart3,
  Package,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  Plus,
  Settings,
  LogOut,
  ChevronRight,
  Eye,
  Edit2,
  Trash2,
} from 'lucide-react'
import { useState } from 'react'

interface Product {
  id: string
  name: string
  price: number
  stock: number
  sales: number
  rating: number
  image: string
  status: 'active' | 'inactive' | 'pending'
}

interface Order {
  id: string
  buyer: string
  product: string
  amount: number
  date: string
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered'
}

export default function SellerPanel() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const seller = {
    name: 'Premium Appliances Store',
    email: 'seller@hometech.com',
    rating: 4.7,
    reviews: 1243,
    followers: 5420,
  }

  const stats = {
    totalSales: 850000,
    totalOrders: 126,
    activeProducts: 24,
    earnings: 127500,
  }

  const products: Product[] = [
    {
      id: 'P1',
      name: 'Smart Refrigerator 650L',
      price: 85000,
      stock: 15,
      sales: 52,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=100&h=100&fit=crop',
      status: 'active',
    },
    {
      id: 'P2',
      name: 'Front Load Washing Machine',
      price: 45000,
      stock: 8,
      sales: 34,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1584622181563-430f63602d4b?w=100&h=100&fit=crop',
      status: 'active',
    },
    {
      id: 'P3',
      name: 'Inverter AC 1.5 Ton',
      price: 35000,
      stock: 0,
      sales: 28,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1585771642795-9e6e34f82110?w=100&h=100&fit=crop',
      status: 'inactive',
    },
  ]

  const orders: Order[] = [
    {
      id: 'SO-001',
      buyer: 'John Doe',
      product: 'Smart Refrigerator 650L',
      amount: 85000,
      date: '2024-02-18',
      status: 'delivered',
    },
    {
      id: 'SO-002',
      buyer: 'Jane Smith',
      product: 'Front Load Washing Machine',
      amount: 45000,
      date: '2024-02-17',
      status: 'shipped',
    },
    {
      id: 'SO-003',
      buyer: 'Mike Johnson',
      product: 'Inverter AC 1.5 Ton',
      amount: 35000,
      date: '2024-02-16',
      status: 'confirmed',
    },
    {
      id: 'SO-004',
      buyer: 'Sarah Wilson',
      product: 'Smart Refrigerator 650L',
      amount: 85000,
      date: '2024-02-15',
      status: 'pending',
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-gray-100 text-gray-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'confirmed':
        return 'bg-blue-100 text-blue-800'
      case 'shipped':
        return 'bg-purple-100 text-purple-800'
      case 'delivered':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Seller Dashboard</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-border p-6 sticky top-24">
              {/* Seller Info */}
              <div className="mb-6">
                <h3 className="font-bold text-foreground mb-1">{seller.name}</h3>
                <p className="text-xs text-muted-foreground mb-3">{seller.email}</p>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-lg ${
                          i < Math.floor(seller.rating) ? 'text-yellow-400' : 'text-muted-foreground'
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">({seller.reviews})</span>
                </div>
                <p className="text-xs text-muted-foreground">{seller.followers.toLocaleString('en-IN')} followers</p>
              </div>

              {/* Menu Items */}
              <div className="space-y-2 border-t border-border pt-4">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                    activeTab === 'dashboard'
                      ? 'bg-secondary text-white'
                      : 'hover:bg-muted text-foreground'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  Dashboard
                </button>
                <button
                  onClick={() => setActiveTab('products')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                    activeTab === 'products'
                      ? 'bg-secondary text-white'
                      : 'hover:bg-muted text-foreground'
                  }`}
                >
                  <Package className="w-4 h-4" />
                  Products
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                    activeTab === 'orders'
                      ? 'bg-secondary text-white'
                      : 'hover:bg-muted text-foreground'
                  }`}
                >
                  <ShoppingCart className="w-4 h-4" />
                  Orders
                </button>
                <button
                  onClick={() => setActiveTab('earnings')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                    activeTab === 'earnings'
                      ? 'bg-secondary text-white'
                      : 'hover:bg-muted text-foreground'
                  }`}
                >
                  <DollarSign className="w-4 h-4" />
                  Earnings
                </button>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                    activeTab === 'settings'
                      ? 'bg-secondary text-white'
                      : 'hover:bg-muted text-foreground'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  Settings
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium text-red-600">
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </Card>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="border-border p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Total Sales</p>
                        <p className="text-3xl font-bold text-foreground">
                          ₹{(stats.totalSales / 100000).toFixed(1)}L
                        </p>
                      </div>
                      <DollarSign className="w-8 h-8 text-secondary" />
                    </div>
                  </Card>
                  <Card className="border-border p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Total Orders</p>
                        <p className="text-3xl font-bold text-foreground">{stats.totalOrders}</p>
                      </div>
                      <ShoppingCart className="w-8 h-8 text-secondary" />
                    </div>
                  </Card>
                  <Card className="border-border p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Active Products</p>
                        <p className="text-3xl font-bold text-foreground">{stats.activeProducts}</p>
                      </div>
                      <Package className="w-8 h-8 text-secondary" />
                    </div>
                  </Card>
                  <Card className="border-border p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Earnings</p>
                        <p className="text-3xl font-bold text-green-600">
                          ₹{(stats.earnings / 1000).toFixed(0)}K
                        </p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-secondary" />
                    </div>
                  </Card>
                </div>

                {/* Top Products */}
                <Card className="border-border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-foreground">Top Products</h3>
                    <button
                      onClick={() => setActiveTab('products')}
                      className="flex items-center gap-1 text-secondary hover:text-secondary/80 text-sm font-medium"
                    >
                      View All <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {products.slice(0, 2).map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between p-4 bg-muted rounded-lg"
                      >
                        <div className="flex items-center gap-4 flex-1">
                          <img
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <p className="font-medium text-foreground">{product.name}</p>
                            <p className="text-xs text-muted-foreground">{product.sales} sales</p>
                          </div>
                        </div>
                        <p className="font-bold text-secondary">₹{product.price.toLocaleString('en-IN')}</p>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Recent Orders */}
                <Card className="border-border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-foreground">Recent Orders</h3>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="flex items-center gap-1 text-secondary hover:text-secondary/80 text-sm font-medium"
                    >
                      View All <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {orders.slice(0, 2).map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between p-4 bg-muted rounded-lg"
                      >
                        <div>
                          <p className="font-medium text-foreground">{order.product}</p>
                          <p className="text-xs text-muted-foreground">{order.buyer}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-foreground">₹{order.amount.toLocaleString('en-IN')}</p>
                          <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}

            {/* Products Tab */}
            {activeTab === 'products' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-foreground">My Products</h2>
                  <Button className="bg-secondary hover:bg-secondary/90 text-white rounded-lg">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Product
                  </Button>
                </div>

                <div className="space-y-3">
                  {products.map((product) => (
                    <Card key={product.id} className="border-border p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 flex-1">
                          <img
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-bold text-foreground">{product.name}</p>
                              <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(product.status)}`}>
                                {product.status}
                              </span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span>Price: ₹{product.price.toLocaleString('en-IN')}</span>
                              <span>Stock: {product.stock}</span>
                              <span>Sales: {product.sales}</span>
                              <span>Rating: {product.rating}★</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline" className="border-border hover:bg-secondary/10 rounded-lg bg-transparent">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="border-border hover:bg-secondary/10 rounded-lg bg-transparent">
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="border-red-200 hover:bg-red-100 text-red-600 rounded-lg bg-transparent">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <Card className="border-border p-6">
                <h2 className="text-xl font-bold text-foreground mb-6">Orders</h2>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-sm font-bold text-foreground">Order ID</th>
                        <th className="text-left py-3 px-4 text-sm font-bold text-foreground">Buyer</th>
                        <th className="text-left py-3 px-4 text-sm font-bold text-foreground">Product</th>
                        <th className="text-left py-3 px-4 text-sm font-bold text-foreground">Amount</th>
                        <th className="text-left py-3 px-4 text-sm font-bold text-foreground">Date</th>
                        <th className="text-left py-3 px-4 text-sm font-bold text-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id} className="border-b border-border hover:bg-muted transition-colors">
                          <td className="py-3 px-4 text-sm text-foreground font-medium">{order.id}</td>
                          <td className="py-3 px-4 text-sm text-muted-foreground">{order.buyer}</td>
                          <td className="py-3 px-4 text-sm text-muted-foreground">{order.product}</td>
                          <td className="py-3 px-4 text-sm font-bold text-foreground">
                            ₹{order.amount.toLocaleString('en-IN')}
                          </td>
                          <td className="py-3 px-4 text-sm text-muted-foreground">{order.date}</td>
                          <td className="py-3 px-4">
                            <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            )}

            {/* Earnings Tab */}
            {activeTab === 'earnings' && (
              <Card className="border-border p-6">
                <h2 className="text-xl font-bold text-foreground mb-6">Earnings Overview</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-green-100 p-4 rounded-lg">
                    <p className="text-sm text-green-800 mb-1">Total Earnings</p>
                    <p className="text-2xl font-bold text-green-900">₹{stats.earnings.toLocaleString('en-IN')}</p>
                  </div>
                  <div className="bg-blue-100 p-4 rounded-lg">
                    <p className="text-sm text-blue-800 mb-1">This Month</p>
                    <p className="text-2xl font-bold text-blue-900">₹42,500</p>
                  </div>
                  <div className="bg-purple-100 p-4 rounded-lg">
                    <p className="text-sm text-purple-800 mb-1">Pending Payout</p>
                    <p className="text-2xl font-bold text-purple-900">₹21,250</p>
                  </div>
                </div>

                <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-3">
                    Earnings are calculated after platform fees (5%) and processed every 7 days.
                  </p>
                  <Button className="bg-secondary hover:bg-secondary/90 text-white rounded-lg" size="sm">
                    Request Payout
                  </Button>
                </div>
              </Card>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <Card className="border-border p-6">
                <h2 className="text-xl font-bold text-foreground mb-6">Store Settings</h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Store Name</label>
                    <input
                      type="text"
                      defaultValue={seller.name}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue={seller.email}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Store Description</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                      defaultValue="Premium Appliances Store - Offering high-quality home appliances with flexible EMI options."
                    />
                  </div>

                  <div className="pt-4 border-t border-border">
                    <Button className="bg-secondary hover:bg-secondary/90 text-white rounded-lg">
                      Save Changes
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
