import type { Metadata } from "next";
import Link from "next/link";
import StoryDeck from "@/components/sections/StoryDeck";
import JsonLd from "@/components/JsonLd";
import { buildStoryGraph } from "@/content/seo";

export const metadata: Metadata = {
  title: "Full History: From Game Maps to Cloud Infrastructure",
  description:
    "The long version of Nicolas Cossu's path: from Minecraft maps, through electronics and data science, to designing cloud infrastructure at Luno and co-founding the software studio Exos.",
  alternates: { canonical: "/story/" },
  openGraph: {
    title: "Nicolas Cossu — Full History",
    description:
      "From Minecraft maps to designing the cloud infrastructure behind live systems.",
    url: "/story/",
    type: "profile",
  },
};

export default function StoryPage() {
  return (
    <>
      <JsonLd data={buildStoryGraph()} />
      <Link
        href="/"
        style={{ mixBlendMode: "difference" }}
        className="label fixed left-6 top-6 z-50 text-cotton transition-opacity hover:opacity-60 md:left-10 md:top-8"
      >
        ← Back
      </Link>

      <StoryDeck />
    </>
  );
}
