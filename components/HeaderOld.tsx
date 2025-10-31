"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Search, Menu, X } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <a href="/">
                <h2 className="text-2xl font-bold text-slate-800 font-serif">
                Burmese Artisans
                </h2>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-slate-600 hover:text-red-500 transition-colors font-medium">
              Home
            </a>
            <a href="/products" className="text-slate-600 hover:text-red-500 transition-colors font-medium">
              Products
            </a>
            <a href="/about" className="text-slate-600 hover:text-red-500 transition-colors font-medium">
              About
            </a>
            <a href="/blog" className="text-slate-600 hover:text-red-500 transition-colors font-medium">
              Blog
            </a>
            <a href="/contact" className="text-slate-600 hover:text-red-500 transition-colors font-medium">
              Contact
            </a>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5" />
            </Button>
            
            {/* Mobile Menu Button */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col space-y-3">
              <a href="#home" className="text-slate-600 hover:text-red-500 transition-colors font-medium">
                Home
              </a>
              <a href="/products" className="text-slate-600 hover:text-red-500 transition-colors font-medium">
                Products
              </a>
              <a href="/about" className="text-slate-600 hover:text-red-500 transition-colors font-medium">
                About
              </a>
              <a href="/blog" className="text-slate-600 hover:text-red-500 transition-colors font-medium">
                Blog
              </a>
              <a href="/contact" className="text-slate-600 hover:text-red-500 transition-colors font-medium">
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
