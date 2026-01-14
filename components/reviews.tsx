const reviews = [
  {
    name: "AIArtistPro",
    role: "Digital Creator",
    content:
      "This editor completely changed my workflow. The character consistency is incredible - miles ahead of competitors!",
    avatar: "A",
  },
  {
    name: "ContentCreator",
    role: "UGC Specialist",
    content:
      "Creating consistent AI influencers has never been easier. It maintains perfect face details across edits!",
    avatar: "C",
  },
  {
    name: "PhotoEditor",
    role: "Professional Editor",
    content: "One-shot editing is basically solved with this tool. The scene blending is so natural and realistic!",
    avatar: "P",
  },
]

export default function Reviews() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Banana decorations */}
      <div className="absolute top-20 left-20 text-4xl opacity-10 rotate-[-25deg] select-none">🍌</div>
      <div className="absolute bottom-10 right-20 text-5xl opacity-10 rotate-[20deg] select-none">🍌</div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-primary-foreground uppercase tracking-wide mb-2">User Reviews</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">What creators are saying</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div key={index} className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary-foreground font-bold">
                  {review.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{review.name}</h4>
                  <p className="text-sm text-muted-foreground">{review.role}</p>
                </div>
              </div>
              <p className="text-muted-foreground italic">&ldquo;{review.content}&rdquo;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
