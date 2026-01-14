import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      {/* Banana decorations */}
      <div className="absolute top-20 left-10 text-6xl opacity-20 rotate-[-20deg] select-none">🍌</div>
      <div className="absolute top-40 right-20 text-5xl opacity-15 rotate-[30deg] select-none">🍌</div>
      <div className="absolute bottom-20 left-1/4 text-4xl opacity-10 rotate-[15deg] select-none">🍌</div>
      <div className="absolute top-60 right-1/3 text-3xl opacity-10 rotate-[-10deg] select-none">🍌</div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-primary/20 text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6 border border-primary/30">
          <span>🍌</span>
          The AI model that outperforms competitors
          <Link href="#editor" className="underline">
            Try Now →
          </Link>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance">Banana Editor</h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
          Transform any image with simple text prompts. Our advanced AI model delivers consistent character editing and
          scene preservation. Experience the future of AI image editing.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#editor"
            className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity flex items-center gap-2 shadow-lg"
          >
            Start Editing
            <span>🍌</span>
          </Link>
          <Link
            href="#showcase"
            className="text-foreground px-8 py-4 rounded-xl font-semibold text-lg border border-border hover:bg-secondary transition-colors"
          >
            View Examples
          </Link>
        </div>

        <div className="flex items-center justify-center gap-6 mt-12 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            One-shot editing
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Multi-image support
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Natural language
          </div>
        </div>
      </div>
    </section>
  )
}
