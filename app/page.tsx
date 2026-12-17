import HobbyLine from "../components/HobbyLine";
import PhotoMontage from "../components/PhotoMontage";

export default function Home() {
  return (
    <main className="home flex min-w-0 flex-col gap-8 md:contents">
      <div className="max-w-[480px] text-sm leading-relaxed text-stone-200 md:col-start-1 md:row-start-2 md:pt-6">
        <p className="reveal-line" style={{ animationDelay: "0.8s" }}>
          hi! i'm currently studying biomedical engineering at the{" "}
          <a href="https://uwaterloo.ca/biomedical-engineering/" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 bg-yellow-200 text-black hover:underline">
            university of waterloo
            <img src="/waterloo.ico" alt="" width={16} height={16} />
          </a>. i'm interested in ml and full stack development. i'd love to chat!
        </p>
        <HobbyLine />
      </div>
      <PhotoMontage />
    </main>
  );
}
