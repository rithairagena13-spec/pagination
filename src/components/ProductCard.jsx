
import { ShoppingBag, Star } from "lucide-react";

export default function ProductCard({ product }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#EAE4E8] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#8B6F8E]/10">
      <div className="relative flex h-52 items-center justify-center overflow-hidden bg-[#F5F1F4] p-6">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
        />

        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold capitalize text-[#8B6F8E] shadow-sm">
          {product.category}
        </span>
      </div>

      <div className="space-y-3 p-4">
        <h3 className="min-h-12 font-semibold text-[#29252B] line-clamp-2">
          {product.title}
        </h3>

        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-[#8B6F8E]">
            ${product.price.toFixed(2)}
          </span>

          <span className="flex items-center gap-1 text-sm font-medium text-[#B7795A]">
            <Star size={15} fill="currentColor" />
            {product.rating}
          </span>
        </div>

        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#8B6F8E] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#755B78]"
        >
          <ShoppingBag size={17} />
          View Product
        </button>
      </div>
    </article>
  );
}
