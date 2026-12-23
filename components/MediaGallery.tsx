import type { MediaVideo } from "@/lib/media";
import { youtubeEmbedUrl } from "@/lib/media";
import styles from "./MediaGallery.module.css";

type MediaGalleryProps = {
  eyebrow: string;
  title: string;
  description: string;
  emptyTitle: string;
  emptyDescription: string;
  videos: readonly MediaVideo[];
  icon: "lifting" | "travel";
};

function MediaMark({ icon }: { icon: MediaGalleryProps["icon"] }) {
  return (
    <svg viewBox="0 0 180 100" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true" focusable="false">
      {icon === "lifting" ? (
        <>
          <path d="M18 50h144M51 21v58M129 21v58" />
          <rect x="40" y="27" width="11" height="46" rx="2" />
          <rect x="51" y="18" width="14" height="64" rx="2" />
          <rect x="115" y="18" width="14" height="64" rx="2" />
          <rect x="129" y="27" width="11" height="46" rx="2" />
          <path d="M22 42v16m136-16v16" />
        </>
      ) : (
        <>
          <rect x="28" y="12" width="124" height="76" rx="3" />
          <path d="m28 74 39-35 31 28 22-21 32 28" />
          <circle cx="113" cy="34" r="9" />
          <path d="M28 78h124" />
        </>
      )}
    </svg>
  );
}

export default function MediaGallery({
  eyebrow, title, description, emptyTitle, emptyDescription, videos, icon,
}: MediaGalleryProps) {
  const eligible = videos.flatMap((video) => {
    const embedUrl = youtubeEmbedUrl(video.youtubeId);
    return embedUrl ? [{ video, embedUrl }] : [];
  });

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1>{title}</h1>
          <p className={styles.description}>{description}</p>
        </div>
        <div className={styles.count}>
          <span>{String(eligible.length).padStart(2, "0")}</span>
          <span>{eligible.length === 1 ? "Video" : "Videos"}</span>
        </div>
      </header>
      {eligible.length === 0 ? (
        <section className={styles.empty} aria-labelledby="empty-title">
          <div className={styles.mark}><MediaMark icon={icon} /></div>
          <div>
            <p className={styles.eyebrow}>Collection</p>
            <h2 id="empty-title">{emptyTitle}</h2>
            <p>{emptyDescription}</p>
          </div>
        </section>
      ) : (
        <section className={styles.grid} aria-label="Video collection">
          {eligible.map(({ video, embedUrl }) => (
            <article key={video.youtubeId} className={styles.video}>
              <div className={styles.player}>
                <iframe
                  src={embedUrl}
                  title={video.title}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
              <div className={styles.details}>
                {video.lifting && (
                  <p className={styles.eyebrow}>
                    {[video.lifting.lift, video.lifting.weight, video.lifting.date].filter(Boolean).join(" · ")}
                  </p>
                )}
                <h2>{video.title}</h2>
                {video.date && <p className={styles.date}>{video.date}</p>}
                {video.caption && <p>{video.caption}</p>}
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
