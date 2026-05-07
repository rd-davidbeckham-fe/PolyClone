export type Category = "Crypto" | "Politics" | "Sports" | "Economy" | "Pop Culture";

export interface Market {
  id: string;
  title: string;
  description: string;
  category: Category;
  imageUrl?: string;
  volume: number;
  liquidity: number;
  yesPrice: number;
  noPrice: number;
  resolveDate: string;
  history: { time: string; price: number }[];
  orderBook: {
    yes: { price: number; size: number }[];
    no: { price: number; size: number }[];
  };
}

export interface NewsEvent {
  id: string;
  time: string;
  headline: string;
  source: string;
  sentiment: "Bullish" | "Bearish" | "Neutral";
  marketId?: string;
  projectedProbability?: number;
  action?: "BUY YES" | "BUY NO" | "HOLD";
}

// Generate some history data
const generateHistory = (startPrice: number, volatility: number = 0.05, periods: number = 30) => {
  let currentPrice = startPrice;
  const history = [];
  const now = new Date();
  
  for (let i = periods; i >= 0; i--) {
    history.push({
      time: new Date(now.getTime() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      price: Math.max(0.01, Math.min(0.99, currentPrice))
    });
    // Random walk
    currentPrice += (Math.random() - 0.5) * volatility;
  }
  return history;
};

export const MOCK_MARKETS: Market[] = [
  {
    id: "m-btc-100k",
    title: "Will Bitcoin reach $100k in 2026?",
    description: "This market will resolve to YES if the price of Bitcoin (BTC) reaches or exceeds $100,000 USD on Binance at any point before Dec 31, 2026.",
    category: "Crypto",
    imageUrl: "https://picsum.photos/seed/btc/200/200",
    volume: 15420000,
    liquidity: 2100000,
    yesPrice: 0.68,
    noPrice: 0.32,
    resolveDate: "2026-12-31T23:59:59Z",
    history: generateHistory(0.45, 0.08, 30),
    orderBook: {
      yes: [
        { price: 0.68, size: 1520 },
        { price: 0.67, size: 4500 },
        { price: 0.66, size: 12000 },
      ],
      no: [
        { price: 0.32, size: 800 },
        { price: 0.31, size: 3200 },
        { price: 0.30, size: 15000 },
      ]
    }
  },
  {
    id: "m-fed-rate-cut",
    title: "Fed rate cut in next meeting?",
    description: "Will the US Federal Reserve announce a rate cut at the next FOMC meeting?",
    category: "Economy",
    imageUrl: "https://picsum.photos/seed/fed/200/200",
    volume: 8500000,
    liquidity: 1200000,
    yesPrice: 0.42,
    noPrice: 0.58,
    resolveDate: "2026-06-15T18:00:00Z",
    history: generateHistory(0.30, 0.05, 30),
    orderBook: {
      yes: [
        { price: 0.42, size: 5000 },
        { price: 0.41, size: 8000 },
      ],
      no: [
        { price: 0.58, size: 4000 },
        { price: 0.57, size: 11000 },
      ]
    }
  },
  {
    id: "m-world-cup",
    title: "Brazil wins FIFA World Cup 2026?",
    description: "Resolves to YES if Brazil's Men's National Football Team wins the 2026 FIFA World Cup.",
    category: "Sports",
    imageUrl: "https://picsum.photos/seed/brazil/200/200",
    volume: 3200000,
    liquidity: 450000,
    yesPrice: 0.18,
    noPrice: 0.82,
    resolveDate: "2026-07-19T20:00:00Z",
    history: generateHistory(0.15, 0.02, 30),
    orderBook: {
      yes: [
        { price: 0.18, size: 500 },
        { price: 0.17, size: 1200 },
      ],
      no: [
        { price: 0.82, size: 3400 },
        { price: 0.81, size: 5000 },
      ]
    }
  },
  {
    id: "m-us-election",
    title: "Donald Trump wins US Election 2028?",
    description: "Resolves to YES if Donald Trump is elected President of the United States in 2028.",
    category: "Politics",
    imageUrl: "https://picsum.photos/seed/trump/200/200",
    volume: 45000000,
    liquidity: 5000000,
    yesPrice: 0.52,
    noPrice: 0.48,
    resolveDate: "2028-11-07T23:59:59Z",
    history: generateHistory(0.48, 0.04, 30),
    orderBook: {
      yes: [
        { price: 0.52, size: 12000 },
        { price: 0.51, size: 25000 },
      ],
      no: [
        { price: 0.48, size: 9000 },
        { price: 0.47, size: 18000 },
      ]
    }
  },
  {
    id: "m-eth-etf",
    title: "Solana ETF approved by Q3 2026?",
    description: "Resolves to YES if the SEC approves a spot Solana ETF for trading in the US before September 30, 2026.",
    category: "Crypto",
    imageUrl: "https://picsum.photos/seed/solana/200/200",
    volume: 12500000,
    liquidity: 1800000,
    yesPrice: 0.75,
    noPrice: 0.25,
    resolveDate: "2026-09-30T23:59:59Z",
    history: generateHistory(0.20, 0.1, 30),
    orderBook: {
      yes: [
        { price: 0.75, size: 4000 },
        { price: 0.74, size: 12000 },
      ],
      no: [
        { price: 0.25, size: 3000 },
        { price: 0.24, size: 8000 },
      ]
    }
  }
];

export const MOCK_NEWS: NewsEvent[] = [
  {
    id: "n1",
    time: "2 mins ago",
    headline: "Rumors circulating about major asset manager filing for Spot Solana ETF tomorrow.",
    source: "CryptoNewsBot",
    sentiment: "Bullish",
    marketId: "m-eth-etf",
    projectedProbability: 0.85,
    action: "BUY YES"
  },
  {
    id: "n2",
    time: "15 mins ago",
    headline: "Unemployment data slightly worse than expected, fueling rate cut hopes.",
    source: "MacroFeed",
    sentiment: "Bullish",
    marketId: "m-fed-rate-cut",
    projectedProbability: 0.55,
    action: "BUY YES"
  },
  {
    id: "n3",
    time: "1 hour ago",
    headline: "Whale sold 500 BTC on Coinbase.",
    source: "WhaleAlert",
    sentiment: "Bearish",
    marketId: "m-btc-100k",
    projectedProbability: 0.65,
    action: "HOLD"
  }
];
