import type { LinkedInPost } from "@/lib/linkedin";
import PostCard from "./PostCard";
import styles from "./linkedin-feed.module.css";

export default function PostFeed({ posts }: { posts: LinkedInPost[] }) {
  if (posts.length === 0) {
    return (
      <div className={styles.empty}>
        No posts to show yet. Add embed codes in <code>src/lib/linkedin/embed-codes.ts</code>.
      </div>
    );
  }

  return (
    <ul className={styles.grid}>
      {posts.map((post) => (
        <li key={post.id} style={{ minWidth: 0 }}>
          <PostCard post={post} />
        </li>
      ))}
    </ul>
  );
}