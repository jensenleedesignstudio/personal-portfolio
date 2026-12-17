export default function WritingLayout({ children }: LayoutProps<"/writing">) {
  return (
    <main className="writing-page flex flex-col px-6 pt-6 text-sm text-stone-300">
      {children}
    </main>
  );
}
