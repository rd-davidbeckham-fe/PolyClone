import Link from "next/link";
import { Activity, LayoutDashboard, LineChart, Cpu, Wallet, Search, Coins } from "lucide-react";
import { Button } from "../ui/button";

export function Sidebar() {
  return (
    <div className="w-64 border-r bg-card flex flex-col h-full">
      <div className="p-4 flex items-center gap-2 border-b">
        <Activity className="h-6 w-6 text-primary" />
        <span className="font-bold text-xl tracking-tight">PolyClone</span>
      </div>
      
      <div className="p-4 flex-1">
        <div className="space-y-1">
          <Link href="/">
            <Button variant="ghost" className="w-full justify-start gap-2">
              <LayoutDashboard className="h-4 w-4" />
              Markets
            </Button>
          </Link>
          <Link href="/portfolio">
            <Button variant="ghost" className="w-full justify-start gap-2">
              <Wallet className="h-4 w-4" />
              Portfolio
            </Button>
          </Link>
          <Link href="/sniper">
            <Button variant="ghost" className="w-full justify-start gap-2">
              <Cpu className="h-4 w-4 text-primary" />
              AI Sniper Bot
            </Button>
          </Link>
        </div>

        <div className="mt-8">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-2">Categories</h4>
          <div className="space-y-1">
            {["Crypto", "Politics", "Sports", "Economy"].map((cat) => (
               <Button key={cat} variant="ghost" className="w-full justify-start text-sm">
                 {cat}
               </Button>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}

export function Header() {
  return (
    <header className="h-16 border-b bg-background flex items-center justify-between px-6">
      <div className="flex bg-muted/50 rounded-lg px-3 py-2 w-96 items-center gap-2 border">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input 
          type="text" 
          placeholder="Search markets..." 
          className="bg-transparent border-none outline-none text-sm w-full"
        />
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium text-sm">
           <Coins className="h-4 w-4" />
           1,245.50 USDC
        </div>
        <Button>Connect Wallet</Button>
      </div>
    </header>
  );
}
