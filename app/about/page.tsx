
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-serif font-bold text-slate-800">About Us</h1>
            <p className="mt-4 text-slate-600 text-lg">
              Crafting beautiful stationery for creative minds since 2020.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <h2 className="text-3xl font-serif font-bold text-slate-800">Our Story</h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              We started with a simple belief: tools should inspire creation. From
              premium notebooks to elegant writing instruments, we curate goods that
              elevate everyday moments.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Every product we stock is handpicked for its craftsmanship, durability,
              and timeless design. We partner with small workshops and makers to bring
              you unique, sustainable pieces you will love to use.
            </p>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md h-80 bg-white rounded-xl shadow-xl flex items-center justify-center border border-slate-200">
              <div className="text-center space-y-4">
                <div className="text-6xl">📦</div>
                <p className="text-slate-600 text-lg font-medium">Thoughtfully Curated</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif font-bold text-slate-800 mb-8 text-center">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-800">
                  <span className="text-3xl">🌱</span> Sustainability
                </CardTitle>
                <CardDescription>Responsibly sourced materials and packaging.</CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-800">
                  <span className="text-3xl">🛠️</span> Craftsmanship
                </CardTitle>
                <CardDescription>Celebrating makers and time-honored techniques.</CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-800">
                  <span className="text-3xl">💡</span> Inspiration
                </CardTitle>
                <CardDescription>Tools that invite creativity every day.</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif font-bold text-slate-800 mb-8 text-center">Our Team</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {["Ava", "Mason", "Mia", "Liam"].map((name) => (
              <Card key={name} className="border-0 shadow-lg">
                <CardContent className="pt-6 flex flex-col items-center text-center gap-3">
                  <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center text-3xl">👤</div>
                  <div>
                    <div className="font-semibold text-slate-800">{name}</div>
                    <div className="text-sm text-slate-500">Team Member</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}


