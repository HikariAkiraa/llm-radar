"use client";

import { Source } from "@/lib/types";

export type Filter = "all" | Source | "model";

type Props = {
  active: Filter;
  onChange: (filter: Filter) => void;
};

const filters: { label: string; value: Filter }[] = [
  { label: "All", value: "all" },
  { label: "Models", value: "model" },
  { label: "HuggingFace", value: "huggingface" },
  { label: "Arxiv", value: "arxiv" },
  { label: "Papers With Code", value: "paperswithcode" },
];

export default function FilterBar({ active, onChange }: Props) {
  return (
    <div className="flex gap-2 flex-wrap">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onChange(f.value)}
          className={`text-sm px-4 py-2 rounded-full border transition-colors ${
            active === f.value
              ? "bg-zinc-900 text-white border-zinc-900"
              : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400"
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}