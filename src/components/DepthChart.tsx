"use client";

import { useEffect, useState } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface DepthChartProps {
  bids: [string, string][];
  asks: [string, string][];
}

export default function DepthChart({ bids, asks }: DepthChartProps) {
  const [data, setData] = useState<{ price: number; bid: number; ask: number }[]>([]);

  useEffect(() => {
    if (!bids.length || !asks.length) return;

    const parsedBids = bids
      .slice(0, 15)
      .map(([p, q]) => ({ price: parseFloat(p), bid: parseFloat(q), ask: 0 }))
      .sort((a, b) => a.price - b.price);

    const parsedAsks = asks
      .slice(0, 15)
      .map(([p, q]) => ({ price: parseFloat(p), bid: 0, ask: parseFloat(q) }))
      .sort((a, b) => a.price - b.price);

    setData([...parsedBids, ...parsedAsks]);
  }, [bids, asks]);

  return (
    <div className="bg-gray-900 rounded-lg p-4 w-full h-[400px]">
      <h2 className="text-lg font-semibold mb-2 text-blue-400">Order Book Depth</h2>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <XAxis dataKey="price" tick={{ fill: "#aaa", fontSize: 12 }} />
          <YAxis tick={{ fill: "#aaa", fontSize: 12 }} />
          <Tooltip contentStyle={{ backgroundColor: "#1f2937", border: "none" }} />
          <Area
            type="monotone"
            dataKey="bid"
            stroke="#22c55e"
            fill="#22c55e"
            fillOpacity={0.3}
          />
          <Area
            type="monotone"
            dataKey="ask"
            stroke="#ef4444"
            fill="#ef4444"
            fillOpacity={0.3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
