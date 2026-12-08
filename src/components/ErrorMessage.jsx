
import { AlertCircle, RefreshCw } from "lucide-react";

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-red-100 bg-white px-6 py-12 text-center">
      <div className="mb-4 rounded-full bg-red-50 p-4 text-red-500">
        <AlertCircle size={32} />
      </div>

      <h3 className="text-lg font-bold text-[#29252B]">
        Something went wrong
      </h3>

      <p className="mt-2 max-w-md text-sm text-gray-500">
        {message || "We couldn't load the products. Please try again."}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 flex items-center gap-2 rounded-xl bg-[#8B6F8E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#755B78]"
      >
        <RefreshCw size={16} />
        Try Again
      </button>
    </div>
  );
}
