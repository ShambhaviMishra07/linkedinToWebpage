/** Normalized post model. The UI depends only on this, never on how posts are fetched. */
export type PostContent =
  | { type: "embed"; embedUrl: string; height: number };
// Later: | { type: "native"; text: string; imageUrl?: string; permalink: string }

export interface LinkedInPost {
  /** Stable ID (LinkedIn URN for embeds). Used as React key and for change detection later. */
  id: string;
  /** ISO date. Unknown for embeds, populated by the API later. */
  publishedAt?: string;
  content: PostContent;
}

/** The single swap point: embeds today, LinkedIn API later. */
export interface PostsSource {
  getPosts(): Promise<LinkedInPost[]>;
}