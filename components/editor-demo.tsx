"use client"

import type React from "react"

import { useState, useCallback, useRef } from "react"
import { Upload, ImageIcon, Sparkles, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export default function EditorDemo() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [prompt, setPrompt] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
    e.target.value = ""
  }, [])

  const handleGenerate = useCallback(async () => {
    if (!uploadedImage || !prompt) return
    setIsGenerating(true)
    setError(null)
    setResult(null)
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: uploadedImage, prompt }),
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data?.error || "Failed to generate image.")
      }
      if (!data?.imageUrl) {
        throw new Error("No image returned from API.")
      }
      setResult(data.imageUrl)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
    } finally {
      setIsGenerating(false)
    }
  }, [uploadedImage, prompt])

  const clearImage = useCallback(() => {
    setUploadedImage(null)
    setResult(null)
    setError(null)
  }, [])

  return (
    <section id="editor" className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-sm font-semibold text-primary-foreground uppercase tracking-wide mb-2">Get Started</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Try The AI Editor</h3>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Experience the power of natural language image editing. Transform any photo with simple text commands
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Input */}
          <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
            <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              Prompt Engine
            </h4>

            {/* Image Upload */}
            <div className="mb-6">
              <label className="text-sm text-muted-foreground mb-2 block">Reference Image</label>
              {uploadedImage ? (
                <div className="relative rounded-xl overflow-hidden border border-border">
                  <img src={uploadedImage || "/placeholder.svg"} alt="Uploaded" className="w-full h-48 object-cover" />
                  <button
                    onClick={clearImage}
                    className="absolute top-2 right-2 bg-foreground/80 text-background p-1 rounded-full hover:bg-foreground transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div
                  onDrop={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                  className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
                >
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="image-upload"
                    ref={fileInputRef}
                  />
                  <label htmlFor="image-upload" className="cursor-pointer">
                    <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground mb-1">Drag & drop or click to upload</p>
                    <p className="text-xs text-muted-foreground">Max 10MB • PNG, JPG, WebP</p>
                  </label>
                  <Button
                    type="button"
                    variant="outline"
                    className="mt-4"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Add Image
                  </Button>
                </div>
              )}
            </div>

            {/* Prompt Input */}
            <div className="mb-6">
              <label className="text-sm text-muted-foreground mb-2 block">Main Prompt</label>
              <Textarea
                placeholder="Describe how you want to transform your image..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[100px] resize-none bg-background"
              />
            </div>

            {/* Generate Button */}
            <Button
              onClick={handleGenerate}
              disabled={!uploadedImage || !prompt || isGenerating}
              className="w-full bg-primary text-primary-foreground hover:opacity-90"
            >
              {isGenerating ? (
                <>
                  <span className="animate-spin mr-2">🍌</span>
                  Generating...
                </>
              ) : (
                <>
                  Generate Now
                  <span className="ml-2">🍌</span>
                </>
              )}
            </Button>
          </div>

          {/* Right Panel - Output */}
          <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
            <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-primary" />
              Output Gallery
            </h4>

            <div className="aspect-square rounded-xl border border-border bg-muted/30 flex items-center justify-center overflow-hidden">
              {result ? (
                <img src={result || "/placeholder.svg"} alt="Generated" className="w-full h-full object-cover" />
              ) : error ? (
                <div className="text-center p-8">
                  <p className="text-sm text-destructive font-medium">Generation failed</p>
                  <p className="text-xs text-muted-foreground mt-2">{error}</p>
                </div>
              ) : (
                <div className="text-center p-8">
                  <div className="text-5xl mb-4 opacity-50">🍌</div>
                  <p className="text-muted-foreground font-medium">Ready for instant generation</p>
                  <p className="text-sm text-muted-foreground mt-1">Enter your prompt and unleash the power</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
