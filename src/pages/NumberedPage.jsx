
import { useEffect, useState } from "react";
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { getProducts } from "../api/products";
import ProductCard from "../components/ProductCard";
import LoadingSkeleton from "../components/LoadingSkeleton";
import ErrorMessage from "../components/ErrorMessage";
import Pagination from "../components/Pagination";

const LIMIT = 12;

function getUrlPage() {
  const page = Number(new URLSearchParams(window.location.search).get("page"));
  return Number.isInteger(page) && page > 0 ? page : 1;
}

export default function NumberedPage() {
  const [page, setPage] = useState(getUrlPage);
  const queryClient = useQueryClient();

  useEffect(() => {
    function handlePopState() {
      setPage(getUrlPage());
    }

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const {
    data,
    isPending,
    isError,
    error,
    isPlaceholderData,
    refetch,
  } = useQuery({
    queryKey: ["products", "numbered", page],
    queryFn: () =>
      getProducts({
        limit: LIMIT,
        skip: (page - 1) * LIMIT,
      }),
    placeholderData: keepPreviousData,
  });

  const totalPages = data ? Math.ceil(data.total / LIMIT) : 0;

  useEffect(() => {
    if (!isPlaceholderData && page < totalPages) {
      queryClient.prefetchQuery({
        queryKey: ["products", "numbered", page + 1],
        queryFn: () =>
          getProducts({
            limit: LIMIT,
            skip: page * LIMIT,
          }),
      });
    }
  }, [page, totalPages, isPlaceholderData, queryClient]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  function handlePageChange(nextPage) {
    if (nextPage < 1 || nextPage > totalPages || nextPage === page) {
      return;
    }

    const url = new URL(window.location.href);
    url.searchParams.set("page", nextPage);
    window.history.pushState({}, "", url);

    setPage(nextPage);
  }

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

  const start = (page - 1) * LIMIT + 1;
  const end = Math.min(page * LIMIT, data.total);

  return (
    <section className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#29252B]">
            Explore Products
          </h2>
          <p className="mt-1 text-sm text-[#817681]">
            Browse our collection page by page.
          </p>
        </div>

        <span className="rounded-full bg-[#F0EAF0] px-4 py-2 text-sm font-semibold text-[#8B6F8E]">
          {data.total} Products
        </span>
      </div>

      <div
        aria-live="polite"
        className="flex items-center justify-between text-sm text-[#817681]"
      >
        <p>
          Showing <strong>{start}–{end}</strong> of{" "}
          <strong>{data.total}</strong> products
        </p>

        {isPlaceholderData && (
          <span className="text-[#B7795A]">Loading next page...</span>
        )}
      </div>

      <div
        className={`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${
          isPlaceholderData ? "opacity-60" : ""
        }`}
      >
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="border-t border-[#EAE4E8] pt-6">
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />

        <p className="mt-4 text-center text-xs text-[#817681]">
          Page {page} of {totalPages}
        </p>
      </div>
    </section>
  );
}
