'use client'

import React from "react"

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Check } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'emi',
    emiTenure: '12',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleNext = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const total = 130000

  const steps = ['Shipping', 'Payment', 'Review & Confirm']

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

        {/* Progress Steps */}
        <div className="flex justify-between mb-8">
          {steps.map((step, i) => (
            <div key={step} className="flex-1 flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                  i < currentStep
                    ? 'bg-secondary text-white'
                    : i === currentStep - 1
                      ? 'bg-secondary text-white'
                      : 'bg-muted text-muted-foreground'
                }`}
              >
                {i < currentStep ? <Check className="w-5 h-5" /> : i + 1}
              </div>
              <div className="flex-1 ml-3">
                <p className={`text-sm font-medium ${i === currentStep - 1 ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {step}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`h-0.5 flex-1 mx-2 ${
                    i < currentStep - 1 ? 'bg-secondary' : 'bg-border'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            {currentStep === 1 && (
              <Card className="border-border p-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">Shipping Address</h2>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                      placeholder="+91 XXXXXXXXXX"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                      placeholder="123 Main Street"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">City</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                        placeholder="Mumbai"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">State</label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                        placeholder="Maharashtra"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Pincode</label>
                      <input
                        type="text"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                        placeholder="400001"
                      />
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {currentStep === 2 && (
              <Card className="border-border p-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">Payment Method</h2>

                <div className="space-y-3">
                  <label className="flex items-start gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-muted transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="emi"
                      checked={formData.paymentMethod === 'emi'}
                      onChange={handleInputChange}
                      className="mt-1"
                    />
                    <div>
                      <p className="font-medium text-foreground">EMI Payment</p>
                      <p className="text-sm text-muted-foreground">
                        Flexible tenure from 3 to 48 months at 6.5% annual interest
                      </p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-muted transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleInputChange}
                      className="mt-1"
                    />
                    <div>
                      <p className="font-medium text-foreground">Credit/Debit Card</p>
                      <p className="text-sm text-muted-foreground">
                        Visa, Mastercard, American Express
                      </p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-muted transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={formData.paymentMethod === 'upi'}
                      onChange={handleInputChange}
                      className="mt-1"
                    />
                    <div>
                      <p className="font-medium text-foreground">UPI</p>
                      <p className="text-sm text-muted-foreground">
                        Google Pay, PhonePe, BHIM
                      </p>
                    </div>
                  </label>
                </div>

                {formData.paymentMethod === 'emi' && (
                  <div className="mt-6 p-4 bg-secondary/10 border border-secondary/20 rounded-lg">
                    <label className="block text-sm font-medium text-foreground mb-2">EMI Tenure</label>
                    <select
                      name="emiTenure"
                      value={formData.emiTenure}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
                    >
                      <option value="3">3 Months - ₹43,333/month</option>
                      <option value="6">6 Months - ₹21,667/month</option>
                      <option value="12">12 Months - ₹10,833/month</option>
                      <option value="18">18 Months - ₹7,222/month</option>
                      <option value="24">24 Months - ₹5,417/month</option>
                    </select>
                  </div>
                )}
              </Card>
            )}

            {currentStep === 3 && (
              <Card className="border-border p-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">Review Your Order</h2>

                <div className="space-y-6">
                  {/* Shipping Info */}
                  <div>
                    <h3 className="font-bold text-foreground mb-3">Shipping Address</h3>
                    <div className="bg-muted p-4 rounded-lg text-sm text-foreground">
                      <p>{formData.firstName} {formData.lastName}</p>
                      <p>{formData.address}</p>
                      <p>{formData.city}, {formData.state} {formData.pincode}</p>
                      <p>Phone: {formData.phone}</p>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <h3 className="font-bold text-foreground mb-3">Payment Method</h3>
                    <div className="bg-muted p-4 rounded-lg text-sm text-foreground">
                      <p className="capitalize">
                        {formData.paymentMethod === 'emi'
                          ? `EMI Payment (${formData.emiTenure} months)`
                          : formData.paymentMethod === 'card'
                            ? 'Credit/Debit Card'
                            : 'UPI'}
                      </p>
                    </div>
                  </div>

                  {/* Items */}
                  <div>
                    <h3 className="font-bold text-foreground mb-3">Order Items</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Smart Refrigerator 650L</span>
                        <span className="font-medium">₹85,000</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Front Load Washing Machine</span>
                        <span className="font-medium">₹45,000</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <Card className="border-border p-6 sticky top-24">
              <h3 className="text-lg font-bold text-foreground mb-4">Order Summary</h3>

              <div className="space-y-3 mb-4 pb-4 border-b border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">₹130,000</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Discount</span>
                  <span className="font-medium text-secondary">-₹13,000</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="font-medium">₹6,500</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
              </div>

              <div className="flex justify-between mb-6">
                <span className="font-bold text-foreground">Total</span>
                <span className="text-2xl font-bold text-secondary">₹123,500</span>
              </div>

              <div className="space-y-3">
                {currentStep > 1 && (
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="w-full border-border hover:bg-secondary/10 rounded-lg"
                  >
                    Back
                  </Button>
                )}
                {currentStep < 3 ? (
                  <Button
                    onClick={handleNext}
                    className="w-full bg-secondary hover:bg-secondary/90 text-white rounded-lg"
                  >
                    Continue to {steps[currentStep]}
                  </Button>
                ) : (
                  <Link href="/">
                    <Button className="w-full bg-secondary hover:bg-secondary/90 text-white rounded-lg">
                      Place Order
                    </Button>
                  </Link>
                )}
              </div>

              <div className="mt-4 p-3 bg-green-100 border border-green-300 rounded-lg">
                <p className="text-xs text-green-800">
                  ✓ Your data is secure and encrypted
                </p>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
