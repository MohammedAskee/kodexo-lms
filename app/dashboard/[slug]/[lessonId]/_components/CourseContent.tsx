"use client";

import { useEffect, useRef, useTransition } from "react";
import { LessonContentType } from "@/app/data/course/get-lesson-content";
import { RenderDescription } from "@/components/rich-text-editor/RenderDescription";
import { Button } from "@/components/ui/button";
import { useConstructUrl } from "@/hooks/use-construct-url";
import { BookIcon, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { markLessonAsComplete } from "../actions";
import { tryCatch } from "@/hooks/try-catch";
import { useConfetti } from "@/hooks/use-confetti";

interface iAppProps {
  data: LessonContentType;
}

export function CourseContent({ data }: iAppProps) {
  const [isPending, startTransition] = useTransition();
  const { triggerConfetti } = useConfetti();

  function onSubmit() {
    startTransition(async () => {
      const { data: result, error } = await tryCatch(
        markLessonAsComplete(data.id, data.chapter.course.slug),
      );

      if (error) {
        toast.error("An Unexpected error occurred. Please try again.");
        return;
      }

      if (result.status === "success") {
        toast.success(result.message);
        triggerConfetti();
      } else if (result.status === "error") {
        toast.error(result.message);
      }
    });
  }

  return (
    <div className="flex flex-col h-full bg-background pl-6">
      <VideoPlayer
        thumbnailKey={data.thumbnailKey ?? ""}
        videoKey={data.videoKey ?? ""}
      />

      <div className="py-4 border-b">
        {data.lessonProgress.length > 0 ? (
          <Button variant="outline" className="bg-green-500/10 text-green-600">
            <CheckCircle className="size-4 mr-2 text-green-600" />
            Completed
          </Button>
        ) : (
          <Button variant="outline" onClick={onSubmit} disabled={isPending}>
            <CheckCircle className="size-4 mr-2 text-green-600" />
            Mark as Complete
          </Button>
        )}
      </div>

      <div className="space-y-3 pt-3">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          {data.title}
        </h1>
        {data.description && (
          <LessonDescription description={data.description} />
        )}
      </div>
    </div>
  );
}

function VideoPlayer({
  thumbnailKey,
  videoKey,
}: {
  thumbnailKey: string;
  videoKey: string;
}) {
  const videoUrl = useConstructUrl(videoKey);
  const thumbnailUrl = useConstructUrl(thumbnailKey);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const blockContextMenu = (e: MouseEvent) => e.preventDefault();

    const blockShortcuts = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;

      // Ctrl/Cmd + S (save), U (view source), Shift + I/J/C (devtools)
      if (
        (mod && ["s", "u"].includes(key)) ||
        (mod && e.shiftKey && ["i", "j", "c"].includes(key)) ||
        e.key === "F12"
      ) {
        e.preventDefault();
      }
    };

    // Also block dragstart so the video can't be dragged out
    const blockDrag = (e: DragEvent) => e.preventDefault();

    video.addEventListener("contextmenu", blockContextMenu);
    video.addEventListener("dragstart", blockDrag);
    document.addEventListener("keydown", blockShortcuts);

    return () => {
      video.removeEventListener("contextmenu", blockContextMenu);
      video.removeEventListener("dragstart", blockDrag);
      document.removeEventListener("keydown", blockShortcuts);
    };
  }, []);

  if (!videoKey) {
    return (
      <div className="aspect-video bg-muted rounded-lg flex flex-col items-center justify-center">
        <BookIcon className="size-16 text-primary mx-auto mb-4" />
        <p className="text-muted-foreground">No video available</p>
      </div>
    );
  }

  return (
    <div
      className="aspect-video bg-black rounded-lg overflow-hidden relative select-none"
      onContextMenu={(e) => e.preventDefault()}
    >
      <video
        ref={videoRef}
        controls
        controlsList="nodownload noplaybackrate noremoteplayback"
        onContextMenu={(e) => e.preventDefault()}
        poster={thumbnailKey ? thumbnailUrl : undefined}
        className="w-full h-full"
      >
        <source src={videoUrl} type="video/mp4" />
        <source src={videoUrl} type="video/webm" />
        <source src={videoUrl} type="video/ogg" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

function LessonDescription({ description }: { description: string }) {
  let parsed: unknown = null;
  try {
    parsed = JSON.parse(description);
  } catch {
    parsed = null;
  }

  if (parsed) {
    return <RenderDescription json={parsed} />;
  }

  return (
    <p className="text-muted-foreground whitespace-pre-wrap">{description}</p>
  );
}
