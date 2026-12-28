import { ReactNode, Suspense } from "react";
import { CourseSidebar } from "../_components/CourseSidebar";
import { getCourseSidebarData } from "@/app/data/course/get-course-sidebar-data";

interface iAppProps {
  params: Promise<{ slug: string }>;
  children: ReactNode;
}

export default function CourseLayout({ params, children }: iAppProps) {
  return (
    <div className="flex flex-1 min-h-0">
      {/* Sidebar - left */}
      <div className="w-80 border-r border-border shrink-0 overflow-y-auto">
        <Suspense fallback={<CourseSidebarSkeleton />}>
          <CourseSidebarData params={params} />
        </Suspense>
      </div>

      {/* Main Content - right */}
      <div className="flex-1 min-w-0 overflow-y-auto">{children}</div>
    </div>
  );
}

async function CourseSidebarData({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseSidebarData(slug);
  return <CourseSidebar course={course.course} />;
}

function CourseSidebarSkeleton() {
  return (
    <div className="pr-4 space-y-3">
      <div className="h-10 w-10 rounded-lg bg-muted animate-pulse" />
      <div className="h-4 w-3/4 rounded bg-muted animate-pulse" />
      <div className="h-3 w-1/2 rounded bg-muted animate-pulse" />
      <div className="h-1.5 w-full rounded bg-muted animate-pulse mt-4" />
      <div className="space-y-2 pt-4">
        <div className="h-12 w-full rounded bg-muted animate-pulse" />
        <div className="space-y-2 border-l-3 pl-4">
          <div className="h-10 w-full rounded bg-muted animate-pulse" />
          <div className="h-8 w-full rounded bg-muted animate-pulse" />
          <div className="h-6 w-full rounded bg-muted animate-pulse" />
        </div>
        <div className="h-10 w-full rounded bg-muted animate-pulse" />
        <div className="space-y-2 border-l-3 pl-4">
          <div className="h-10 w-full rounded bg-muted animate-pulse" />
          <div className="h-8 w-full rounded bg-muted animate-pulse" />
          <div className="h-6 w-full rounded bg-muted animate-pulse" />
        </div>
        <div className="h-10 w-full rounded bg-muted animate-pulse" />
      </div>
    </div>
  );
}
