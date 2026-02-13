
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Users, AlertTriangle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface OccupancyMetricProps {
  count: number;
  max: number;
  isAuthorized: boolean;
}

export function OccupancyMetric({ count, max, isAuthorized }: OccupancyMetricProps) {
  const percentage = (count / max) * 100;
  const isNearCapacity = percentage >= 80;
  const isOverCapacity = percentage >= 100;

  return (
    <Card className="overflow-hidden border-primary/20 bg-card/50 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Live Lab Occupancy
        </CardTitle>
        <Users className="h-4 w-4 text-primary" />
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-6xl font-bold tracking-tighter text-primary">
              {count}
            </span>
            <span className="text-xl text-muted-foreground font-medium">
              / {max}
            </span>
          </div>
          <div className="text-right space-y-2">
            {!isAuthorized && count > 0 && (
              <Badge variant="destructive" className="animate-pulse gap-1">
                <AlertTriangle className="h-3 w-3" />
                Unauthorized Use
              </Badge>
            )}
            {isAuthorized && count > 0 && (
              <Badge variant="outline" className="text-green-500 border-green-500 gap-1">
                <CheckCircle2 className="h-3 w-3" />
                Scheduled Class
              </Badge>
            )}
          </div>
        </div>
        
        <div className="mt-8 space-y-2">
          <div className="flex justify-between text-xs font-medium">
            <span className={cn(
              isOverCapacity ? "text-destructive" : isNearCapacity ? "text-yellow-500" : "text-muted-foreground"
            )}>
              {isOverCapacity ? "Capacity Exceeded" : isNearCapacity ? "Nearing Capacity" : "Optimal Space"}
            </span>
            <span className="text-muted-foreground">{Math.round(percentage)}% filled</span>
          </div>
          <Progress 
            value={Math.min(percentage, 100)} 
            className={cn(
              "h-2",
              isOverCapacity ? "bg-destructive/20" : isNearCapacity ? "bg-yellow-500/20" : ""
            )}
          />
        </div>
      </CardContent>
    </Card>
  );
}
