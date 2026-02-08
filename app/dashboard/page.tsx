'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Package,
  CreditCard,
  Heart,
  Settings,
  LogOut,
  ChevronRight,
  Calendar,
  TrendingUp,
  Clock,
} from 'lucide-react'
import { useState } from 'react'

interface Order {
  id: string
  product: string
  amount: number
  date: string
  status: 'completed' | 'pending' | 'shipped'
  emiStatus?: string
}

interface EMI {
  id: string
  product: string
  total: number
  paid: number
  remaining: number
  monthlyPayment: number
  nextDueDate: string
  tenure: number
  paidMonths: number
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview')

  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+91 9876543210',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  }

  const orders: Order[] = [
    {
      id: 'ORD-001',
      product: 'Smart Refrigerator 650L',
      amount: 85000,
      date: '2024-01-15',
      status: 'completed',
      emiStatus: '6/12 paid',
    },
    {
      id: 'ORD-002',
      product: 'Front Load Washing Machine',
      amount: 45000,
      date: '2024-02-10',
      status: 'shipped',
      emiStatus: '2/12 paid',
    },
    {
      id: 'ORD-003',
      product: 'Inverter AC 1.5 Ton',
      amount: 35000,
      date: '2024-02-20',
      status: 'pending',
      emiStatus: '0/12 paid',
    },
  ]

  const emis: EMI[] = [
    {
      id: 'EMI-001',
      product: 'Smart Refrigerator 650L',
      total: 85000,
      paid: 42500,
      remaining: 42500,
      monthlyPayment: 7083,
      nextDueDate: '2024-03-15',
      tenure: 12,
      paidMonths: 6,
    },
    {
      id: 'EMI-002',
      product: 'Front Load Washing Machine',
      total: 45000,
      paid: 14167,
      remaining: 30833,
      monthlyPayment: 3750,
      nextDueDate: '2024-03-10',
      tenure: 12,
      paidMonths: 2,
    },
  ]

