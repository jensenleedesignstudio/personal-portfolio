
export default function VigorMomentumPage() {

return (
    <main className = "flex flex-1 flex-col px-6 pt-6 text-sm text-stone-300">
        <div className = "mx-auto flex w-full max-w-[480px] flex-1 flex-col">

            

        <span className = "reveal-line" style = {{animationDelay: "0.5s"}}>
        <h1 className = "mt-6 text-2xl text-stone-50">vigor momentum</h1>

        <a
        href = "https://jensenleedesignstudio.github.io/Vigor-Momentum-2.0/"
        target = "_blank"
        rel = "noopener"
        className="mt-4 inline-block text-stone-500 underline hover:text-stone-50"
        >
        website
        </a> 
        <span aria-hidden = "true" className = "mx-2 text-stone-500">·</span>
        <a
        href = "https://github.com/jensenleedesignstudio/Vigor-Momentum-2.0"
        target = "_blank"
        rel = "noopener"
        className="mt-4 inline-block text-stone-500 underline hover:text-stone-50"
        >
        github
        </a> 
        

        <h1 className = "mt-4 text-sm text-stone-400">a personalised fitness platform using react, typescript, and vite to track workouts, 
            nutrition, recovery, and progress. developed a coaching engine that analyses training performance and recovery to provide 
            personalised recommendations and visualize long-term progress.</h1>
        </span>

        <span className = "reveal-line" style = {{animationDelay: "1s"}}>
        <iframe 
            className = "mt-6 aspect-video w-full rounded"
            src = "https://www.youtube.com/embed/hiF0ycdNOG8?autoplay=1&mute=1&loop=1&playlist=hiF0ycdNOG8&playsinline=1"
            title = "block brawl demo"
            allow = "autoplay"
            allowFullScreen
        ></iframe>
        </span>
        
        
        </div>
    </main>
    )
}