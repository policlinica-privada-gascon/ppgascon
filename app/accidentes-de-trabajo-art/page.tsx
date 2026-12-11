import type { Metadata } from "next";
import { TopicPage, topicMetadata } from "@/components/topic-page";
import { topicPages } from "@/lib/topic-pages";

const page = topicPages.art;

export const metadata: Metadata = topicMetadata(page);

export default function AccidentesDeTrabajoArtPage() {
  return <TopicPage page={page} />;
}
