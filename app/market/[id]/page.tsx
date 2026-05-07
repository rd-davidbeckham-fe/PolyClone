"use client";

import { useMemo, use } from "react";
import { MOCK_MARKETS, Market } from "@/lib/data";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function MarketDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const market = useMemo(() => MOCK_MARKETS.find(m => m.id === resolvedParams.id), [resolvedParams.id]);

  if (!market) {
    return <div className="p-8 text-center text-muted-foreground">Market not found</div>;
  }

  return (
    <div className="p-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Left Column: Info & Chart */}
      <div className="lg:col-span-2 space-y-6">
        <div className="flex items-start gap-4">
          <img src={market.imageUrl} alt={market.category} className="w-16 h-16 rounded-lg object-cover border" />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{market.category}</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight mb-2">{market.title}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
               <span className="font-mono">$ {(market.volume / 1000000).toFixed(1)}M Vol</span>
               <span className="font-mono">$ {(market.liquidity / 1000000).toFixed(1)}M Liq</span>
               <span>Resolve: {new Date(market.resolveDate).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-baseline justify-between">
               <div className="flex items-baseline gap-2">
                 <span className="text-4xl font-bold font-mono tracking-tighter text-primary">{Math.round(market.yesPrice * 100)}%</span>
                 <span className="text-muted-foreground font-semibold">YES</span>
               </div>
               <div className="flex gap-2">
                 {/* Empty for spacing or time selectors */}
                 <Badge variant="outline">1M</Badge>
                 <Badge variant="secondary">All</Badge>
               </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={market.history}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00ff88" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00ff88" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" hide />
                  <YAxis 
                    domain={[0, 1]} 
                    tickFormatter={(val) => `${Math.round(val * 100)}%`} 
                    orientation="right" 
                    axisLine={false} 
                    tickLine={false}
                    tick={{ fill: '#6b7280', fontSize: 12 }}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                    formatter={(value: any) => [`${Math.round((value as number) * 100)}%`, 'Price']}
                    labelStyle={{ color: '#9ca3af' }}
                  />
                  <Area 
                    type="stepAfter" 
                    dataKey="price" 
                    stroke="#00ff88" 
                    strokeWidth={2} 
                    fillOpacity={1} 
                    fill="url(#colorPrice)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <div className="pt-4 space-y-4">
           <h3 className="font-semibold text-xl">About this market</h3>
           <p className="text-muted-foreground leading-relaxed">
             {market.description}
           </p>
        </div>
      </div>

      {/* Right Column: Trading Sidebar */}
      <div className="space-y-6">
        
        {/* Trade UI */}
        <Card>
          <Tabs defaultValue="buy" className="w-full">
            <TabsList className="w-full grid grid-cols-2 rounded-t-lg rounded-b-none border-b h-12">
              <TabsTrigger value="buy" className="font-semibold text-sm">Buy</TabsTrigger>
              <TabsTrigger value="sell" className="font-semibold text-sm">Sell</TabsTrigger>
            </TabsList>
            <TabsContent value="buy" className="p-4 pt-4 m-0">
               <div className="grid grid-cols-2 gap-2 mb-6">
                 <Button variant="yes" className="h-14 flex flex-col justify-center gap-1">
                   <span>Yes</span>
                   <span className="font-mono font-bold">${market.yesPrice.toFixed(2)}</span>
                 </Button>
                 <Button variant="no" className="h-14 flex flex-col justify-center gap-1 opacity-60 hover:opacity-100">
                   <span>No</span>
                   <span className="font-mono font-bold">${market.noPrice.toFixed(2)}</span>
                 </Button>
               </div>

               <div className="space-y-4">
                 <div>
                   <label className="text-xs font-semibold text-muted-foreground mb-1 block uppercase tracking-wider">Amount</label>
                   <div className="relative">
                     <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                     <Input type="number" placeholder="0" className="pl-6 font-mono text-lg" defaultValue="100" />
                   </div>
                 </div>
                 
                 <div className="bg-muted/30 p-3 rounded-lg border space-y-2 text-sm">
                   <div className="flex justify-between">
                     <span className="text-muted-foreground">Est. Shares</span>
                     <span className="font-mono font-medium">{(100 / market.yesPrice).toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between font-semibold text-primary">
                     <span>Potential Return</span>
                     <span className="font-mono">${(100 / market.yesPrice).toFixed(2)} (+{Math.round(((1 / market.yesPrice) - 1) * 100)}%)</span>
                   </div>
                 </div>

                 <Button className="w-full h-12 font-bold text-lg" variant="default">
                   Log In to Trade
                 </Button>
               </div>
            </TabsContent>
            <TabsContent value="sell" className="p-4 m-0">
                <div className="text-center text-muted-foreground py-8">
                  You don't hold any positions.
                </div>
            </TabsContent>
          </Tabs>
        </Card>

        {/* Orderbook */}
        <Card>
          <CardHeader className="py-4 border-b">
            <CardTitle className="text-base font-semibold">Orderbook</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
             <div className="flex border-b text-xs font-semibold text-muted-foreground uppercase tracking-wider bg-muted/20">
               <div className="flex-1 p-2 text-right">Size</div>
               <div className="flex-1 p-2 text-center">Price</div>
               <div className="flex-1 p-2 text-left">Size</div>
             </div>
             
             {/* YES / NO pairs (simulated) */}
             <div className="flex">
               {/* Left: NO side (Asks implicitly if looking from YES perspective, but in PM, YES and NO are separate. Orderbook usually shows YES bids vs YES asks. We'll simulate a YES limit orderbook) */}
               <div className="flex-1">
                 {market.orderBook.yes.map((level, i) => (
                   <div key={i} className="flex px-2 py-1 text-sm hover:bg-muted/50 cursor-pointer relative">
                      <div className="absolute inset-y-0 right-0 bg-primary/10" style={{ width: `${Math.min(100, level.size / 200)}%` }}></div>
                      <div className="flex-1 text-right font-mono pr-4 text-muted-foreground z-10">{level.size.toLocaleString()}</div>
                      <div className="text-primary font-mono font-bold z-10">{level.price.toFixed(2)}</div>
                   </div>
                 ))}
               </div>
               <div className="flex-1 border-l">
                 {market.orderBook.no.map((level, i) => (
                   <div key={i} className="flex px-2 py-1 text-sm hover:bg-muted/50 cursor-pointer relative">
                      <div className="absolute inset-y-0 left-0 bg-destructive/10" style={{ width: `${Math.min(100, level.size / 200)}%` }}></div>
                      <div className="text-destructive font-mono font-bold pl-4 z-10">{level.price.toFixed(2)}</div>
                      <div className="flex-1 text-left font-mono pl-4 text-muted-foreground z-10">{level.size.toLocaleString()}</div>
                   </div>
                 ))}
               </div>
             </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
