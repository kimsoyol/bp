
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, ArrowRight } from "lucide-react"

const blogPosts = [
  {
    id: 1,
    title: "Tips for Better Handwriting",
    description: "Discover techniques to improve your handwriting and make your notes more beautiful.",
    date: "October 15, 2024",
    emoji: "📰",
    category: "Tips"
  },
  {
    id: 2,
    title: "New Product Launch",
    description: "Introducing our latest collection of eco-friendly stationery items.",
    date: "October 10, 2024",
    emoji: "✨",
    category: "News"
  },
  {
    id: 3,
    title: "Creative Journaling Ideas",
    description: "Get inspired with these creative journaling prompts and techniques.",
    date: "October 5, 2024",
    emoji: "🎯",
    category: "Inspiration"
  },
  {
    id: 4,
    title: "Stationery Trends 2024",
    description: "See what's hot and new for paper goods this year.",
    date: "October 1, 2024",
    emoji: "📈",
    category: "Trends"
  },
  {
    id: 5,
    title: "Sustainable Sourcing",
    description: "How we ensure our products are planet-friendly.",
    date: "September 25, 2024",
    emoji: "🌱",
    category: "Sustainability"
  },
]

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-slate-50 to-slate-100 py-20 mb-10">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-serif font-bold text-slate-800 mb-4">Our Blog</h1>
          <p className="text-slate-600 text-xl max-w-2xl">
            Tips, news, guides, and inspiration from the world of stationery and creative living.
          </p>
        </div>
      </section>
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="w-full h-40 bg-slate-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-slate-100 transition-colors">
                    <span className="text-5xl">{post.emoji}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                      {post.category}
                    </Badge>
                    <div className="flex items-center text-sm text-slate-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      {post.date}
                    </div>
                  </div>
                  <CardTitle className="text-xl font-semibold text-slate-800 group-hover:text-red-500 transition-colors">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-slate-600 leading-relaxed">
                    {post.description}
                  </CardDescription>
                </CardContent>
                <CardContent className="pt-0">
                  <div className="flex items-center text-red-500 font-medium group-hover:text-red-600 transition-colors cursor-pointer">
                    Read More
                    <ArrowRight className="ml-1 h-4 w-4" />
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
