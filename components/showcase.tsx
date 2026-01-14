import Link from "next/link"

const showcaseItems = [
  {
    image: "/ai-generated-mountain-landscape-with-snow-peaks.jpg",
    title: "Ultra-Fast Mountain Generation",
    description: "Created in 0.8 seconds with optimized neural engine",
  },
  {
    image: "/ai-generated-beautiful-garden-with-flowers.jpg",
    title: "Instant Garden Creation",
    description: "Complex scene rendered in milliseconds",
  },
  {
    image: "/ai-generated-tropical-beach-sunset.jpg",
    title: "Real-time Beach Synthesis",
    description: "Photorealistic results at lightning speed",
  },
  {
    image: "/ai-generated-aurora-borealis-night-sky.jpg",
    title: "Rapid Aurora Generation",
    description: "Advanced effects processed instantly",
  },
]

export default function Showcase() {
  return (
    <section id="showcase" className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-primary-foreground uppercase tracking-wide mb-2">Showcase</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Lightning-Fast AI Creations</h3>
          <p className="text-muted-foreground max-w-xl mx-auto">See what Banana Editor generates in milliseconds</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {showcaseItems.map((item, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                  <span>🍌</span>
                  Banana Speed
                </div>
              </div>
              <div className="p-6">
                <h4 className="text-lg font-semibold text-foreground mb-2">{item.title}</h4>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Experience the power of Banana Editor yourself</p>
          <Link
            href="#editor"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            Try Banana Editor
            <span>🍌</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
