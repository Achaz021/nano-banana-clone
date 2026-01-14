import Link from "next/link"

export default function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍌</span>
            <span className="font-bold text-xl text-foreground">Banana Editor</span>
          </div>

          <nav className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="#editor" className="hover:text-foreground transition-colors">
              Editor
            </Link>
            <Link href="#features" className="hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#showcase" className="hover:text-foreground transition-colors">
              Showcase
            </Link>
            <Link href="#faq" className="hover:text-foreground transition-colors">
              FAQ
            </Link>
          </nav>

          <p className="text-sm text-muted-foreground">© 2026 Banana Editor. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
