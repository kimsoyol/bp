

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function WhatsNew() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-4xl font-bold text-slate-800 font-serif">What's New</h2>
            <p className="text-slate-600 mt-2">New drops from Yangon, Mandalay, Bagan</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Stories & Guides */}
          <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg overflow-hidden">
            <CardHeader className="pb-4">
              <div className="w-full h-48 bg-amber-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-amber-100 transition-colors">
                <span className="text-6xl">🏯</span>
              </div>
              <CardTitle className="text-2xl font-semibold text-slate-800 group-hover:text-primary transition-colors">
                Stories of Craft
              </CardTitle>
              <CardDescription className="text-slate-600">
                Meet artisans, learn techniques, explore Myanmar’s craft heritage
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Button variant="link" className="text-primary p-0 hover:opacity-80">
                Explore articles <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>

          {/* Limited Edition */}
          <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg overflow-hidden">
            <CardHeader className="pb-4">
              <div className="w-full h-48 bg-amber-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-amber-100 transition-colors">
                <span className="text-6xl">🌟</span>
              </div>
              <CardTitle className="text-2xl font-semibold text-slate-800 group-hover:text-primary transition-colors">
                Limited Edition
              </CardTitle>
              <CardDescription className="text-slate-600">
                Exclusive runs with unique finishes and premium materials
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Button variant="link" className="text-primary p-0 hover:opacity-80">
                Shop limited <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}


