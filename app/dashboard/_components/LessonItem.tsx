import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Play, Check } from "lucide-react";
import Link from "next/link";

interface iAppProps {
  lesson: {
    id: string;
    title: string;
    position: number;
    description: string | null;
  };
  slug: string;
  completedLesson?: boolean;
  isActive?: boolean;
}

export function LessonItem({
  lesson,
  slug,
  completedLesson,
  isActive
}: iAppProps) {
  return (
    <Link
      href={`/dashboard/${slug}/${lesson.id}`}
      className={buttonVariants({
        variant: "outline",
        className: cn(
          "w-full p-2.5 h-auto justify-start transition-all border-2",
          completedLesson &&
            [
              // Light first, then dark for each property
              "bg-green-100 dark:bg-green-950/40",
              "text-green-700 dark:text-green-300",
              "border-green-500 dark:border-green-600",
              "hover:bg-green-200 dark:hover:bg-green-900/50",
              "hover:text-green-800 dark:hover:text-green-200",
              "hover:border-green-600 dark:hover:border-green-500/30",
            ].join(" "),
            isActive && !completedLesson && "bg-primary/10 dark:bg-primary/20 border-primary/50 hover:bg-primary/20 dark:hover:bg-primary/30 text-primary"
        ),
      })}
    >
      <div className="w-full flex items-center gap-2.5 min-w-0">
        <div className="shrink-0">
          {completedLesson ? (
            <div className="size-5 rounded-full bg-green-600 dark:bg-green-600 flex items-center justify-center">
              <Check className="size-3 text-white stroke-3" />
            </div>
          ) : (
            <div
              className={cn(
                "size-5 rounded-full border-2 flex justify-center items-center transition-colors",
                completedLesson
                  ? "bg-green-600 dark:bg-green-500 border-green-600 dark:border-green-400 text-white dark:text-green-950"
                  : "bg-background border-muted-foreground/40 text-foreground",
                  isActive ? "border-primary bg-primary/10 dark:bg-primary/20": "border-muted-foreground/60"
              )}
            >
              <Play className={cn("size-2.5 fill-current", isActive ? "text-primary": "text-muted-foreground" )} />
            </div>
          )}
        </div>
        <div className="flex-1 text-left min-w-0">
          <p
            className={cn(
              "text-xs truncate font-medium",
              completedLesson ? "text-green-800 dark:text-green-200" : isActive ? "text-primary font-semibold" : "text-foreground",
            )}
          >
            {lesson.position}. {lesson.title}
          </p>
          {completedLesson && (
            <p className="text-[10px] text-green-700 dark:text-green-300 font-medium mt-1">Completed</p>
          )}
          {isActive && !completedLesson && (
            <p className="text-[10px] text-primary font-medium mt-1">Currently Playing</p>
          )}
        </div>
      </div>
    </Link>
  );
}
