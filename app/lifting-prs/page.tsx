import type { Metadata } from "next";
import MediaGallery from "@/components/MediaGallery";
import { liftingVideos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Lifting PRs",
  description: "A video collection of personal records and training milestones.",
};

export default function LiftingPRsPage() {
  return (
    <MediaGallery
      eyebrow="Personal / Strength"
      title="Lifting PRs"
      description="Personal records and training milestones, one lift at a time."
      emptyTitle="The record starts here."
      emptyDescription="Selected lifting clips will be added here as the collection grows."
      icon="lifting"
      videos={liftingVideos}
    />
  );
}
