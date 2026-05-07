"use client";

import { useState, useEffect } from "react";
import { MOCK_NEWS, NewsEvent } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BrainCircuit, Zap, Target, ArrowRight } from "lucide-react";

export default function SniperBot() {
  const [events, setEvents] = useState<NewsEvent[]>([]);
  const [isScanning, setIsScanning] = useState(true);

  // Simulate incoming news events progressively
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < MOCK_NEWS.length) {
        setEvents(prev => [MOCK_NEWS[index], ...prev]);
        index++;
      }
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8 max-w-[1600px] mx-auto min-h-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <BrainCircuit className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight">AI Sniper Engine</h1>
          </div>
          <p className="text-muted-foreground text-lg">Autonomous event-driven trading system.</p>
        </div>
        
        <div className="flex items-center gap-3 bg-card border rounded-full px-4 py-2 shadow-sm">
          <div className={`h-3 w-3 rounded-full ${isScanning ? 'bg-primary animate-pulse' : 'bg-destructive'}`} />
          <span className="text-sm font-semibold tracking-wider font-mono uppercase text-muted-foreground">
            {isScanning ? "Scanning Web & OnChain..." : "System Paused"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left Col: Stream */}
        <div className="xl:col-span-2 space-y-6">
           <h3 className="text-xl font-bold">Realtime Intelligence Stream</h3>
           
           <div className="space-y-4">
             {events.length === 0 && (
                <div className="text-center p-12 bg-muted/20 border rounded-xl border-dashed">
                  <ActivityIndicator />
                  <p className="mt-4 text-muted-foreground font-mono text-sm">Listening for market-moving events...</p>
                </div>
             )}
             {events.filter(Boolean).map((event, i) => (
               <Card key={event.id} className="border-l-4 border-l-primary animate-in fade-in slide-in-from-top-4 duration-500">
                 <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row">
                       {/* News source part */}
                       <div className="p-6 flex-1 border-b md:border-b-0 md:border-r bg-muted/10">
                         <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                           <Zap className="h-4 w-4 text-yellow-500" />
                           {event.source} • {event.time}
                         </div>
                         <h4 className="text-lg font-medium leading-relaxed">{event.headline}</h4>
                       </div>
                       
                       {/* AI Analysis part */}
                       <div className="p-6 md:w-[350px] bg-card flex flex-col justify-center">
                          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                             <Target className="h-4 w-4" /> AI Analysis
                          </div>
                          
                          <div className="space-y-3">
                            <div className="flex justify-between items-center text-sm">
                              <span className="text-muted-foreground">Sentiment:</span>
                              <Badge variant={event.sentiment === 'Bullish' ? 'default' : 'destructive'} className="bg-opacity-20">
                                {event.sentiment}
                              </Badge>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                              <span className="text-muted-foreground">Market:</span>
                              <span className="font-mono text-xs">{event.marketId}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                              <span className="text-muted-foreground">Est. Probability:</span>
                              <span className="font-mono font-bold text-lg text-primary">{(event.projectedProbability! * 100).toFixed(0)}%</span>
                            </div>
                          </div>
                          
                          <div className="mt-6 pt-4 border-t flex items-center justify-between">
                            <div className="font-bold text-sm tracking-widest uppercase">Action</div>
                            <div className={`px-4 py-1.5 rounded-sm font-mono font-bold text-sm ${
                              event.action?.includes('BUY') ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
                            }`}>
                              {event.action}
                            </div>
                          </div>
                       </div>
                    </div>
                 </CardContent>
               </Card>
             ))}
           </div>
        </div>

        {/* Right Col: Bot Stats */}
        <div className="space-y-6">
           <Card>
             <CardHeader className="pb-4">
               <CardTitle>Engine Performance</CardTitle>
               <CardDescription>Simulated all-time statistics</CardDescription>
             </CardHeader>
             <CardContent className="space-y-6">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Total Auto-Trades</div>
                  <div className="text-3xl font-mono tracking-tighter">1,042</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Win Rate</div>
                  <div className="text-3xl font-mono tracking-tighter text-primary">68.4%</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Avg Execution Latency</div>
                  <div className="text-3xl font-mono tracking-tighter">42ms</div>
                </div>
             </CardContent>
           </Card>
           
           <Card>
             <CardHeader className="pb-4 border-b">
               <CardTitle className="text-base">Data Sources</CardTitle>
             </CardHeader>
             <CardContent className="pt-4 space-y-3 font-mono text-sm">
                <div className="flex justify-between text-muted-foreground items-center">
                  <span>Twitter API</span>
                  <Badge variant="outline" className="bg-primary/10 text-primary border-none">Connected</Badge>
                </div>
                <div className="flex justify-between text-muted-foreground items-center">
                  <span>SEC Filings RSS</span>
                  <Badge variant="outline" className="bg-primary/10 text-primary border-none">Connected</Badge>
                </div>
                <div className="flex justify-between text-muted-foreground items-center">
                  <span>Polygon RPC</span>
                  <Badge variant="outline" className="bg-primary/10 text-primary border-none">Connected</Badge>
                </div>
             </CardContent>
           </Card>
        </div>

      </div>
    </div>
  );
}

function ActivityIndicator() {
  return (
    <div className="flex justify-center items-center gap-1">
      <div className="w-2 h-8 bg-primary/40 animate-pulse rounded-full" />
      <div className="w-2 h-12 bg-primary/60 animate-pulse delay-75 rounded-full" />
      <div className="w-2 h-16 bg-primary animate-pulse delay-150 rounded-full" />
      <div className="w-2 h-12 bg-primary/60 animate-pulse delay-200 rounded-full" />
      <div className="w-2 h-8 bg-primary/40 animate-pulse delay-300 rounded-full" />
    </div>
  )
}
