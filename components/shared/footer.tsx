export default function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold">Summarize.ai</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-muted-foreground hover:text-foreground">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              Terms of Service
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              Contact
            </a>
          </div>
        </div>
        <div className="text-center mt-8">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} Summarize.ai. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
