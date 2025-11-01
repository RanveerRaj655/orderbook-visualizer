"use client";

import { useBinanceSocket } from "@/hooks/useBinanceSocket";
import OrderBook from "@/components/OrderBook/OrderBook";
import OrderRow from "@/components/OrderBook/OrderRow";
import RecentTrades from "@/components/RecentTrades/RecentTrades";
import DepthChart from "@/components/DepthChart";

export default function Home() {
  const { orderBook, trades, ticker } = useBinanceSocket("btcusdt");

  const highestBid = parseFloat(orderBook.bids[0]?.[0] || "0");
  const lowestAsk = parseFloat(orderBook.asks[0]?.[0] || "0");
  const spread = (lowestAsk - highestBid).toFixed(2);

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center p-6 space-y-6">
      {/* Header */}
      <div className="text-center border border-gray-800 rounded-lg p-4 bg-gray-950 w-full max-w-4xl">
        <h1 className="text-3xl font-semibold text-yellow-400">BTC/USDT</h1>
        {ticker && (
          <div className="flex justify-center gap-6 mt-3 text-lg">
            <span>
              Last Price:{" "}
              <span
                className={`${parseFloat(ticker.P) >= 0 ? "text-green-400" : "text-red-400"
                  } font-bold`}
              >
                {parseFloat(ticker.c).toFixed(2)}
              </span>
            </span>
            <span>
              24h Change:{" "}
              <span
                className={`${parseFloat(ticker.P) >= 0 ? "text-green-400" : "text-red-400"
                  }`}
              >
                {parseFloat(ticker.P).toFixed(2)}%
              </span>
            </span>
            <span className="text-gray-400">
              Volume: {parseFloat(ticker.v).toFixed(1)} BTC
            </span>
          </div>
        )}
      </div>

      {/* Spread */}
      <div className="text-blue-400 text-lg font-semibold">
        Spread: {spread} USDT
      </div>

      {/* OrderBook */}
      <OrderBook bids={orderBook.bids} asks={orderBook.asks} />



      <DepthChart bids={orderBook.bids} asks={orderBook.asks} />


      {/* Recent Trades */}
      <RecentTrades trades={trades} />
    </main>
  );
}
