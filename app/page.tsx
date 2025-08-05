import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="flex items-center justify-between p-6 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-full"></div>
          </div>
          <span className="text-xl font-semibold">Aetherflow</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm">Admin</span>
          <Select defaultValue="en">
            <SelectTrigger className="w-16 bg-slate-800 border-slate-600">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">EN</SelectItem>
              <SelectItem value="es">ES</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </header>

      <div className="p-6">
        <h1 className="text-3xl font-bold mb-8 text-amber-200">Real-Time Traffic Optimization Dashboard</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Stats */}
          <div className="space-y-4">
            <Card className="bg-teal-900/50 border-teal-700">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-orange-500 rounded-lg"></div>
                  <div>
                    <div className="text-sm text-teal-200">Opt. in</div>
                    <div className="font-semibold">Data Sharing</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-teal-900/50 border-teal-700">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <div>
                    <div className="text-sm text-teal-200">CO2x Saved</div>
                    <div className="font-semibold text-xl">24%</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-teal-900/50 border-teal-700">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div>
                    <div className="text-sm text-teal-200">Active Vehicles</div>
                    <div className="font-semibold text-xl">1482</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Center Column - Network Visualization */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-800/50 border-slate-600 h-80">
              <CardContent className="p-4 h-full">
                <div className="relative h-full">
                  {/* Network visualization placeholder */}
                  <svg className="w-full h-full" viewBox="0 0 300 200">
                    <path d="M50 150 Q100 50 150 100 T250 80" stroke="#f97316" strokeWidth="3" fill="none" />
                    <path d="M50 100 Q120 180 200 120 T280 100" stroke="#10b981" strokeWidth="3" fill="none" />
                    <circle cx="150" cy="100" r="4" fill="#06b6d4" />
                    <circle cx="100" cy="80" r="3" fill="#06b6d4" />
                    <circle cx="200" cy="120" r="3" fill="#06b6d4" />
                  </svg>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Controls */}
          <div className="space-y-4">
            <Card className="bg-orange-900/50 border-orange-700">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">Home</span>
                  <Switch defaultChecked />
                </div>
                <div className="text-sm text-orange-200 mb-2">OPS Status: Active</div>
                <Button className="w-full bg-orange-600 hover:bg-orange-700">Claim Rewards</Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          {/* Traffic Light Control */}
          <Card className="bg-slate-800/50 border-slate-600">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4">Traffic Light Control</h3>
              <div className="flex items-center gap-4 mb-4">
                <Select defaultValue="intersection14">
                  <SelectTrigger className="w-48 bg-slate-700 border-slate-600">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="intersection14">Intersection 14</SelectItem>
                    <SelectItem value="intersection15">Intersection 15</SelectItem>
                  </SelectContent>
                </Select>
                <Badge variant="destructive">Congested</Badge>
                <span className="text-sm text-slate-400">10AM</span>
              </div>
              <div className="flex gap-4">
                <Button className="bg-orange-600 hover:bg-orange-700">Save Changes</Button>
                <Button variant="outline" className="border-slate-600 text-slate-300 bg-transparent">
                  Gave Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Navigation Links */}
        <div className="flex gap-4 mt-8">
          <Link href="/home">
            <Button
              variant="outline"
              className="border-orange-600 text-orange-400 hover:bg-orange-600 hover:text-white bg-transparent"
            >
              Home View
            </Button>
          </Link>
          <Link href="/rewards">
            <Button
              variant="outline"
              className="border-orange-600 text-orange-400 hover:bg-orange-600 hover:text-white bg-transparent"
            >
              Rewards View
            </Button>
          </Link>
          <Link href="/trading">
            <Button
              variant="outline"
              className="border-orange-600 text-orange-400 hover:bg-orange-600 hover:text-white bg-transparent"
            >
              Trading View
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
