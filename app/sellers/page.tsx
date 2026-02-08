'use client'

import React from "react"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useAuth } from '@/lib/auth-context'
import {
  Store,
  TrendingUp,
  Users,
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Upload,
} from 'lucide-react'

export default function SellersPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'info' | 'apply'>('info')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const [formData, setFormData] = useState({
    businessName: '',
    businessType: '',
    gstNumber: '',
    businessAddress: '',
    bankAccountNumber: '',
    ifscCode: '',
  })

  const benefits = [
    {
      icon: <Users className="w-6 h-6 text-secondary" />,
      title: 'Reach Millions',
      description: 'Access to thousands of customers actively looking for premium appliances',
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-secondary" />,
      title: 'Grow Your Sales',
      description: 'Increase revenue with our powerful tools and marketing support',
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-secondary" />,
      title: 'Easy Management',
      description: 'Manage inventory, orders, and payments from a single dashboard',
    },
    {
      icon: <Store className="w-6 h-6 text-secondary" />,
      title: 'Low Commissions',
      description: 'Competitive commission rates starting from just 2% per sale',
    },
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)
    setLoading(true)

    try {
      if (!isAuthenticated) {
        router.push('/auth?redirect=sellers')
        return
      }

      // Validate form
      if (!formData.businessName || !formData.gstNumber || !formData.businessAddress) {
        setError('Please fill in all required fields')
        setLoading(false)
        return
      }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setSuccess(true)
      setFormData({
        businessName: '',
        businessType: '',
        gstNumber: '',
        businessAddress: '',
        bankAccountNumber: '',
        ifscCode: '',
      })

      // Redirect after success
      setTimeout(() => {
        router.push('/seller')
      }, 2000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Store className="w-10 h-10 text-secondary" />
            <h1 className="text-4xl font-bold text-foreground">Start Selling Today</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of successful sellers. Reach millions of customers looking for premium home appliances.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Benefits */}
          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border-border rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">{benefit.icon}</div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Stats */}
          <div className="space-y-4">
            <Card className="border-secondary/30 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl p-8">
              <h3 className="text-lg font-bold text-foreground mb-4">By the Numbers</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-3xl font-bold text-secondary">50,000+</p>
                  <p className="text-muted-foreground">Active Customers</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-secondary">₹500Cr+</p>
                  <p className="text-muted-foreground">Monthly GMV</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-secondary">1000+</p>
                  <p className="text-muted-foreground">Active Sellers</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-secondary">4.8★</p>
                  <p className="text-muted-foreground">Average Seller Rating</p>
                </div>
              </div>
            </Card>

            {/* CTA */}
            <Card className="border-border rounded-2xl p-6 bg-muted/50">
              <p className="text-muted-foreground mb-4">
                Ready to get started? Complete a simple verification process and start selling in minutes.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2 text-foreground">
                  <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                  GST registration required
                </li>
                <li className="flex gap-2 text-foreground">
                  <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                  Bank account details
                </li>
                <li className="flex gap-2 text-foreground">
                  <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                  Quick 2-hour approval
                </li>
              </ul>
            </Card>
          </div>
        </div>

        {/* Application Form */}
        <Card className="border-border rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-6">Seller Application</h2>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
              <p className="text-green-700">Application submitted successfully! Redirecting to seller dashboard...</p>
            </div>
          )}

          {!isAuthenticated && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-blue-700 text-sm mb-3">
                Please sign in or create an account to apply as a seller.
              </p>
              <Button
                onClick={() => router.push('/auth')}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
              >
                Sign In / Create Account
              </Button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Business Name */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Business Name *
              </label>
              <input
                type="text"
                name="businessName"
                value={formData.businessName}
                onChange={handleInputChange}
                placeholder="Your Store Name"
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                required
                disabled={loading}
              />
            </div>

            {/* Business Type */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Business Type
              </label>
              <select
                name="businessType"
                value={formData.businessType}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                disabled={loading}
              >
                <option value="">Select business type</option>
                <option value="sole_proprietor">Sole Proprietor</option>
                <option value="partnership">Partnership</option>
                <option value="private_limited">Private Limited</option>
                <option value="public_limited">Public Limited</option>
              </select>
            </div>

            {/* GST Number */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                GST Registration Number *
              </label>
              <input
                type="text"
                name="gstNumber"
                value={formData.gstNumber}
                onChange={handleInputChange}
                placeholder="15-digit GST number"
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                required
                disabled={loading}
                maxLength={15}
              />
            </div>

            {/* Business Address */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Business Address *
              </label>
              <input
                type="text"
                name="businessAddress"
                value={formData.businessAddress}
                onChange={handleInputChange}
                placeholder="Full business address with postal code"
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                required
                disabled={loading}
              />
            </div>

            {/* Bank Account */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Bank Account Number
              </label>
              <input
                type="text"
                name="bankAccountNumber"
                value={formData.bankAccountNumber}
                onChange={handleInputChange}
                placeholder="Your bank account number"
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                disabled={loading}
              />
            </div>

            {/* IFSC Code */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                IFSC Code
              </label>
              <input
                type="text"
                name="ifscCode"
                value={formData.ifscCode}
                onChange={handleInputChange}
                placeholder="Bank IFSC code"
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                disabled={loading}
                maxLength={11}
              />
            </div>

            {/* Documents Upload */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Upload Business Documents
              </label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-secondary transition-colors cursor-pointer">
                <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-foreground mb-1">Drag and drop or click to upload</p>
                <p className="text-xs text-muted-foreground">GST certificate, PAN, Aadhar, Bank details</p>
              </div>
            </div>

            {/* Terms */}
            <div className="flex gap-2">
              <input
                type="checkbox"
                id="terms"
                defaultChecked
                className="w-4 h-4 border border-border rounded text-secondary focus:ring-2 focus:ring-secondary/20"
              />
              <label htmlFor="terms" className="text-sm text-muted-foreground">
                I agree to the seller terms and conditions
              </label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading || !isAuthenticated}
              className="w-full bg-secondary hover:bg-secondary/90 text-white rounded-lg py-3 font-medium"
            >
              {loading ? 'Submitting...' : 'Submit Application'}
              {!loading && <ArrowRight className="ml-2 w-4 h-4 inline" />}
            </Button>
          </form>
        </Card>

        {/* FAQ */}
        <div className="mt-16 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-foreground mb-6 text-center">Common Questions</h3>
          <div className="space-y-4">
            {[
              {
                q: 'What documents do I need?',
                a: 'You need GST registration, PAN card, Aadhar, and bank details. Documents are verified within 2 hours.',
              },
              {
                q: 'What are the commission rates?',
                a: 'Commission starts from 2% and varies by category. No hidden charges or processing fees.',
              },
              {
                q: 'How do I get paid?',
                a: 'Weekly payouts to your registered bank account. Easy settlement process with no pending periods.',
              },
              {
                q: 'Can I list multiple products?',
                a: 'Yes! You can list unlimited products once your account is approved and verified.',
              },
            ].map((faq, index) => (
              <Card key={index} className="border-border rounded-xl p-4">
                <p className="font-medium text-foreground mb-2">{faq.q}</p>
                <p className="text-sm text-muted-foreground">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
