import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-amber-50 to-stone-100 flex items-center">
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-slate-800 font-serif leading-tight">
                Handcrafted by Burmese Artisans
              </h1>
              <p className="text-xl text-slate-600 font-light leading-relaxed">
                Textiles, ceramics, woodcraft and more—crafted across Myanmar
              </p>
            </div>
            
            <Button size="lg" className="px-8 py-3 text-lg">
              Shop Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Image Placeholder */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md h-80 bg-white rounded-xl shadow-2xl flex items-center justify-center border border-amber-200">
              <div className="text-center space-y-4">
                <div className="text-6xl">🧶</div>
                <p className="text-slate-600 text-lg font-medium">
                  Textiles • Ceramics • Woodcraft • Jewelry
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
