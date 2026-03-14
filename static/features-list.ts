import { FileText, Globe, Settings, Shield, Users, Video } from "lucide-react";

export const featuresList = [
  {
    title: "Text Summarization",
    description:
      "Quickly summarize articles, documents, and web pages into concise summaries.",
    icon: FileText,
  },
  {
    title: "Video Summaries",
    description:
      "Get key insights from videos with AI-generated summaries and transcripts.",
    icon: Video,
  },
  {
    title: "Team Collaboration",
    description:
      "Share summaries with your team and collaborate on key insights.",
    icon: Users,
  },
  {
    title: "Secure & Private",
    description:
      "Your data is encrypted and protected with enterprise-grade security.",
    icon: Shield,
  },
  {
    title: "Multiple Languages",
    description:
      "Summarize content in multiple languages and get translations.",
    icon: Globe,
  },
  {
    title: "Customizable",
    description:
      "Adjust summary length and format to meet your specific needs.",
    icon: Settings,
  },
];
