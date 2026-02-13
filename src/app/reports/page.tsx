
"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ChartConfig, 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent
} from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, Line, LineChart, ResponsiveContainer, YAxis } from "recharts";
import { BarChart3, TrendingUp, Users, Clock } from "lucide-react";

const weeklyData = [
  { day: "Mon", count: 45 },
  { day: "Tue", count: 52 },
  { day: "Wed", count: 38 },
  { day: "Thu", count: 65 },
  { day: "Fri", count: 48 },
  { day: "Sat", count: 12 },
  { day: "Sun", count: 8 },
];

const hourlyData = [
  { time: "08:00", active: 5 },
  { time: "10:00", active: 22 },
  { time: "12:00", active: 28 },
  { time: "14:00", active: 15 },
  { time: "16:00", active: 30 },
  { time: "18:00", active: 12 },
  { time: "20:00", active: 4 },
];

const chartConfig = {
  count: {
    label: "Total Visitors",
    color: "hsl(var(--primary))",
  },
  active: {
    label: "Concurrent Users",
    color: "hsl(var(--accent))",
  }
} satisfies ChartConfig;

export default function ReportsPage() {
  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="space-y-1">
        <h2 className="text-3xl font-bold tracking-tight">Usage Reports</h2>
        <p className="text-muted-foreground">Analytical overview of laboratory utilization and occupancy trends.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Peak Usage", value: "30 Persons", sub: "Mon @ 14:00", icon: Users },
          { title: "Avg. Duration", value: "85 Mins", sub: "Per student", icon: Clock },
          { title: "Total Entries", value: "482", sub: "This month", icon: TrendingUp },
          { title: "Utilization", value: "72%", sub: "Efficiency", icon: BarChart3 },
        ].map((stat, i) => (
          <Card key={i} className="border-border/50 bg-card/20">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <span className="text-[10px] font-bold text-green-500 uppercase">+12%</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.title}</p>
              <p className="text-[10px] text-muted-foreground/60 mt-1">{stat.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border/50 bg-card/20">
          <CardHeader>
            <CardTitle className="text-base">Weekly Traffic Distribution</CardTitle>
            <CardDescription>Comparison of total daily entries across the week.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart data={weeklyData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="count" fill="var(--color-count)" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card/20">
          <CardHeader>
            <CardTitle className="text-base">Real-time Utilization Trend</CardTitle>
            <CardDescription>Average concurrent occupancy per hour.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <LineChart data={hourlyData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line 
                  type="monotone" 
                  dataKey="active" 
                  stroke="var(--color-active)" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: "var(--color-active)", strokeWidth: 2, stroke: "hsl(var(--card))" }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
