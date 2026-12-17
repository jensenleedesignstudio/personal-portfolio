type ArticleProps = {
  title?: string;
  children: React.ReactNode;
};

export default function Article({ title, children }: ArticleProps) {
  return (
    <article className="mx-auto flex w-full max-w-[480px] flex-col text-stone-400">
      {title && <h2 className="reveal-line mt-4 text-xl">{title}</h2>}
      <p className="reveal-line mt-4" style={{ animationDelay: "50ms" }}>
        {children}
      </p>
    </article>
  );
}
