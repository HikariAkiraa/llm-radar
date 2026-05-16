export type Source = "huggingface" | "arxiv" | "paperswithcode";

export type Article = {
  id: string;
  title: string;
  summary: string;
  url: string;
  source: Source;
  tags: string[];
  published_at: string;
};

export type Model = {
  id: string;
  name: string;
  author: string;
  description: string;
  likes: number;
  downloads: number;
  tags: string[];
  tasks: string[];
  parameters: string;
  published_at: string;
};

export type FeedItem =
  | { type: "article"; data: Article }
  | { type: "model"; data: Model };