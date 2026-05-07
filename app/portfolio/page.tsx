import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const MOCK_POSITIONS = [
  {
    marketId: "m-btc-100k",
    marketTitle: "Will Bitcoin reach $100k in 2026?",
    outcome: "YES",
    shares: 450,
    avgPrice: 0.62,
    currentPrice: 0.68,
    value: 306,
    pnl: 27,
    pnlPercent: 9.67
  },
  {
    marketId: "m-fed-rate-cut",
    marketTitle: "Fed rate cut in next meeting?",
    outcome: "NO",
    shares: 1200,
    avgPrice: 0.52,
    currentPrice: 0.58,
    value: 696,
    pnl: 72,
    pnlPercent: 11.53
  }
];

export default function Portfolio() {
  const totalValue = MOCK_POSITIONS.reduce((acc, p) => acc + p.value, 0);
  const totalPnl = MOCK_POSITIONS.reduce((acc, p) => acc + p.pnl, 0);
  
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Portfolio</h1>
        <p className="text-muted-foreground text-lg">Track your open positions and performance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-6">
            <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Total Value</div>
            <div className="text-4xl font-bold font-mono tracking-tighter">${totalValue.toFixed(2)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Available Cash</div>
            <div className="text-4xl font-bold font-mono tracking-tighter">$1,245.50</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Total PnL</div>
            <div className="text-4xl font-bold font-mono tracking-tighter text-primary">
               +${totalPnl.toFixed(2)}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="border-b bg-muted/20">
          <CardTitle>Open Positions</CardTitle>
        </CardHeader>
        <div className="divide-y">
          {MOCK_POSITIONS.map((pos, i) => (
            <div key={i} className="p-4 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-muted/10 transition-colors">
               <div className="max-w-md">
                 <h3 className="font-semibold text-lg line-clamp-1 mb-1">{pos.marketTitle}</h3>
                 <div className="flex gap-2">
                   <Badge variant="outline" className={pos.outcome === 'YES' ? 'text-primary border-primary/30' : 'text-destructive border-destructive/30'}>
                     {pos.outcome}
                   </Badge>
                   <span className="text-sm text-muted-foreground">{pos.shares} shares @ ${pos.avgPrice.toFixed(2)}</span>
                 </div>
               </div>
               
               <div className="flex items-center gap-8 text-right">
                 <div>
                   <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Value</div>
                   <div className="font-mono font-bold">${pos.value.toFixed(2)}</div>
                 </div>
                 <div>
                   <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">PnL</div>
                   <div className={`font-mono font-bold ${pos.pnl >= 0 ? "text-primary" : "text-destructive"}`}>
                     {pos.pnl >= 0 ? "+" : ""}${pos.pnl.toFixed(2)} ({pos.pnlPercent.toFixed(2)}%)
                   </div>
                 </div>
                 <Button variant="outline">Sell</Button>
               </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
