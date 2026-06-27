import { Star } from "lucide-react";

export default function StarRating({ rating, size = 14, showValue = false }) {
  return (
    <div className="flex items-center gap-1.5">
      {showValue && <span className="text-xs font-medium text-fg">{rating}</span>}
      <div className="flex" aria-hidden>
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={size}
            strokeWidth={1.5}
            className={i < Math.floor(rating) ? "fill-zinc-500 text-zinc-500" : "text-zinc-700"}
          />
        ))}
      </div>
    </div>
  );
}
