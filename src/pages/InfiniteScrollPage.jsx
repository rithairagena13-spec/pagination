
import { useEffect, useRef, useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useInView } from "react-intersection-observer";
import { LoaderCircle, Plus, Sparkles } from "lucide-react";
import { getProducts } from "../api/products";
import ProductCard from "../components/ProductCard";
import LoadingSkeleton from "../components/LoadingSkeleton";
import ErrorMessage from "../components/ErrorMessage";

const LIMIT = 12;

export default function InfiniteScrollPage() {
  const [announcement, setAnnouncement] = useState("");
  const previousCount = useRef(0);

  const { ref, inView } = useInView({
    rootMargin: "300px",
    threshold: 0,
  });

  const {
    data,
    isPending,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useInfiniteQuery({
    queryKey: ["products", "infinite-scroll"],
    queryFn: ({ pageParam }) =>
      getProducts({
        limit: LIMIT,
        skip: pageParam,
      }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const nextSkip = lastPage.skip + lastPage.limit;

      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
  });

  const products = data?.pages.flatMap((page) => page.products) ?? [];
  const total = data?.pages[0]?.total ?? 0;

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage && !isPending) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, isPending, fetchNextPage]);

  useEffect(() => {
    if (products.length > previousCount.current) {
      const added = products.length - previousCount.current;

      if (previousCount.current > 0) {
        setAnnouncement(
          `${added} more products loaded. ${products.length} of ${total} products displayed.`
        );
      }

      previousCount.current = products.length;
    }
  }, [products.length, total]);

  if (isPending) {
    return <LoadingSkeleton />;
  }

  if (isError) {
    return (
      <ErrorMessage
        message={error.message}
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-bold text-[#29252B]">
            Endless Discovery
            <Sparkles size={21} className="text-[#B7795A]" />
          </h2>
          <p className="mt-1 text-sm text-[#817681]">
            Scroll down and discover more products automatically.
          </p>
        </div>

        <span className="rounded-full bg-[#F0EAF0] px-4 py-2 text-sm font-semibold text-[#8B6F8E]">
          {products.length} / {total} loaded
        </span>
      </div>

      <div
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {announcement}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div
        ref={ref}
        className="flex min-h-32 flex-col items-center justify-center gap-4 border-t border-[#EAE4E8] pt-8"
      >
        {isFetchingNextPage && (
          <div className="flex items-center gap-2 text-sm font-medium text-[#8B6F8E]">
            <LoaderCircle size={20} className="animate-spin" />
            Discovering more products...
          </div>
        )}

        {hasNextPage && (
          <button
            type="button"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="flex items-center gap-2 rounded-xl border-2 border-[#8B6F8E] bg-white px-7 py-3 font-semibold text-[#8B6F8E] transition hover:bg-[#8B6F8E] hover:text-white disabled:opacity-50"
          >
            <Plus size={18} />
            Load More Products
          </button>
        )}

        {!hasNextPage && (
          <p className="font-semibold text-[#8B6F8E]">
            You've explored all {total} products!
          </p>
        )}

        <p className="text-xs text-[#817681]">
          {products.length} of {total} products loaded
        </p>
      </div>
    </section>
  );
}
