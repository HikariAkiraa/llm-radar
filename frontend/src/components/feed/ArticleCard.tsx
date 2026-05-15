import { Article } from "@/lib/types";

type Props = {
  article: Article;
};

const sourceLabel: Record<string, string> = {
  huggingface: "HuggingFace",
  arxiv: "Arxiv",
  paperswithcode: "Papers With Code",
};

const sourceColor: Record<string, string> = {
  huggingface: "bg-yellow-100 text-yellow-800",
  arxiv: "bg-blue-100 text-blue-800",
  paperswithcode: "bg-green-100 text-green-800",
};

export default function ArticleCard({ article }: Props) {
  const date = new Date(article.published_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    
      <a href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-xl border border-zinc-200 bg-white p-5 transition-shadow hover:shadow-md"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${sourceColor[article.source]}`}>
          {sourceLabel[article.source]}
        </span>
        <span className="text-xs text-zinc-400">{date}</span>
      </div>

      <h2 className="text-base font-semibold text-zinc-900 mb-2 leading-snug">
        {article.title}
      </h2>

      <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2">
        {article.summary}
      </p>

      <div className="flex flex-wrap gap-2 mt-4">
        {article.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs bg-zinc-100 text-zinc-600 px-2 py-1 rounded-full"
          >
            #{tag}
          </span>
        ))}
      </div>
    </a>
  );
}