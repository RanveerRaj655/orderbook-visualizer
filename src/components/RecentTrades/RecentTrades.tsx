"use client";

interface Trade {
  p: string;
  q: string;
  T: number;
  m: boolean;
  t: number;
}

interface RecentTradesProps {
  trades: Trade[];
}

export default function RecentTrades({ trades }: RecentTradesProps) {
  return (
    <div className="w-full max-w-4xl mt-10">
      <h2 className="text-yellow-400 font-semibold mb-2">Recent Trades</h2>
      <div className="bg-gray-900 rounded-lg p-3 h-[400px] overflow-y-auto border border-gray-700">
        <div className="flex justify-between text-gray-400 mb-2 text-sm">
          <span>Price (USDT)</span>
          <span>Amount (BTC)</span>
          <span>Time</span>
        </div>
        {trades.map((t) => (
          <div
            key={t.t}
            className={`flex justify-between text-sm py-0.5 border-b border-gray-800 ${
              t.m ? "text-red-400" : "text-green-400"
            }`}
          >
            <span>{parseFloat(t.p).toFixed(2)}</span>
            <span>{parseFloat(t.q).toFixed(4)}</span>
            <span className="text-gray-500">
              {new Date(t.T).toLocaleTimeString("en-IN")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
