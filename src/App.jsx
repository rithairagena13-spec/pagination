
import { useState } from "react";
import {
  Layers3,
  Grid2X2,
  MousePointerClick,
  Infinity as InfinityIcon,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

import NumberedPage from "./pages/NumberedPage";
import LoadMorePage from "./pages/LoadMorePage";
import InfiniteScrollPage from "./pages/InfiniteScrollPage";

const tabs = [
  {
    id: "numbered",
    label: "Numbered",
    description: "Page by page",
    icon: Grid2X2,
    component: NumberedPage,
  },
  {
    id: "load-more",
    label: "Load More",
    description: "Browse at your pace",
    icon: MousePointerClick,
    component: LoadMorePage,
  },
  {
    id: "infinite",
    label: "Infinite Scroll",
    description: "Explore continuously",
    icon: InfinityIcon,
    component: InfiniteScrollPage,
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("numbered");

  const ActivePage =
    tabs.find((tab) => tab.id === activeTab).component;

  function handleTabChange(tabId) {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-[#F8F6F3]">
      <header className="border-b border-white/10 bg-[#29252B] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#8B6F8E] p-2.5">
              <ShoppingBag size={23} />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-wide">
                MAISON<span className="text-[#B7795A]">.</span>
              </h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                The product collection
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-white/70 sm:flex">
            <span className="h-2 w-2 rounded-full bg-[#B7795A]" />
            Week 9 · Day 4
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#B7795A]">
            <Sparkles size={15} />
            Discover the collection
          </div>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#29252B] sm:text-5xl">
                Explore products.
                <span className="block text-[#8B6F8E]">
                  Your way.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#817681] sm:text-base">
                Experience three different ways to browse a collection
                of products. Choose the browsing experience that works
                best for you.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-[#8B6F8E]">
              <Layers3 size={19} />
              Three browsing experiences
            </div>
          </div>
        </section>

        <section className="mb-8">
          <div
            role="tablist"
            aria-label="Product browsing patterns"
            className="grid grid-cols-1 gap-3 rounded-2xl border border-[#EAE4E8] bg-white p-2 sm:grid-cols-3"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls="product-content"
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-4 text-left transition-all duration-200 ${
                    isActive
                      ? "bg-[#8B6F8E] text-white shadow-lg shadow-[#8B6F8E]/15"
                      : "text-[#817681] hover:bg-[#F5F1F4] hover:text-[#8B6F8E]"
                  }`}
                >
                  <Icon size={22} />

                  <span>
                    <span className="block text-sm font-bold">
                      {tab.label}
                    </span>
                    <span
                      className={`mt-1 block text-xs ${
                        isActive ? "text-white/75" : "text-[#A49AA4]"
                      }`}
                    >
                      {tab.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section
          id="product-content"
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="min-h-96"
        >
          <ActivePage key={activeTab} />
        </section>
      </main>

      <footer className="border-t border-[#EAE4E8] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-7 text-center sm:flex-row sm:px-8 sm:text-left">
          <p className="text-sm font-bold tracking-wide text-[#29252B]">
            MAISON<span className="text-[#B7795A]">.</span>
          </p>

          <p className="text-xs text-[#A49AA4]">
            Week 9 · Day 4 — Pagination & Infinite Scroll Patterns
          </p>
        </div>
      </footer>
    </div>
  );
}
