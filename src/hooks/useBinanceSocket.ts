"use client";

import { useEffect, useRef, useState } from "react";

export function useBinanceSocket(symbol: string) {
  const [trades, setTrades] = useState<any[]>([]);
  const [orderBook, setOrderBook] = useState<{
    bids: [string, string][];
    asks: [string, string][];
  }>({ bids: [], asks: [] });

  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const lowerSymbol = symbol.toLowerCase();
    const streams = `${lowerSymbol}@aggTrade/${lowerSymbol}@depth@100ms`;
    const wsUrl = `${process.env.NEXT_PUBLIC_BINANCE_URL}/stream?streams=${streams}`;

    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => console.log("✅ Connected to Binance WebSocket");

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        const data = msg.data;
        if (!data) return;

        if (data.e === "aggTrade") {
          setTrades((prev) => [data, ...prev].slice(0, 20));
        } else if (data.e === "depthUpdate") {
          setOrderBook({
          bids: [...data.b].sort((a, b) => parseFloat(b[0]) - parseFloat(a[0])), // Descending
          asks: [...data.a].sort((a, b) => parseFloat(a[0]) - parseFloat(b[0])), // Ascending
        });
        }
      } catch (err) {
        console.error("WebSocket message parse error:", err);
      }
    };

    ws.onerror = (err) => console.error("❌ WebSocket error:", err);
    ws.onclose = () => console.log("🔒 WebSocket closed");

    return () => ws.close();
  }, [symbol]);

  return { trades, orderBook };
}
