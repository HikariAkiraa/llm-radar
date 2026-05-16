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
          className="text-sm px-4 py-2 rounded-full transition-all cursor-pointer"
          style={
            active === f.value
              ? { background: "#00A8CC", color: "#0A0F1E", border: "1px solid #00A8CC" }
              : { background: "transparent", color: "#94A3B8", border: "1px solid #334155" }
          }
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}