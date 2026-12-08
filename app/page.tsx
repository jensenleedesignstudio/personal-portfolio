import HobbyLine from "../components/HobbyLine";
export default function Home(){ 

  return (
    <main className = "relative flex flex-1 flex-col px-6 pt-6 text-sm text-stone-300">
      
      
      <div className = "relative z-10 mx-auto flex w-full max-w-[480px] flex-1 flex-col">

        

            <p className = "leading-relaxed">
              <span className = "reveal-line" style = {{animationDelay: "0.8s"}}> 
                hi! i'm currently studying biomedical engineering at the{" "}
                <a href="https://uwaterloo.ca/biomedical-engineering/" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 align-baseline bg-yellow-200 text-black hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-200">
                  university of waterloo
                  <img src="/waterloo.ico" alt="" width={16} height={16} />
                </a>. i'm interested in ml and full stack development. i'd love to chat!
              </span>
            </p>

        <HobbyLine />
        

      </div>
    </main>
  )

}