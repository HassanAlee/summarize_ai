import { Button } from "@/components/ui/button";

export default function Cta() {
  return (
    <section className="max-w-7xl mx-auto py-20 px-4 bg-primary flex flex-col items-center justify-center gap-4 rounded-xl">
      <h1 className="text-3xl md:text-4xl font-bold text-background mb-2">
        Ready to clear your backlog?
      </h1>
      <p className="text-background max-w-2xl mx-auto">
        Join 50,000+ users who are saving hours every week with Summarize.ai
      </p>
      <Button variant="secondary" className="rounded-full" size="lg">
        Get Started
      </Button>
    </section>
  );
}
