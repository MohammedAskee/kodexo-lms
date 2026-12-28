"use client";

import { CourseSidebarDataType } from "@/app/data/course/get-course-sidebar-data";
import { Progress } from "@/components/ui/progress";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { ChevronDown, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LessonItem } from "./LessonItem";
import { usePathname } from "next/navigation";
import { useCourseProgress } from "@/hooks/use-course-progress";

interface iAppProps {
  course: CourseSidebarDataType["course"];
}

export function CourseSidebar({ course }: iAppProps) {
  const pathname = usePathname();
  const currentLessonId = pathname?.split("/").pop();
  const { totalLessons, completedLessons, progressPercentage } = useCourseProgress({ courseData: course });

  return (
    <div className="flex flex-col h-full gap-2">
      <div className="pb-4 pr-4 border-b border-border">
        <div className="flex items-center gap-3 mb-3">
          <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <Play className="size-6 text-primary" />
          </div>
          {/* Course Title and Category */}
          <div className="flex-1 min-w-0">
            <h1 className="font-semibold text-base leading-tight truncate">
              {course.title}
            </h1>
            <p className="mt-1 text-xs text-muted-foreground truncate">
              {course.category}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">{completedLessons}/{totalLessons} Lessons</span>
          </div>
          <Progress value={progressPercentage} className="h-1.5" />
          <p className="text-xs text-muted-foreground">{progressPercentage}% Completed</p>
        </div>
      </div>

      {/* Chapter List & Lessons */}
      <div className="py-4 pr-4 space-y-3">
        {course.chapter.map((chapter, index) => (
          <Collapsible key={chapter.id} defaultOpen={index === 0}>
            <CollapsibleTrigger
              render={
                <Button
                  variant="outline"
                  className="w-full p-3 h-auto flex items-center gap-2"
                >
                  <div className="shrink-0">
                    <ChevronDown className="size-4 text-primary" />
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <p className="font-semibold text-sm truncate text-foreground">
                      {chapter.position}: {chapter.title}
                    </p>
                    <p className="font-medium text-[11px] truncate text-muted-foreground">
                      {chapter.lessons.length}{" "}
                      {chapter.lessons.length > 1 ? "Lessons" : "Lesson"}
                    </p>
                  </div>
                </Button>
              }
            />
            <CollapsibleContent className="mt-3 pl-3 border-l-3 border-primary space-y-2">
              {chapter.lessons.map((lesson) => (
                <LessonItem
                  key={lesson.id}
                  lesson={lesson}
                  slug={course.slug}
                  isActive={currentLessonId === lesson.id}
                  completedLesson={lesson.lessonProgress.find(
                    (progress) => progress.lessonId === lesson.id
                  )?.completed || false}
                />
              ))}
            </CollapsibleContent>
          </Collapsible>
        ))}
      </div>
    </div>
  );
}
