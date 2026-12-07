import PostFeed from "@/components/linkedin/PostFeed";
import { postsSource } from "@/lib/linkedin";
import styles from "@/components/linkedin/linkedin-feed.module.css";

export const metadata = { title: "LinkedIn Posts" };

export default async function LinkedInPage() {
  const posts = await postsSource.getPosts();

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <h1 className={styles.title}>Latest from LinkedIn</h1>
          <p className={styles.subtitle}>Recent posts from our official LinkedIn account.</p>
        </div>
      </header>
      <main className={styles.main}>
        <PostFeed posts={posts} />
      </main>
    </div>
  );
}