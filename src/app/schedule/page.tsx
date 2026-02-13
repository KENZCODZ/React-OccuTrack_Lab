
"use client"

import { useOccupancy } from "@/lib/occupancy-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Plus, Trash2, Clock, User } from "lucide-react";

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function SchedulePage() {
  const { schedule } = useOccupancy();

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight">Lab Schedules</h2>
          <p className="text-muted-foreground">Manage recurring course times for authorized laboratory use.</p>
        </div>
        <Button className="gap-2 bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4" />
          Add Schedule
        </Button>
      </div>

      <Card className="border-border/50 bg-card/20 overflow-hidden">
        <CardHeader className="border-b border-border/50 bg-muted/20">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            <CardTitle>Current Semesters Schedule</CardTitle>
          </div>
          <CardDescription>Courses listed below are authorized for lab occupancy during specified times.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow className="hover:bg-transparent border-border/50">
                <TableHead className="w-[300px]">Course Name</TableHead>
                <TableHead>Instructor</TableHead>
                <TableHead>Day</TableHead>
                <TableHead>Time Slot</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {schedule.map((course) => (
                <TableRow key={course.id} className="border-border/30 hover:bg-muted/10 group">
                  <TableCell className="font-medium text-foreground">
                    <div className="flex flex-col">
                      <span>{course.name}</span>
                      <span className="text-[10px] text-muted-foreground uppercase font-semibold">ID: {course.id}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <User className="h-3 w-3" />
                      {course.instructor}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-secondary/50 font-medium">
                      {days[course.day]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {course.startTime} - {course.endTime}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive hover:bg-destructive/10">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-accent/10 bg-accent/5">
          <CardContent className="pt-6">
            <h4 className="font-semibold text-accent mb-2">Policy Note</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Occupancy detected outside these scheduled slots will be flagged as "Unauthorized Access" in the main dashboard. Ensure all labs are booked to avoid false security alerts.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
