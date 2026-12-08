
import { useInfiniteQuery } from "@tanstack/react-query";
import { LoaderCircle, Plus } from "lucide-react";
import { getProducts } from "../api/products";
import ProductCard from "../components/ProductCard";
import LoadingSkeleton from "../components/LoadingSkeleton";
import ErrorMessage from "../components/ErrorMessage";

const LIMIT = 12;

export default function LoadMorePage() {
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
    queryKey: ["products", "load-more"],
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

  const products = data.pages.flatMap((page) => page.products);
  const total = data.pages[0].total;
  const loaded = products.length;

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#29252B]">
            Discover More
          </h2>
          <p className="mt-1 text-sm text-[#817681]">
            Keep exploring without leaving the page.
          </p>
        </div>

        <span className="rounded-full bg-[#F0EAF0] px-4 py-2 text-sm font-semibold text-[#8B6F8E]">
          {total} Products
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-[#817681]">
          <span>
            Loaded <strong>{loaded}</strong> of <strong>{total}</strong>
          </span>
          <span>{Math.round((loaded / total) * 100)}%</span>
        </div>

        <div
          className="h-2 overflow-hidden rounded-full bg-[#EAE4E8]"
          role="progressbar"
          aria-label="Products loaded"
          aria-valuenow={loaded}
          aria-valuemin={0}
          aria-valuemax={total}
        >
          <div
            className="h-full rounded-full bg-[#8B6F8E] transition-all duration-500"
            style={{ width: `${(loaded / total) * 100}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="flex flex-col items-center gap-3 border-t border-[#EAE4E8] pt-8">
        {hasNextPage ? (
          <button
            type="button"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="flex items-center gap-2 rounded-xl bg-[#8B6F8E] px-8 py-3.5 font-semibold text-white shadow-lg shadow-[#8B6F8E]/20 transition hover:bg-[#755B78] disabled:opacity-60"
          >
            {isFetchingNextPage ? (
              <>
                <LoaderCircle className="animate-spin" size={18} />
                Loading products...
              </>
            ) : (
              <>
                <Plus size={18} />
                Load More Products
              </>
            )}
          </button>
        ) : (
          <p className="font-semibold text-[#8B6F8E]">
            You've reached the end of the collection!
          </p>
        )}

        <p className="text-xs text-[#817681]">
          {loaded} of {total} products displayed
        </p>
      </div>
    </section>
  );
}
