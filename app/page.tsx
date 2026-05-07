import Link from "next/link";
import { MOCK_MARKETS } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Trending Markets</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_MARKETS.map((market) => (
          <Link href={`/market/${market.id}`} key={market.id}>
            <Card className="hover:border-primary/50 transition-colors h-full flex flex-col cursor-pointer overflow-hidden group">
              <div className="p-5 flex-1">
                <div className="flex items-center justify-between mb-3">
                   <div className="flex items-center gap-2">
                     <img src={market.imageUrl} alt={market.category} className="w-6 h-6 rounded-full" />
                     <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{market.category}</span>
                   </div>
                   <Badge variant="secondary" className="font-mono text-xs">${(market.volume / 1000000).toFixed(1)}M Vol</Badge>
                </div>
                <h3 className="font-semibold text-lg leading-tight mb-2 group-hover:underline underline-offset-2">
                  {market.title}
                </h3>
              </div>
              
              <div className="border-t bg-muted/30 p-2 flex gap-2">
                <div className="flex-1 flex flex-col items-center justify-center bg-primary/10 text-primary rounded-md p-2">
                  <span className="text-xs font-semibold">YES</span>
                  <span className="font-mono font-bold text-lg">${market.yesPrice.toFixed(2)}</span>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center bg-destructive/10 text-destructive rounded-md p-2">
                  <span className="text-xs font-semibold">NO</span>
                  <span className="font-mono font-bold text-lg">${market.noPrice.toFixed(2)}</span>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
