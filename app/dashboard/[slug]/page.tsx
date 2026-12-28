import { Suspense } from "react";
import { getCourseSidebarData } from "@/app/data/course/get-course-sidebar-data";
import { redirect } from "next/navigation";

interface iAppProps {
  params: Promise<{ slug: string }>;
}

export default function CourseSlugRoute({ params }: iAppProps) {
  return (
    <Suspense fallback={<CourseRedirectSkeleton />}>
      <CourseRedirect params={params} />
    </Suspense>
  );
}

async function CourseRedirect({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = await getCourseSidebarData(slug);

  const firstLesson = course.course.chapter
    .flatMap((chapter) => chapter.lessons)
    .sort((a, b) => a.position - b.position)[0];

  if (firstLesson) {
    redirect(`/dashboard/${slug}/${firstLesson.id}`);
  }

  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <h2 className="text-2xl font-bold mb-2">No lessons available</h2>
      <p className="text-muted-foreground">
        Please check back later for new lessons.
      </p>
    </div>
  );
}

function CourseRedirectSkeleton() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-2">
      <div className="h-8 w-56 rounded bg-muted animate-pulse" />
      <div className="h-4 w-72 rounded bg-muted animate-pulse" />
    </div>
  );
}