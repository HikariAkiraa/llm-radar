"use client";

import { useState } from "react";
import { Article } from "@/lib/types";
import { timeAgo } from "@/lib/utils";

type Props = {
  article: Article;
};

const sourceLabel: Record<string, string> = {
  huggingface: "HuggingFace",
  arxiv: "Arxiv",
  paperswithcode: "Papers With Code",
};

const sourceBadge: Record<string, { bg: string; text: string }> = {
  huggingface: { bg: "#2D1F00", text: "#F59E0B" },
  arxiv: { bg: "#2D0A0A", text: "#F87171" },
  paperswithcode: { bg: "#052D1E", text: "#34D399" },
};

const sourceBorderColor: Record<string, string> = {
  huggingface: "#F59E0B",
  arxiv: "#F87171",
  paperswithcode: "#34D399",
};

export default function ArticleCard({ article }: Props) {
  const [hovered, setHovered] = useState(false);
  const color = sourceBorderColor[article.source];
  const badge = sourceBadge[article.source];

  return (
    
    <a  href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="block rounded-xl p-5"
      style={{
        background: "#0F1829",
        border: "1px solid transparent",
        boxShadow: hovered
          ? `inset 3px 0 0 ${color}, 0 8px 30px rgba(0,0,0,0.5)`
          : "none",
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        transition: "all 0.2s ease-out",
      }}
    >
      <div className="flex items-center gap-2 mb-2">
        <span
          className="text-xs font-medium px-2 py-0.5 rounded-full"
          style={{ background: badge.bg, color: badge.text }}
        >
          {sourceLabel[article.source]}
        </span>
        <span className="text-xs" style={{ color: "#64748B" }}>
          {timeAgo(article.published_at)}
        </span>
      </div>

      <h2
        className="text-sm font-semibold leading-snug mb-1"
        style={{ color: "#E2E8F0" }}
      >
        {article.title}
      </h2>

      <p
        className="text-sm leading-relaxed line-clamp-2 mb-3"
        style={{ color: "#94A3B8" }}
      >
        {article.summary}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {article.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-0.5 rounded-full"
            style={{ background: "#0A1F2E", color: "#00CFFF" }}
          >
            #{tag}
          </span>
        ))}
      </div>
    </a>
  );
}