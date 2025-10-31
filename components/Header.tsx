"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Search, Menu, X, User, LogIn, LogOut } from "lucide-react"
import { useCart } from "@/lib/cartProvider"
import Link from "next/link"
import { useAuth } from "@/lib/authProvider"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


export default function Header() {
      const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { isLoggedIn, signIn, signOut } = useAuth();
  const { itemsCount } = useCart();

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <h2 className="text-2xl font-bold text-slate-800 font-serif">
              Burmese Artisans
            </h2>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="/" className="text-slate-600 hover:text-primary transition-colors font-medium">
              Home
            </a>
            <a href="/products" className="text-slate-600 hover:text-primary transition-colors font-medium">
              Products
            </a>
            <a href="/about" className="text-slate-600 hover:text-primary transition-colors font-medium">
              About
            </a>
            <a href="/blog" className="text-slate-600 hover:text-primary transition-colors font-medium">
              Blog
            </a>
            <a href="/contact" className="text-slate-600 hover:text-primary transition-colors font-medium">
              Contact
            </a>
          </div>

          {/* Icons and Auth */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
            </Button>
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {itemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-[10px] leading-none px-1 py-0.5">
                    {itemsCount}
                  </span>
                )}
              </Button>
            </Link>

            {!isLoggedIn ? (
              <>
                <Button variant="outline" className="hidden md:inline-flex" onClick={() => window.location.href = '/sign-in'}>
                  <LogIn className="h-4 w-4 mr-2" /> Sign In
                </Button>
                <Button variant="default" className="hidden md:inline-flex" onClick={() => window.location.href = '/sign-up'}>
                  Sign Up
                </Button>
              </>
            ) : (
              <>
                 <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <User className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => window.location.href = '#profile'}>Profile</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => window.location.href = '#orders'}>My Orders</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => window.location.href = '#register-seller'}>Become a Seller</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuLabel>Dashboards</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => window.location.href = '#admin/dashboard'}>Admin</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => window.location.href = '#seller/dashboard'}>Seller</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={signOut}>
                      <LogOut className="h-4 w-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            )}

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
              {!isLoggedIn ? (
                <>
                  <Button variant="outline" className="w-full mt-4" onClick={() => { setIsMenuOpen(false); window.location.href = '#signin'; }}>
                    <LogIn className="h-4 w-4 mr-2" /> Sign In
                  </Button>
                  <Button variant="default" className="w-full mt-2" onClick={() => { setIsMenuOpen(false); window.location.href = '#signup'; }}>
                    Sign Up
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" className="w-full mt-4" onClick={() => { setIsMenuOpen(false); window.location.href = '#profile'; }}>
                    <User className="h-4 w-4 mr-2" /> Profile
                  </Button>
                  <Button variant="outline" className="w-full mt-2" onClick={() => { setIsMenuOpen(false); handleSignOut(); }}>
                    <LogOut className="h-4 w-4 mr-2" /> Sign Out
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

