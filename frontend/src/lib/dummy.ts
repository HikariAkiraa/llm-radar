import { Article, FeedItem, Model } from "./types";

export const dummyArticles: Article[] = [
  {
    id: "a1",
    title: "Llama 3.1 405B: Meta's Largest Open Model Yet",
    summary: "Meta releases Llama 3.1 with 405 billion parameters, outperforming GPT-4 on several benchmarks while remaining fully open source.",
    url: "https://huggingface.co/meta-llama",
    source: "huggingface",
    tags: ["llm", "open-source", "meta"],
    published_at: "2025-05-14T10:00:00Z",
  },
  {
    id: "a2",
    title: "Attention Is All You Need — Revisited",
    summary: "Researchers propose improvements to the original transformer architecture, achieving 15% better performance on language tasks with fewer parameters.",
    url: "https://arxiv.org/abs/example",
    source: "arxiv",
    tags: ["transformer", "attention", "research"],
    published_at: "2025-05-13T08:30:00Z",
  },
  {
    id: "a3",
    title: "New SOTA on ImageNet with Hybrid Vision-Language Model",
    summary: "A hybrid model combining vision encoder and language decoder achieves state-of-the-art results on ImageNet classification benchmark.",
    url: "https://paperswithcode.com/example",
    source: "paperswithcode",
    tags: ["vision", "benchmark", "sota"],
    published_at: "2025-05-12T14:00:00Z",
  },
  {
    id: "a4",
    title: "Mistral 7B v0.3 Released with Function Calling",
    summary: "Mistral AI updates their 7B model with native function calling support, making it more competitive with larger closed models.",
    url: "https://huggingface.co/mistralai",
    source: "huggingface",
    tags: ["mistral", "function-calling", "llm"],
    published_at: "2025-05-11T09:00:00Z",
  },
  {
    id: "a5",
    title: "Constitutional AI: Harmlessness from AI Feedback",
    summary: "Anthropic publishes detailed methodology for training AI systems to be helpful and harmless using AI-generated feedback instead of human annotation.",
    url: "https://arxiv.org/abs/example2",
    source: "arxiv",
    tags: ["safety", "rlhf", "anthropic"],
    published_at: "2025-05-10T11:00:00Z",
  },
];

export const dummyModels: Model[] = [
  {
    id: "m1",
    name: "Llama 3.1 8B Instruct",
    author: "meta-llama",
    description: "Meta's latest instruction-tuned model with 8 billion parameters, optimized for chat and reasoning tasks.",
    likes: 12400,
    downloads: 890000,
    tags: ["llm", "instruct", "meta"],
    tasks: ["Text Generation", "Chat", "Instruction Following", "Summarization", "Translation"],
    parameters: "8B",
    published_at: "2026-05-16T08:00:00Z",
  },
  {
    id: "m2",
    name: "Mistral 7B v0.3",
    author: "mistralai",
    description: "Updated version of Mistral 7B with native function calling and improved instruction following.",
    likes: 8700,
    downloads: 540000,
    tags: ["llm", "function-calling", "mistral"],
    tasks: ["Text Generation", "Function Calling", "Chat", "Code Generation"],
    parameters: "7B",
    published_at: "2026-05-14T07:00:00Z",
  },
  {
    id: "m3",
    name: "Phi-3 Mini 4K Instruct",
    author: "microsoft",
    description: "Microsoft's compact but powerful 3.8B model, optimized to run efficiently on edge devices.",
    likes: 6200,
    downloads: 320000,
    tags: ["small-model", "edge", "microsoft"],
    tasks: ["Text Generation", "Chat", "Reasoning"],
    parameters: "3.8B",
    published_at: "2026-05-12T12:00:00Z",
  },
];

export const dummyFeedItems: FeedItem[] = [
  ...dummyArticles.map((a): FeedItem => ({ type: "article", data: a })),
  ...dummyModels.map((m): FeedItem => ({ type: "model", data: m })),
].sort(
  (a, b) =>
    new Date(b.data.published_at).getTime() -
    new Date(a.data.published_at).getTime()
);