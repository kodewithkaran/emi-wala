'use client'

import { useState } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Calculator, TrendingUp, DollarSign } from 'lucide-react'

export default function EMICalculatorPage() {
  const [productPrice, setProductPrice] = useState(50000)
  const [downPayment, setDownPayment] = useState(10000)
  const [tenure, setTenure] = useState(12)
  const [interestRate, setInterestRate] = useState(6.5)

  // EMI Calculation
  const principal = productPrice - downPayment
  const monthlyRate = interestRate / 100 / 12
  const monthlyEMI =
    principal *
    ((monthlyRate * Math.pow(1 + monthlyRate, tenure)) /
      (Math.pow(1 + monthlyRate, tenure) - 1))
  const totalAmount = monthlyEMI * tenure
  const totalInterest = totalAmount - principal

  const downPaymentPercent = ((downPayment / productPrice) * 100).toFixed(1)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Calculator className="w-8 h-8 text-secondary" />
            <h1 className="text-4xl font-bold text-foreground">EMI Calculator</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Calculate your monthly EMI payments for any appliance. Zero hidden charges, transparent pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Calculator */}
          <Card className="border-border rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-foreground mb-6">Calculate EMI</h2>

            {/* Product Price */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-foreground">Product Price</label>
                <span className="text-lg font-bold text-secondary">₹{productPrice.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="5000"
                max="500000"
                step="1000"
                value={productPrice}
                onChange={(e) => setProductPrice(Number(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-secondary"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>₹5,000</span>
                <span>₹500,000</span>
              </div>
            </div>

            {/* Down Payment */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-foreground">Down Payment</label>
                <span className="text-lg font-bold text-secondary">
                  ₹{downPayment.toLocaleString()} ({downPaymentPercent}%)
                </span>
              </div>
              <input
                type="range"
                min="0"
                max={Math.min(productPrice, 200000)}
                step="1000"
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-secondary"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>₹0</span>
                <span>₹{Math.min(productPrice, 200000).toLocaleString()}</span>
              </div>
            </div>

            {/* Tenure */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-foreground mb-3">Tenure (Months)</label>
              <div className="grid grid-cols-3 gap-2">
                {[6, 12, 18, 24, 36].map((months) => (
                  <button
                    key={months}
                    onClick={() => setTenure(months)}
                    className={`py-2 px-3 rounded-lg font-medium transition-colors ${
                      tenure === months
                        ? 'bg-secondary text-white'
                        : 'bg-muted text-foreground hover:bg-muted/80'
                    }`}
                  >
                    {months}M
                  </button>
                ))}
              </div>
              <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm"
                  placeholder="Or enter custom months"
                />
              </div>
            </div>

            {/* Interest Rate */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-foreground">Annual Interest Rate</label>
                <span className="text-lg font-bold text-secondary">{interestRate.toFixed(2)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="20"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-secondary"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>0%</span>
                <span>20%</span>
              </div>
            </div>
          </Card>

          {/* Results */}
          <div className="space-y-6">
            {/* Monthly EMI */}
            <Card className="border-secondary/30 bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl p-8 shadow-lg">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-muted-foreground text-sm mb-2">Monthly EMI Payment</p>
                  <h3 className="text-4xl font-bold text-secondary">₹{Math.round(monthlyEMI).toLocaleString()}</h3>
                </div>
                <DollarSign className="w-8 h-8 text-secondary/50" />
              </div>
              <p className="text-xs text-muted-foreground">
                {tenure} months × ₹{Math.round(monthlyEMI).toLocaleString()} = ₹{Math.round(totalAmount).toLocaleString()}
              </p>
            </Card>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="border-border rounded-2xl p-6">
                <p className="text-muted-foreground text-sm mb-2">Principal Amount</p>
                <p className="text-2xl font-bold text-foreground">₹{principal.toLocaleString()}</p>
              </Card>
              <Card className="border-border rounded-2xl p-6">
                <p className="text-muted-foreground text-sm mb-2">Total Interest</p>
                <p className="text-2xl font-bold text-secondary">₹{Math.round(totalInterest).toLocaleString()}</p>
              </Card>
            </div>

            {/* Breakdown Table */}
            <Card className="border-border rounded-2xl p-6">
              <h4 className="font-bold text-foreground mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-secondary" />
                Payment Breakdown
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between text-sm pb-3 border-b border-border">
                  <span className="text-muted-foreground">Down Payment</span>
                  <span className="font-semibold text-foreground">₹{downPayment.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm pb-3 border-b border-border">
                  <span className="text-muted-foreground">Loan Amount</span>
                  <span className="font-semibold text-foreground">₹{principal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm pb-3 border-b border-border">
                  <span className="text-muted-foreground">Interest Payable</span>
                  <span className="font-semibold text-secondary">₹{Math.round(totalInterest).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm font-bold pt-3 text-lg">
                  <span className="text-foreground">Total Amount</span>
                  <span className="text-secondary">₹{Math.round(productPrice + totalInterest - downPayment).toLocaleString()}</span>
                </div>
              </div>
            </Card>

            {/* CTA */}
            <Button className="w-full bg-secondary hover:bg-secondary/90 text-white rounded-lg py-3 font-medium text-lg">
              Continue Shopping
            </Button>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-muted/30 rounded-2xl p-8 mt-12">
          <h3 className="text-2xl font-bold text-foreground mb-6">Frequently Asked Questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-foreground mb-2">What is EMI?</h4>
              <p className="text-muted-foreground text-sm">
                EMI (Equated Monthly Installment) is a fixed amount you pay monthly to repay a loan, including both principal and interest.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-2">Is there a processing fee?</h4>
              <p className="text-muted-foreground text-sm">
                No! We charge no processing fees. The only cost is the interest rate mentioned during checkout.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-2">Can I prepay?</h4>
              <p className="text-muted-foreground text-sm">
                Yes, you can prepay your EMI anytime without any penalty. Interest will be adjusted accordingly.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-foreground mb-2">What if I miss a payment?</h4>
              <p className="text-muted-foreground text-sm">
                Late payments may attract a small penalty. We recommend setting up automatic payments to avoid this.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
