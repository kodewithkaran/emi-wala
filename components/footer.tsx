import { Home, Mail, Phone } from 'lucide-react'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-bold text-lg mb-4">
              <Home className="w-5 h-5" />
              <span>HomeTech</span>
            </div>
            <p className="text-sm text-primary-foreground/80">
              Making premium home appliances accessible with flexible EMI options.
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:text-primary-foreground/80 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-foreground/80 transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-foreground/80 transition-colors">
                  Press
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-foreground/80 transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="hover:text-primary-foreground/80 transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-foreground/80 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-foreground/80 transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary-foreground/80 transition-colors">
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:support@hometech.com" className="hover:text-primary-foreground/80 transition-colors">
                  support@hometech.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+18001234567" className="hover:text-primary-foreground/80 transition-colors">
                  1-800-123-4567
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 pt-8">
          {/* Links */}
          <div className="flex flex-wrap gap-4 text-sm mb-4 text-primary-foreground/80">
            <Link href="#" className="hover:text-primary-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary-foreground transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-primary-foreground transition-colors">
              Cookie Policy
            </Link>
            <Link href="#" className="hover:text-primary-foreground transition-colors">
              Sitemap
            </Link>
          </div>

          {/* Copyright */}
          <p className="text-sm text-primary-foreground/60">
            © 2024 HomeTech. All rights reserved. | Premium appliances on flexible EMI
          </p>
        </div>
      </div>
    </footer>
  )
}
