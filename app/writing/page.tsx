import Link from "next/link";
import { posts } from "../entries";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "2-digit", year: "numeric", timeZone: "UTC",
});

export default function WritingPage() {
  return (
    <ul className="mx-auto mt-6 w-full max-w-[480px] divide-y divide-white/15 md:mt-0">
      {posts.map(({ slug, title, date, description, status }, index) => (
        <li key={slug} className="py-3 first:pt-0 last:pb-0">
          <div className="reveal-line" style={{ animationDelay: `${index * 120}ms` }}>
            <div className="flex items-baseline justify-between gap-4">
              <h2>{status === "coming soon" ? title : <Link href={`/writing/${slug}`}>{title}</Link>}</h2>
              {status ? (
                <span className="shrink-0 text-xs text-pink-200">{status}</span>
              ) : (
                <time dateTime={date} className="shrink-0 text-xs text-stone-500">
                  {dateFormat.format(new Date(date)).toLowerCase()}
                </time>
              )}
            </div>
            <p className="mt-1 text-xs text-stone-400">{description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
