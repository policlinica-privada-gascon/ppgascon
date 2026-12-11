import type { Metadata } from "next";
import { TopicPage, topicMetadata } from "@/components/topic-page";
import { topicPages } from "@/lib/topic-pages";

const page = topicPages.preocupacionales;

export const metadata: Metadata = topicMetadata(page);

export default function ExamenesPreocupacionalesPage() {
  return <TopicPage page={page} />;
}
