"use client";

import { useState } from "react";
import { dummyFeedItems } from "@/lib/dummy";
import ArticleCard from "@/components/feed/ArticleCard";
import ModelCard from "@/components/feed/ModelCard";
import FilterBar, { Filter } from "@/components/feed/FilterBar";

export default function FeedPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");

  const filtered = dummyFeedItems.filter((item) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "model") return item.type === "model";
    return item.type === "article" && item.data.source === activeFilter;
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-4" style={{ color: "#E2E8F0" }}>Feed</h1>
        <FilterBar active={activeFilter} onChange={setActiveFilter} />
      </div>

      <div className="flex flex-col gap-4">
        {filtered.map((item) =>
          item.type === "article" ? (
            <ArticleCard key={item.data.id} article={item.data} />
          ) : (
            <ModelCard key={item.data.id} model={item.data} />
          )
        )}
      </div>
    </div>
  );
}