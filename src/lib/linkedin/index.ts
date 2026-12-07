import { embedPostsSource } from "./embed-source";
import type { PostsSource } from "./types";

// Phase "API": replace this one line with an API-backed source.
export const postsSource: PostsSource = embedPostsSource;

export type { LinkedInPost, PostContent, PostsSource } from "./types";