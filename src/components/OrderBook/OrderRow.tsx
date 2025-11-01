"use client";

interface OrderRowProps {
  price: number;
  quantity: number;
  total: number;
  maxTotal: number;
  isBid?: boolean;
}

export default function OrderRow({
  price,
  quantity,
  total,
  maxTotal,
  isBid = false,
}: OrderRowProps) {
  const width = (total / maxTotal) * 100;

  return (
    <div
      className="relative flex justify-between text-sm py-0.5 px-1"
      style={{
        background: isBid
          ? `linear-gradient(to left, rgba(34,197,94,0.2) ${width}%, transparent 0%)`
          : `linear-gradient(to left, rgba(239,68,68,0.2) ${width}%, transparent 0%)`,
      }}
    >
      <span className={isBid ? "text-green-400" : "text-red-400"}>
        {price.toFixed(2)}
      </span>
      <span>{quantity.toFixed(4)}</span>
      <span className="text-gray-400">{total.toFixed(4)}</span>
    </div>
  );
}
