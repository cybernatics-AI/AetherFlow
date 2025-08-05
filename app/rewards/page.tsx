import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function RewardsPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Mobile Header */}
      <header className="flex items-center justify-between p-4 bg-orange-600">
        <Link href="/">
          <Button variant="ghost" size="sm" className="text-white hover:bg-orange-700">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm">24₵</span>
          <span className="text-sm">143:30</span>
        </div>
        <div className="w-6"></div>
      </header>

      <div className="p-4 max-w-sm mx-auto">
        <div className="bg-orange-600 rounded-2xl p-6 mb-6">
          <h1 className="text-2xl font-bold mb-6">Rewards</h1>

          <Card className="bg-slate-800 border-slate-600 mb-4">
            <CardContent className="p-4">
              <div className="text-sm text-slate-400 mb-1">AETHER Balance</div>
              <div className="text-3xl font-bold">128.45</div>
            </CardContent>
          </Card>

          <Button className="w-full bg-orange-500 hover:bg-orange-600 mb-6">Claim Rewards</Button>

          <Card className="bg-slate-800 border-slate-600">
            <CardContent className="p-4">
              <div className="text-orange-400 font-semibold mb-3">Leaderboard</div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">@Speedster</span>
                  <span className="text-orange-400 font-semibold">15</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">@EcoRide</span>
                  <span className="text-orange-400 font-semibold">15</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">@FastLane</span>
                  <span className="text-orange-400 font-semibold">13</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">@GreenDriver</span>
                  <span className="text-orange-400 font-semibold">11</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex gap-2">
          <Link href="/home" className="flex-1">
            <Button variant="outline" className="w-full border-orange-600 text-orange-400 bg-transparent">
              Home
            </Button>
          </Link>
          <Link href="/trading" className="flex-1">
            <Button className="w-full bg-orange-600 hover:bg-orange-700">Trading</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
