// app/admin/courses/[courseId]/[chapterId]/[lessonId]/page.tsx

import { Suspense } from "react";
import { adminGetLesson } from "@/app/data/admin/admin-get-lesson";
import { LessonForm } from "./_components/LessonForm";
import { LessonFormSkeleton } from "./_components/LessonFormSkeleton";

type Params = Promise<{
  courseId: string;
  chapterId: string;
  lessonId: string;
}>;

async function LessonEditor({ params }: { params: Params }) {
  const { courseId, chapterId, lessonId } = await params;
  const lesson = await adminGetLesson(lessonId);

  return (
    <LessonForm
      chapterId={chapterId}
      courseId={courseId}
      data={lesson}
    />
  );
}

export default function LessonIdPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<LessonFormSkeleton />}>
      <LessonEditor params={params} />
    </Suspense>
  );
}