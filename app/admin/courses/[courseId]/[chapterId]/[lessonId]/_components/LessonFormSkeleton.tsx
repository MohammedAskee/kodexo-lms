// app/admin/courses/[courseId]/[chapterId]/[lessonId]/_components/LessonFormSkeleton.tsx
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function LessonFormSkeleton() {
  return (
    <div>
      {/* Back button */}
      <Skeleton className="mb-6 h-10 w-28 rounded-md" />

      <Card>
        <CardHeader className="space-y-1.5">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </CardHeader>

        <CardContent>
          <div className="space-y-8">
            {/* Lesson Name */}
            <div className="space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-10 w-full rounded-md" />
            </div>

            {/* Description (RichTextEditor) */}
            <div className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <div className="overflow-hidden rounded-lg border">
                <div className="flex flex-wrap gap-2 border-b p-2">
                  <Skeleton className="h-8 w-8 rounded-md" />
                  <Skeleton className="h-8 w-8 rounded-md" />
                  <Skeleton className="h-8 w-8 rounded-md" />
                  <Skeleton className="h-8 w-8 rounded-md" />
                  <Skeleton className="h-8 w-20 rounded-md" />
                </div>
                <Skeleton className="h-[300px] w-full rounded-none" />
              </div>
            </div>

            {/* Thumbnail Image Uploader */}
            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <div className="container px-0">
                <Skeleton className="h-80 w-full rounded-xl border-2 border-dashed" />
              </div>
            </div>

            {/* Video File Uploader */}
            <div className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <div className="container px-0">
                <Skeleton className="h-80 w-full rounded-xl border-2 border-dashed" />
              </div>
            </div>

            {/* Save Lesson button */}
            <Skeleton className="h-10 w-32 rounded-md" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
