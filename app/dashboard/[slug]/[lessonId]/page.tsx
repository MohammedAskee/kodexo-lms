import { Suspense } from "react";
import { getLessonContent } from "@/app/data/course/get-lesson-content";
import { CourseContent } from "./_components/CourseContent";

type Params = Promise<{ slug: string; lessonId: string }>;

export default function LessonContentPage({
  params,
}: {
  params: Params;
}) {
  return (
    <Suspense fallback={<LessonContentSkeleton />}>
      <LessonContentLoader params={params} />
    </Suspense>
  );
}

async function LessonContentLoader({ params }: { params: Params }) {
  const { lessonId } = await params;
  const data = await getLessonContent(lessonId);
  return <CourseContent data={data} />;
}

function LessonContentSkeleton() {
  return (
    <div className="flex flex-col h-full pl-6 space-y-4">
      <div className="aspect-video w-full rounded-lg bg-muted animate-pulse" />
      <div className="h-9 w-40 rounded bg-muted animate-pulse" />
      <div className="h-6 w-2/3 rounded bg-muted animate-pulse" />
      <div className="h-4 w-full rounded bg-muted animate-pulse" />
      <div className="h-4 w-5/6 rounded bg-muted animate-pulse" />
    </div>
  );
}