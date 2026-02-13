
"use client"

import { useEffect } from "react";
import { OccupancyMetric } from "@/components/dashboard/occupancy-metric";
import { ArduinoSim } from "@/components/dashboard/arduino-sim";
import { useOccupancy } from "@/lib/occupancy-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Bell, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight, 
  AlertCircle 
} from "lucide-react";
import { format } from "date-fns";

export default function Dashboard() {
  const { count, maxCapacity, logs, alerts, addEvent, isCurrentSessionAuthorized } = useOccupancy();
  const { toast } = useToast();

  useEffect(() => {
    if (alerts.length > 0) {
      toast({
        title: "Capacity Warning",
        description: alerts[0],
        variant: "destructive",
      });
    }
  }, [alerts, toast]);

  const isAuthorized = isCurrentSessionAuthorized();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Lab Dashboard</h2>
        <p className="text-muted-foreground">Real-time monitoring and unauthorized access detection.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <OccupancyMetric 
            count={count} 
            max={maxCapacity} 
            isAuthorized={isAuthorized} 
          />
          
          <div className="grid gap-6 sm:grid-cols-2">
            <ArduinoSim 
              onEntry={() => addEvent('entry')} 
              onExit={() => addEvent('exit')} 
            />
            
            <Card className="border-border/50 bg-card/20">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-primary" />
                  <CardTitle className="text-sm text-foreground">Status Alerts</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.length === 0 ? (
                    <p className="text-xs text-muted-foreground italic">No active capacity alerts.</p>
                  ) : (
                    alerts.slice(0, 3).map((alert, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-foreground bg-destructive/10 p-2 rounded-md border border-destructive/20">
                        <AlertCircle className="h-3 w-3 text-destructive" />
                        {alert}
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card className="border-border/50 bg-card/20">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <CardTitle className="text-sm">Recent Activity</CardTitle>
              </div>
              <Badge variant="outline" className="text-[10px] uppercase font-bold text-muted-foreground border-muted-foreground/30">Live Feed</Badge>
            </div>
            <CardDescription className="text-xs">Sensor log stream</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[400px]">
              <div className="space-y-1 px-4 pb-4">
                {logs.length === 0 ? (
                  <div className="py-8 text-center text-xs text-muted-foreground">
                    Waiting for sensor data...
                  </div>
                ) : (
                  logs.map((log) => (
                    <div key={log.id} className="flex items-center justify-between py-3 border-b border-border/30 last:border-0 group">
                      <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded-full ${log.type === 'entry' ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                          {log.type === 'entry' ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-xs font-medium capitalize text-foreground">{log.type} detected</p>
                          <p className="text-[10px] text-muted-foreground">{format(new Date(log.timestamp), 'HH:mm:ss')}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-mono font-bold text-muted-foreground">CT: {log.countAfter}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
