
"use client"

import { useOccupancy } from "@/lib/occupancy-store";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { History, Download, Filter, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { format } from "date-fns";

export default function HistoryPage() {
  const { logs } = useOccupancy();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight">Event History</h2>
          <p className="text-muted-foreground">Audit logs of every entry and exit event recorded by Arduino sensors.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
        </div>
      </div>

      <Card className="border-border/50 bg-card/20">
        <CardHeader>
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-primary" />
            <CardTitle>Activity Log</CardTitle>
          </div>
          <CardDescription>Chronological record of lab traffic.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow className="border-border/50 hover:bg-transparent">
                <TableHead>Event ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead>Occupancy After</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                    No logs found. Simulate some entries on the dashboard.
                  </TableCell>
                </TableRow>
              ) : (
                logs.map((log) => (
                  <TableRow key={log.id} className="border-border/30 hover:bg-muted/10 group">
                    <TableCell className="font-mono text-[10px] text-muted-foreground">{log.id}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className={`p-1 rounded-full ${log.type === 'entry' ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                          {log.type === 'entry' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                        </div>
                        <span className="capitalize font-medium text-foreground">{log.type}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {format(new Date(log.timestamp), 'MMM dd, yyyy - HH:mm:ss')}
                    </TableCell>
                    <TableCell className="font-semibold text-foreground">{log.countAfter} Persons</TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className="text-[10px] text-green-500 border-green-500/30">Success</Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
