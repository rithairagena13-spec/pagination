
export default function LoadingSkeleton({ count = 12 }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="animate-pulse overflow-hidden rounded-2xl border border-[#EAE4E8] bg-white p-4"
        >
          <div className="h-48 rounded-xl bg-[#F0EAF0]" />

          <div className="mt-5 space-y-3">
            <div className="h-4 w-3/4 rounded bg-[#EAE4E8]" />
            <div className="h-4 w-1/2 rounded bg-[#EAE4E8]" />

            <div className="flex justify-between pt-3">
              <div className="h-6 w-20 rounded bg-[#EAE4E8]" />
              <div className="h-6 w-12 rounded bg-[#EAE4E8]" />
            </div>

            <div className="h-11 rounded-xl bg-[#F0EAF0]" />
          </div>
        </div>
      ))}
    </div>
  );
}
