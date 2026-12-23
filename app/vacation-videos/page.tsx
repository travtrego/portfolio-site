import type { Metadata } from "next";
import MediaGallery from "@/components/MediaGallery";
import { vacationVideos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Vacation Videos",
  description: "A personal video collection of travels and time away.",
};

export default function VacationVideosPage() {
  return (
    <MediaGallery
      eyebrow="Personal / Travel"
      title="Vacation Videos"
      description="A collection of travels, places, and moments worth revisiting."
      emptyTitle="Room for the next adventure."
      emptyDescription="Selected vacation videos will be added here as the collection grows."
      icon="travel"
      videos={vacationVideos}
    />
  );
}
