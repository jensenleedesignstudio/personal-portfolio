import Link from "next/link";

export default function WritingPage() {

    return (
        <main className = "writing-page flex flex-1 flex-col px-6 pt-6 text-sm text-stone-300">
            <div className = "mx-auto flex w-full max-w-[480px] flex-1 flex-col">
                

                <ul className = "mt-6 md:mt-0 space-y-4">

                    <li>
                        <span className = "reveal-line" style = {{animationDelay: "0s"}}>
                        <h2 className = "text-stone-300">
                            <Link href = "/writing/the-beauty-of-failure">
                                the beauty of failure
                            </Link>
                        </h2>
                        <p className = "mt-1 text-xs text-stone-400">
                            accepting failure, living with failure, thriving with failure
                        </p>
                        </span>
                    </li>

                    <li>
                        <span className = "reveal-line" style = {{animationDelay: "120ms"}}>
                        <h2 className = "text-stone-300">
                            <Link href = "/writing/my-thoughts-on-uni">
                                my thoughts on university so far
                            </Link>
                        </h2>
                        <p className = "mt-1 text-xs text-stone-400">
                            waterloo and the breakdown of my first 2 months 
                        </p>
                        </span>
                    </li>

                    <li>
                        <span className = "reveal-line" style = {{animationDelay: "240ms"}}>
                        <h2 className = "text-stone-300">
                            <Link href = "/writing/my-thoughts-on-gaming">
                                my thoughts on gaming
                            </Link>
                        </h2>
                        <p className = "mt-1 text-xs text-stone-400">
                            a reflection on gaming and its impact on my life
                        </p>
                        </span>
                    </li>

                    <li>
                        <span className = "reveal-line" style = {{animationDelay: "360ms"}}>
                        <h2 className = "text-stone-300">
                            <Link href = "/writing/romantic-obsession">
                                romantic obsession
                            </Link>
                        </h2>
                        <p className = "mt-1 text-xs text-stone-400">
                            your lack of personal purpose is causing your romantic obsession
                        </p>
                        </span>
                    </li>
                    
                </ul>

            
            </div>
        </main>
    )
}