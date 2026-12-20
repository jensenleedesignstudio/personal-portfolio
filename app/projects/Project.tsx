type ProjectProps = {
  repo: string;
  website?: string;
  video: string;
  videoTitle: string;
  children: React.ReactNode;
};

const linkStyle = "mt-4 inline-block text-stone-500 underline hover:text-stone-50";

export default function Project({ repo, website, video, videoTitle, children }: ProjectProps) {
  return (
    <main className="flex min-w-0 flex-col gap-6 text-sm text-stone-300 md:contents">
      <div className="reveal-line max-w-[480px] md:col-start-1 md:row-start-2" style={{ animationDelay: "0.5s" }}>
        {website && (
          <>
            <a href={website} target="_blank" rel="noopener" className={linkStyle}>website</a>
            <span aria-hidden="true" className="mx-2 text-stone-500">·</span>
          </>
        )}
        <a href={`https://github.com/jensenleedesignstudio/${repo}`} target="_blank" rel="noopener" className={linkStyle}>
          github
        </a>
        <p className="mt-4 text-stone-400">{children}</p>
      </div>
      <div className="reveal-line min-w-0 md:col-start-2 md:row-start-1 md:row-span-2 md:self-start md:pt-[clamp(2rem,8svh,6rem)]" style={{ animationDelay: "1s" }}>
        <iframe className="block aspect-video w-full rounded"
          src={`https://www.youtube.com/embed/${video}?autoplay=1&mute=1&loop=1&playlist=${video}&playsinline=1`}
          title={videoTitle} allow="autoplay" allowFullScreen />
      </div>
    </main>
  );
}
