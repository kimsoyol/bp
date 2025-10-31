
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const collections = [
  { id: 1, title: "Textiles", desc: "Handwoven scarves & cushions", emoji: "🧶" },
  { id: 2, title: "Ceramics", desc: "Glazed mugs & bowls", emoji: "🏺" },
  { id: 3, title: "Woodcraft", desc: "Teak spoons & decor", emoji: "🪵" },
  { id: 4, title: "Jewelry", desc: "Silver, gold leaf, gemstones", emoji: "💍" }
]

export default function ShopCollections() {
  return (
    <section className="py-20 bg-amber-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-800 font-serif">Burmese Collections</h2>
          <p className="text-slate-600 mt-2">Browse crafts from Myanmar</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {collections.map((c) => (
            <Card key={c.id} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg">
              <CardHeader className="pb-4">
                <div className="w-full h-40 bg-white rounded-lg flex items-center justify-center border border-amber-200 mb-4">
                  <span className="text-6xl">{c.emoji}</span>
                </div>
                <CardTitle className="text-xl text-slate-800">{c.title}</CardTitle>
                <CardDescription className="text-slate-600">{c.desc}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}


