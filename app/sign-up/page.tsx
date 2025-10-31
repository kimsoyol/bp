"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card"
import { useAuth } from "@/lib/authProvider"
import { useRouter } from "next/navigation"


export default function SignUp() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const { signUp } = useAuth()
  const router = useRouter()

  const handleSubmit = (e) => {
    e.preventDefault()
    signUp()
    try {
      const dest = sessionStorage.getItem("postLoginRedirect") || "/"
      sessionStorage.removeItem("postLoginRedirect")
      window.location.hash = dest
    } catch {
      router.push('/')
    }
  }
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50">
      <Card className="w-full max-w-md shadow-xl border-0">
        <CardHeader>
          <CardTitle className="font-serif text-3xl">Sign Up</CardTitle>
          <CardDescription className="pt-2">Create your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <Input placeholder="Full name" required value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div>
              <Input type="email" placeholder="Email address" required value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div>
              <Input type="password" placeholder="Password" required value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            <Button type="submit" className="w-full bg-red-500 hover:bg-red-600 text-lg">Sign Up</Button>
            <div className="text-center pt-2 text-slate-500">
              Already have an account? <a href="#signin" className="text-red-500 font-medium hover:underline">Sign In</a>
            </div>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
