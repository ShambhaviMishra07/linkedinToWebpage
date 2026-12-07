import { EMBED_CODES } from "./embed-codes";
import { parseEmbedCode } from "./parse-embed";
import type { LinkedInPost, PostsSource } from "./types";

export const embedPostsSource: PostsSource = {
  async getPosts() {
    const seen = new Set<string>();
    const posts: LinkedInPost[] = [];

    EMBED_CODES.forEach((raw, index) => {
      const parsed = parseEmbedCode(raw);
      if (!parsed) {
        console.warn(`[linkedin] Embed code at index ${index} is invalid and was skipped.`);
        return;
      }
      if (seen.has(parsed.id)) return; // ignore duplicate pastes
      seen.add(parsed.id);

      posts.push({
        id: parsed.id,
        content: { type: "embed", embedUrl: parsed.embedUrl, height: parsed.height },
      });
    });

    return posts;
  },
};