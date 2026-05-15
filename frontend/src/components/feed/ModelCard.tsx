import { Model } from "@/lib/types";

type Props = {
  model: Model;
};

function formatNumber(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
}

export default function ModelCard({ model }: Props) {
  const date = new Date(model.published_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    
    <a href={`https://huggingface.co/${model.author}/${model.name.toLowerCase().replace(/\s+/g, "-")}`}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-xl border border-zinc-200 bg-white p-5 transition-shadow hover:shadow-md"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-medium px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">
          HuggingFace
        </span>
        <span className="text-xs bg-zinc-100 text-zinc-600 px-2 py-1 rounded-full">
          Model
        </span>
        <span className="text-xs text-zinc-400 ml-auto">{date}</span>
      </div>

      <h2 className="text-base font-semibold text-zinc-900 mb-1">
        {model.name}
      </h2>
      <p className="text-xs text-zinc-400 mb-2">by {model.author}</p>

      <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2">
        {model.description}
      </p>

      <div className="flex items-center gap-4 mt-4 text-xs text-zinc-500">
        <span>❤️ {formatNumber(model.likes)}</span>
        <span>⬇️ {formatNumber(model.downloads)}</span>
      </div>

      <div className="flex flex-wrap gap-2 mt-3">
        {model.tags.map((tag) => (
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