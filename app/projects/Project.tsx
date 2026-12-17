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
    <main className="flex flex-col px-6 pt-6 text-sm text-stone-300">
      <div className="mx-auto flex w-full max-w-[480px] flex-col">
        <div className="reveal-line" style={{ animationDelay: "0.5s" }}>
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
        <div className="reveal-line" style={{ animationDelay: "1s" }}>
          <iframe className="mt-6 aspect-video w-full rounded"
            src={`https://www.youtube.com/embed/${video}?autoplay=1&mute=1&loop=1&playlist=${video}&playsinline=1`}
            title={videoTitle} allow="autoplay" allowFullScreen />
        </div>
      </div>
    </main>
  );
}
