"use client";

import { useState } from "react";
import { Model } from "@/lib/types";
import { timeAgo } from "@/lib/utils";

type Props = {
  model: Model;
};

function formatNumber(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
}

const BORDER_COLOR = "#F59E0B";

export default function ModelCard({ model }: Props) {
  const [hovered, setHovered] = useState(false);

  return (
    
    <a href={`https://huggingface.co/${model.author}/${model.name
        .toLowerCase()
        .replace(/\s+/g, "-")}`}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="block rounded-xl p-5"
      style={{
        background: "#0F1829",
        border: "1px solid transparent",
        boxShadow: hovered
          ? `inset 0 0 0 1px ${BORDER_COLOR}, 0 8px 30px rgba(0,0,0,0.5)`
          : `inset 3px 0 0 ${BORDER_COLOR}`,
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        transition: "all 0.2s ease-out",
      }}
    >
      <div className="flex items-center gap-2 mb-2">
        <span
          className="text-xs font-medium px-2 py-0.5 rounded-full"
          style={{ background: "#2D1F00", color: "#F59E0B" }}
        >
          HuggingFace
        </span>
        <span
          className="text-xs font-medium px-2 py-0.5 rounded-full"
          style={{ background: "#1A2540", color: "#94A3B8" }}
        >
          Model
        </span>
        <span className="text-xs ml-auto" style={{ color: "#64748B" }}>
          {timeAgo(model.published_at)}
        </span>
      </div>

      <h2
        className="text-sm font-semibold leading-snug mb-0.5"
        style={{ color: "#E2E8F0" }}
      >
        {model.name}
      </h2>
      <p className="text-xs mb-2" style={{ color: "#64748B" }}>
        by {model.author}
      </p>

      <p
        className="text-sm leading-relaxed line-clamp-2 mb-3"
        style={{ color: "#94A3B8" }}
      >
        {model.description}
      </p>

      <div className="flex items-center gap-4 mb-3">
        <span className="text-xs" style={{ color: "#64748B" }}>
          ❤️ {formatNumber(model.likes)}
        </span>
        <span className="text-xs" style={{ color: "#64748B" }}>
          ⬇️ {formatNumber(model.downloads)}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {model.tasks.slice(0, 3).map((task) => (
          <span
            key={task}
            className="text-xs px-2 py-0.5 rounded-full"
            style={{ background: "#0A1F2E", color: "#00CFFF", border: "1px solid #1E3A5F" }}
          >
            {task}
          </span>
        ))}
        {model.tasks.length > 3 && (
          <span
            className="text-xs px-2 py-0.5 rounded-full"
            style={{ background: "#1A2540", color: "#64748B" }}
          >
            +{model.tasks.length - 3}
          </span>
        )}
      </div>

      <div>
        <span
          className="text-xs font-medium px-2 py-0.5 rounded-full"
          style={{ background: "#001A2E", color: "#00CFFF", border: "1px solid #00CFFF33" }}
        >
          {model.parameters} params
        </span>
      </div>
    </a>
  );
}