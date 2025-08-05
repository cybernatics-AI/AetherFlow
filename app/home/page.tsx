import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Mobile Header */}
      <header className="flex items-center justify-between p-4 bg-orange-600">
        <Link href="/">
          <Button variant="ghost" size="sm" className="text-white hover:bg-orange-700">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <span className="text-sm">4:01</span>
        <div className="w-6"></div>
      </header>

      <div className="p-4 max-w-sm mx-auto">
        <div className="bg-orange-600 rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">Home</h1>
            <Switch defaultChecked />
          </div>

          <Card className="bg-slate-800 border-slate-600 mb-4">
            <CardContent className="p-4">
              <div className="text-orange-400 font-semibold mb-1">Opt-In for</div>
              <div className="text-orange-400 font-semibold">Data Sharing</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-600 mb-4">
            <CardContent className="p-4">
              <div className="text-sm text-slate-400 mb-1">
                Last Upload: <span className="text-xs">As ago</span>
              </div>
              <div className="text-2xl font-bold">00:05 ago</div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-600">
            <CardContent className="p-4">
              <div className="text-sm text-orange-400 mb-3">
                Top 5 <span className="text-xs">Drivers Today</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">@Speedter</span>
                  <span className="text-orange-400 font-semibold">1</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">@FastLane</span>
                  <span className="text-orange-400 font-semibold">15</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">@GreenDriver</span>
                  <span className="text-orange-400 font-semibold">3</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">@CityCommuter</span>
                  <span className="text-orange-400 font-semibold">4</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex gap-2">
          <Link href="/rewards" className="flex-1">
            <Button className="w-full bg-orange-600 hover:bg-orange-700">Rewards</Button>
          </Link>
          <Link href="/trading" className="flex-1">
            <Button variant="outline" className="w-full border-orange-600 text-orange-400 bg-transparent">
              Trading
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
