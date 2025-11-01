"use client";

import OrderRow from "./OrderRow";

interface OrderBookProps {
  bids: [string, string][];
  asks: [string, string][];
}

export default function OrderBook({ bids, asks }: OrderBookProps) {
  const sortedBids = [...bids]
    .map(([p, q]) => [parseFloat(p), parseFloat(q)])
    .sort((a, b) => b[0] - a[0]);

  const sortedAsks = [...asks]
    .map(([p, q]) => [parseFloat(p), parseFloat(q)])
    .sort((a, b) => a[0] - b[0]);

  const bidTotals = sortedBids.map((b, i) =>
    sortedBids.slice(0, i + 1).reduce((sum, x) => sum + x[1], 0)
  );
  const askTotals = sortedAsks.map((a, i) =>
    sortedAsks.slice(0, i + 1).reduce((sum, x) => sum + x[1], 0)
  );

  const maxBidTotal = Math.max(...bidTotals, 1);
  const maxAskTotal = Math.max(...askTotals, 1);

  return (
    <div className="grid grid-cols-2 gap-4 w-full max-w-4xl">
      {/* Bids */}
      <div>
        <h2 className="text-green-400 font-semibold mb-1">Bids (Buys)</h2>
        <div className="bg-gray-900 rounded-lg p-2 h-80 overflow-y-auto border border-gray-700">
          {sortedBids.map(([price, qty], i) => (
            <OrderRow
              key={i}
              price={price}
              quantity={qty}
              total={bidTotals[i]}
              maxTotal={maxBidTotal}
              isBid={true}
            />
          ))}
        </div>
      </div>

      {/* Asks */}
      <div>
        <h2 className="text-red-400 font-semibold mb-1">Asks (Sells)</h2>
        <div className="bg-gray-900 rounded-lg p-2 h-80 overflow-y-auto border border-gray-700">
          {sortedAsks.map(([price, qty], i) => (
            <OrderRow
              key={i}
              price={price}
              quantity={qty}
              total={askTotals[i]}
              maxTotal={maxAskTotal}
              isBid={false}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
