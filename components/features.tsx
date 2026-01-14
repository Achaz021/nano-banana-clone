import { MessageSquare, User, Layers, Zap, Images, Megaphone } from "lucide-react"

const features = [
  {
    icon: MessageSquare,
    title: "Natural Language Editing",
    description: "Edit images using simple text prompts. Our AI understands complex instructions like GPT for images",
  },
  {
    icon: User,
    title: "Character Consistency",
    description: "Maintain perfect character details across edits. Excels at preserving faces and identities",
  },
  {
    icon: Layers,
    title: "Scene Preservation",
    description: "Seamlessly blend edits with original backgrounds. Superior scene fusion technology",
  },
  {
    icon: Zap,
    title: "One-Shot Editing",
    description: "Perfect results in a single attempt. Solves one-shot image editing challenges effortlessly",
  },
  {
    icon: Images,
    title: "Multi-Image Context",
    description: "Process multiple images simultaneously. Support for advanced multi-image editing workflows",
  },
  {
    icon: Megaphone,
    title: "AI UGC Creation",
    description: "Create consistent AI influencers and UGC content. Perfect for social media and marketing",
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 relative overflow-hidden">
      {/* Banana decorations */}
      <div className="absolute top-10 right-10 text-4xl opacity-10 rotate-[20deg] select-none">🍌</div>
      <div className="absolute bottom-20 left-10 text-5xl opacity-10 rotate-[-15deg] select-none">🍌</div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-primary-foreground uppercase tracking-wide mb-2">Core Features</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Banana Editor?</h3>
          <p className="text-muted-foreground max-w-xl mx-auto">
            The most advanced AI image editor. Revolutionize your photo editing with natural language understanding
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg hover:border-primary/30 transition-all"
            >
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h4>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
