
export default function LiverTumourSegmentationPage() {

return (
    
    <main className = "flex flex-1 flex-col px-6 pt-6 text-sm text-stone-300">
        <div className = "mx-auto flex w-full max-w-[480px] flex-1 flex-col">
            

        <span className = "reveal-line" style = {{animationDelay: "0.5s"}}>
        <h1 className = "mt-6 text-2xl text-stone-50">3d liver tumour segmentation</h1>

        <a
        href = "https://github.com/jensenleedesignstudio/3d-liver-segmentation-project" 
        target = "_blank"
        rel = "noopener"
        className="mt-4 inline-block text-stone-500 underline hover:text-stone-50"
        >
        github
        </a> 

        <h1 className = "mt-4 text-sm text-stone-400">a 3d liver and tumour segmentation model using pytorch, 
            monai, and u-net to identify regions in ct scans. developed an end-to-end pipeline for preprocessing, 
            training, and inference, with a focus on reproducibility and segmentation accuracy.</h1>
        </span>

        <span className = "reveal-line" style = {{animationDelay: "1s"}}>
        <iframe 
            className = "mt-6 aspect-video w-full rounded"
            src = "https://www.youtube.com/embed/NlUQG9ndlI4?autoplay=1&mute=1&loop=1&playlist=NlUQG9ndlI4&playsinline=1"
            title = "block brawl demo"
            allow = "autoplay"
            allowFullScreen
        ></iframe>
        </span>
        
        

        </div>
    </main>
    )
}