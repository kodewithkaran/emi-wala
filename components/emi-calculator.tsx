'use client'

import { useState } from 'react'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface EMICalculatorProps {
  initialPrice?: number
}

export function EMICalculator({ initialPrice = 50000 }: EMICalculatorProps) {
  const [price, setPrice] = useState(initialPrice)
  const [months, setMonths] = useState(12)
  const [downPayment, setDownPayment] = useState(0)
  const interestRate = 6.5 // Annual interest rate

  const principalAmount = price - downPayment
  const monthlyRate = interestRate / 12 / 100
  const emi =
    principalAmount > 0
      ? Math.round(
          (principalAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
            (Math.pow(1 + monthlyRate, months) - 1)
        )
      : 0
  const totalAmount = emi * months
  const totalInterest = totalAmount - principalAmount

  return (
    <div className="bg-white rounded-2xl p-6 border border-border">
      <h3 className="text-2xl font-bold text-foreground mb-6">EMI Calculator</h3>

      <div className="space-y-6">
        {/* Product Price */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="font-medium text-foreground">Product Price</label>
            <span className="text-xl font-bold text-secondary">₹{price.toLocaleString('en-IN')}</span>
          </div>
          <Slider
            value={[price]}
            onValueChange={(val) => setPrice(val[0])}
            min={10000}
            max={500000}
            step={5000}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>₹10K</span>
            <span>₹500K</span>
          </div>
        </div>

        {/* Down Payment */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="font-medium text-foreground">Down Payment</label>
            <span className="text-xl font-bold text-foreground">₹{downPayment.toLocaleString('en-IN')}</span>
          </div>
          <Slider
            value={[downPayment]}
            onValueChange={(val) => setDownPayment(Math.min(val[0], price))}
            min={0}
            max={price}
            step={5000}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>₹0</span>
            <span>₹{price.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Tenure Selection */}
        <div>
          <label className="font-medium text-foreground block mb-3">Loan Tenure</label>
          <div className="grid grid-cols-4 gap-2">
            {[3, 6, 9, 12, 18, 24, 36, 48].map((m) => (
              <button
                key={m}
                onClick={() => setMonths(m)}
                className={`py-2 px-2 rounded-lg font-medium text-sm transition-colors ${
                  months === m
                    ? 'bg-secondary text-white'
                    : 'bg-input border border-border hover:border-secondary text-foreground'
                }`}
              >
                {m}M
              </button>
            ))}
          </div>
        </div>

        {/* EMI Summary */}
        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
          <div className="bg-secondary/10 rounded-xl p-3 text-center">
            <p className="text-xs text-muted-foreground mb-1">Monthly EMI</p>
            <p className="text-xl font-bold text-secondary">₹{emi.toLocaleString('en-IN')}</p>
          </div>
          <div className="bg-muted rounded-xl p-3 text-center">
            <p className="text-xs text-muted-foreground mb-1">Interest</p>
            <p className="text-xl font-bold text-foreground">₹{totalInterest.toLocaleString('en-IN')}</p>
          </div>
          <div className="bg-primary/10 rounded-xl p-3 text-center">
            <p className="text-xs text-muted-foreground mb-1">Total Amount</p>
            <p className="text-xl font-bold text-primary">₹{totalAmount.toLocaleString('en-IN')}</p>
          </div>
        </div>

        {/* Details Table */}
        <Card className="mt-4 p-4">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Principal Amount</span>
              <span className="font-medium text-foreground">
                ₹{principalAmount.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Interest Rate (Annual)</span>
              <span className="font-medium text-foreground">{interestRate}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Monthly Payment</span>
              <span className="font-medium text-secondary">₹{emi.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Total Payments</span>
              <span className="font-medium text-foreground">{months} months</span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between items-center font-bold">
              <span>Total Cost</span>
              <span className="text-lg text-primary">₹{totalAmount.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </Card>

        <Button className="w-full bg-secondary hover:bg-secondary/90 text-white rounded-lg" size="lg">
          Apply for EMI
        </Button>
      </div>
    </div>
  )
}