  const favorites = [
    {
      id: '1',
      name: 'Premium Microwave Oven',
      price: 18000,
      image: 'https://images.unsplash.com/photo-1584622182505-dc3474e61ee8?w=100&h=100&fit=crop',
    },
    {
      id: '2',
      name: 'Water Purifier (RO+UV)',
      price: 22000,
      image: 'https://images.unsplash.com/photo-1585771642795-9e6e34f82110?w=100&h=100&fit=crop',
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'shipped':
        return 'bg-blue-100 text-blue-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {/* Page Header */}
        <h1 className="text-3xl font-bold text-foreground mb-8">My Account</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-border p-6 sticky top-24">
              {/* User Info */}
              <div className="flex flex-col items-center text-center mb-6">
                <img
                  src={user.avatar || "/placeholder.svg"}
                  alt={user.name}
                  className="w-16 h-16 rounded-full mb-4"
                />
                <h3 className="font-bold text-foreground">{user.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{user.email}</p>
              </div>

              {/* Menu Items */}
              <div className="space-y-2 border-t border-border pt-4">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                    activeTab === 'overview'
                      ? 'bg-secondary text-white'
                      : 'hover:bg-muted text-foreground'
                  }`}
                >
                  <Package className="w-4 h-4" />
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                    activeTab === 'orders'
                      ? 'bg-secondary text-white'
                      : 'hover:bg-muted text-foreground'
                  }`}
                >
                  <Package className="w-4 h-4" />
                  My Orders
                </button>
                <button
                  onClick={() => setActiveTab('emi')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                    activeTab === 'emi'
                      ? 'bg-secondary text-white'
                      : 'hover:bg-muted text-foreground'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  EMI Status
                </button>
                <button
                  onClick={() => setActiveTab('wishlist')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                    activeTab === 'wishlist'
                      ? 'bg-secondary text-white'
                      : 'hover:bg-muted text-foreground'
                  }`}
                >
                  <Heart className="w-4 h-4" />
                  Wishlist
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
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="border-border p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Total Orders</p>
                        <p className="text-3xl font-bold text-foreground">{orders.length}</p>
                      </div>
                      <Package className="w-8 h-8 text-secondary" />
                    </div>
                  </Card>
                  <Card className="border-border p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Active EMI Plans</p>
                        <p className="text-3xl font-bold text-foreground">{emis.length}</p>
                      </div>
                      <CreditCard className="w-8 h-8 text-secondary" />
                    </div>
                  </Card>
                  <Card className="border-border p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Total Spent</p>
                        <p className="text-3xl font-bold text-foreground">₹{(orders.reduce((sum, o) => sum + o.amount, 0)).toLocaleString('en-IN')}</p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-secondary" />
                    </div>
                  </Card>
                </div>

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
                        <div className="flex-1">
                          <p className="font-medium text-foreground">{order.product}</p>
                          <p className="text-xs text-muted-foreground">Order ID: {order.id}</p>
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

                {/* EMI Due */}
                <Card className="border-border p-6 bg-secondary/5 border-secondary/20">
                  <div className="flex items-start gap-4">
                    <Clock className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Upcoming EMI Payment</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        ₹7,083 due on {emis[0]?.nextDueDate}
                      </p>
                      <Button size="sm" className="bg-secondary hover:bg-secondary/90 text-white rounded-lg">
                        Pay Now
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <Card className="border-border">
                <div className="p-6">
                  <h2 className="text-xl font-bold text-foreground mb-6">My Orders</h2>

                  <div className="space-y-3">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-card border border-border rounded-lg hover:shadow-md transition-shadow"
                      >
                        <div className="flex-1 mb-3 sm:mb-0">
                          <p className="font-bold text-foreground">{order.product}</p>
                          <p className="text-xs text-muted-foreground">
                            Order ID: {order.id} • Placed on {order.date}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <p className="font-bold text-secondary">₹{order.amount.toLocaleString('en-IN')}</p>
                          <span className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                          <Button size="sm" variant="outline" className="border-border hover:bg-secondary/10 rounded-lg bg-transparent">
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            )}

            {/* EMI Status Tab */}
            {activeTab === 'emi' && (
              <div className="space-y-4">
                {emis.map((emi) => (
                  <Card key={emi.id} className="border-border p-6">
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-foreground">{emi.product}</h3>
                        <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">
                          Active
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {emi.paidMonths}/{emi.tenure} payments completed
                      </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-secondary h-full rounded-full"
                          style={{ width: `${(emi.paidMonths / emi.tenure) * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* EMI Details Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 pb-4 border-b border-border">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Monthly Payment</p>
                        <p className="font-bold text-foreground">₹{emi.monthlyPayment.toLocaleString('en-IN')}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Amount Paid</p>
                        <p className="font-bold text-green-600">₹{emi.paid.toLocaleString('en-IN')}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Remaining</p>
                        <p className="font-bold text-secondary">₹{emi.remaining.toLocaleString('en-IN')}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Next Due</p>
                        <p className="font-bold text-foreground">{emi.nextDueDate}</p>
                      </div>
                    </div>

                    <Button size="sm" className="bg-secondary hover:bg-secondary/90 text-white rounded-lg">
                      Make Payment
                    </Button>
                  </Card>
                ))}
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <Card className="border-border p-6">
                <h2 className="text-xl font-bold text-foreground mb-6">My Wishlist</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {favorites.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg hover:shadow-md transition-shadow"
                    >
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{item.name}</p>
                        <p className="text-secondary font-bold">₹{item.price.toLocaleString('en-IN')}</p>
                      </div>
                      <Button size="sm" className="bg-secondary hover:bg-secondary/90 text-white rounded-lg">
                        Add to Cart
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <Card className="border-border p-6">
                <h2 className="text-xl font-bold text-foreground mb-6">Account Settings</h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                    <input
                      type="email"
                      defaultValue={user.email}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                    <input
                      type="tel"
                      defaultValue={user.phone}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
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
