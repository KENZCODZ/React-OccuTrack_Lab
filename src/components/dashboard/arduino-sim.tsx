
"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { UserPlus, UserMinus, Cpu } from "lucide-react";

interface ArduinoSimProps {
  onEntry: () => void;
  onExit: () => void;
}

export function ArduinoSim({ onEntry, onExit }: ArduinoSimProps) {
  return (
    <Card className="border-accent/20 bg-card/30">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-accent" />
          <CardTitle className="text-sm">Sensor Simulation</CardTitle>
        </div>
        <CardDescription>Simulate Arduino IR beam break events</CardDescription>
      </CardHeader>
      <CardContent className="flex gap-2">
        <Button 
          variant="outline" 
          className="flex-1 gap-2 border-accent/40 hover:bg-accent/10 hover:text-accent"
          onClick={onEntry}
        >
          <UserPlus className="h-4 w-4" />
          Simulate Entry
        </Button>
        <Button 
          variant="outline" 
          className="flex-1 gap-2 border-accent/40 hover:bg-accent/10 hover:text-accent"
          onClick={onExit}
        >
          <UserMinus className="h-4 w-4" />
          Simulate Exit
        </Button>
      </CardContent>
    </Card>
  );
}
