"use client";

import { useEffect, useState } from "react";
import type { LinkedInPost } from "@/lib/linkedin";
import styles from "./linkedin-feed.module.css";

const SLOW_LOAD_MS = 10_000;

type LoadState = "loading" | "loaded" | "slow";

export default function PostCard({ post }: { post: LinkedInPost }) {
  const [state, setState] = useState<LoadState>("loading");

  useEffect(() => {
    if (state !== "loading") return;
    const timer = setTimeout(() => setState("slow"), SLOW_LOAD_MS);
    return () => clearTimeout(timer);
  }, [state]);

  if (post.content.type !== "embed") return null;

  const postUrl = `https://www.linkedin.com/feed/update/${encodeURIComponent(post.id)}/`;

  return (
    <article className={styles.card}>
      <div className={styles.frameWrap}>
        {state !== "loaded" && <div className={styles.skeleton} aria-hidden="true" />}
        <iframe
          className={styles.frame}
          src={post.content.embedUrl}
          title={`LinkedIn post ${post.id}`}
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setState("loaded")}
        />
      </div>
      <div className={styles.footer}>
        <span className={styles.slowNote} aria-live="polite">
          {state === "slow" ? "Taking longer than usual…" : ""}
        </span>
        <a className={styles.link} href={postUrl} target="_blank" rel="noopener noreferrer">
          View on LinkedIn ↗
        </a>
      </div>
    </article>
  );
}