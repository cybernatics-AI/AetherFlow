import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { ArrowLeft } from "lucide-react"

export default function TradingPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Mobile Header */}
      <header className="flex items-center justify-between p-4 bg-slate-800">
        <Link href="/">
          <Button variant="ghost" size="sm" className="text-white hover:bg-slate-700">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div className="flex items-center gap-4">
          <span className="text-sm">1:49 AM</span>
          <span className="text-sm">EN</span>
        </div>
      </header>

      <div className="p-4 max-w-sm mx-auto">
        {/* Tab Navigation */}
        <div className="flex mb-6">
          <Button className="flex-1 bg-orange-600 hover:bg-orange-700 rounded-r-none">NFTs</Button>
          <Button variant="outline" className="flex-1 border-slate-600 text-slate-300 rounded-l-none bg-transparent">
            Derivatives
          </Button>
        </div>

        <div className="space-y-4">
          <Card className="bg-slate-800 border-slate-600">
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3">Select Contract</h3>
              <Select defaultValue="buy-sell">
                <SelectTrigger className="w-full bg-slate-700 border-slate-600">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="buy-sell">Buy/Sell</SelectItem>
                  <SelectItem value="hold">Hold</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-600">
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-sm text-slate-400 mb-1 block">Price</label>
                  <div className="flex items-center">
                    <span className="text-lg mr-2">$</span>
                    <Input type="number" className="bg-slate-700 border-slate-600 text-right" placeholder="0" />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-slate-400 mb-1 block">Quantity</label>
                  <Input type="number" className="bg-slate-700 border-slate-600 text-right" placeholder="0" />
                </div>
              </div>

              {/* Price Chart */}
              <div className="mb-4">
                <svg className="w-full h-16" viewBox="0 0 200 50">
                  <path d="M10 40 Q50 20 80 30 T150 25 T190 20" stroke="#10b981" strokeWidth="2" fill="none" />
                </svg>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Market Depth</h4>
                <svg className="w-full h-16" viewBox="0 0 200 50">
                  <path d="M10 35 Q60 15 100 25 T190 30" stroke="#06b6d4" strokeWidth="2" fill="none" />
                </svg>
                <div className="text-xs text-slate-400 mt-2">06/22/2025</div>
              </div>
            </CardContent>
          </Card>

          <Button className="w-full bg-orange-600 hover:bg-orange-700">Execute Trade</Button>
        </div>

        <div className="flex gap-2 mt-6">
          <Link href="/home" className="flex-1">
            <Button variant="outline" className="w-full border-orange-600 text-orange-400 bg-transparent">
              Home
            </Button>
          </Link>
          <Link href="/rewards" className="flex-1">
            <Button variant="outline" className="w-full border-orange-600 text-orange-400 bg-transparent">
              Rewards
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
