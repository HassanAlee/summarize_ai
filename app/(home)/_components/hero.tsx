import Navbar from "@/components/shared/navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <div className="min-h-screen w-full bg-background relative overflow-hidden flex flex-col">
      {/* Animated background layers */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 80% 60% at 50% 40%, rgba(139,92,246,0.15), transparent),
            radial-gradient(ellipse 60% 50% at 60% 50%, rgba(196,181,253,0.2), transparent),
            radial-gradient(ellipse 40% 30% at 40% 60%, rgba(167,139,250,0.1), transparent)
          `,
        }}
      />
      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
      <Navbar />
      {/* Centered hero content */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 pb-20 relative z-10">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-8 text-center">
          {/* Animated badge */}
          <Badge
            variant="outline"
            className="px-4 py-1.5 text-sm font-medium border-primary/30 bg-primary/5 text-primary backdrop-blur-sm animate-[fadeInDown_0.6s_ease-out]"
          >
            ✨ Powered by Gemini AI
          </Badge>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground leading-[1.1] tracking-tight animate-[fadeInUp_0.6s_ease-out_0.1s_both]">
            Turn 100 pages into <br />
            <span className="bg-linear-to-r from-primary via-purple-500 to-violet-400 bg-clip-text text-transparent">
              1 paragraph instantly.
            </span>{" "}
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed animate-[fadeInUp_0.6s_ease-out_0.2s_both]">
            Stop drowning in documents. Upload any PDF and let our advanced AI
            extract the signal from the noise, summarize key points, and answer
            your questions — in seconds.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-2 animate-[fadeInUp_0.6s_ease-out_0.3s_both]">
            <Button
              size="lg"
              className="rounded-full px-8 text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105 group"
            >
              Get Started Free
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 text-base font-semibold border-border/60 hover:bg-accent/50 transition-all duration-300 hover:scale-105 group"
            >
              <Play className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
              Watch Demo
            </Button>
          </div>

          {/* Social proof hint */}
          <p className="text-sm text-muted-foreground/60 mt-2 animate-[fadeInUp_0.6s_ease-out_0.4s_both]">
            No credit card required · Free for up to 50 pages
          </p>
        </div>
      </section>
    </div>
  );
}
