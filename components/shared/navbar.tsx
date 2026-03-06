import React from "react";
import { BrainCircuit } from "lucide-react";
export default function Navbar() {
  return (
    <nav>
      <div>
        <article className="bg-primary inline-flex p-2 rounded-full">
          <BrainCircuit className="text-primary-foreground" />
        </article>
        <p>Summarize.ai</p>
      </div>
    </nav>
  );
}
