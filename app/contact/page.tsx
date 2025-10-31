
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-serif font-bold text-slate-800">Contact Us</h1>
            <p className="mt-4 text-slate-600 text-lg">
              We’d love to hear from you. Send us a message and we’ll reply soon.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-slate-800">Get in touch</CardTitle>
                <CardDescription>Reach us via email, phone, or visit the studio.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3 text-slate-700">
                  <Mail className="h-5 w-5 text-slate-500 mt-0.5" />
                  <div>
                    <div className="font-medium">Email</div>
                    <div className="text-sm text-slate-500">hello@stationerystore.com</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-slate-700">
                  <Phone className="h-5 w-5 text-slate-500 mt-0.5" />
                  <div>
                    <div className="font-medium">Phone</div>
                    <div className="text-sm text-slate-500">+1 (555) 123-4567</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-slate-700">
                  <MapPin className="h-5 w-5 text-slate-500 mt-0.5" />
                  <div>
                    <div className="font-medium">Studio</div>
                    <div className="text-sm text-slate-500">221B Paper St, Craft City</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-slate-800">Send a message</CardTitle>
                <CardDescription>We usually respond within one business day.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-1">
                    <Input placeholder="First name" />
                  </div>
                  <div className="md:col-span-1">
                    <Input placeholder="Last name" />
                  </div>
                  <div className="md:col-span-2">
                    <Input type="email" placeholder="Email address" />
                  </div>
                  <div className="md:col-span-2">
                    <Input placeholder="Subject" />
                  </div>
                  <div className="md:col-span-2">
                    <Textarea placeholder="Your message" className="min-h-[140px]" />
                  </div>
                  <div className="md:col-span-2 flex justify-end">
                    <Button className="bg-red-500 hover:bg-red-600">
                      <Send className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}


