import { PublicCourseType } from "@/app/data/course/get-all-courses";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useConstructUrl } from "@/hooks/use-construct-url";
import { cn } from "@/lib/utils";
import { Clock, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";


interface iAppProps {
    data: PublicCourseType;
}

export function PublicCourseCard({ data }: iAppProps) {
    const thumbnailUrl = useConstructUrl(data.fileKey);

    return (
        <Card className="group relative flex flex-col overflow-hidden rounded-[14px] border border-border/80 bg-card p-2 shadow-xs transition-all duration-200 hover:border-primary/30 hover:shadow-md dark:border-border/60 dark:shadow-none dark:hover:border-primary/40">
            {/* Inner radius (12px) = outer (20px) - p-2 (8px) */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted ring-1 ring-border/50">
                <Image
                    src={thumbnailUrl}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    alt={data.title}
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
            </div>

            <div className="flex flex-1 flex-col justify-between px-2">
                {/* Level, Title, smDesc */}
                <div>
                    <p className="text-xs font-medium text-primary">
                        {data.level}
                    </p>

                    <Link href={`/courses/${data.slug}`} className="group/title block">
                        <h3 className="mt-2 line-clamp-2 text-[15px] font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover/title:text-primary">
                            {data.title}
                        </h3>

                        <p className="mt-2 line-clamp-1 text-xs text-muted-foreground">
                            {data.smallDescription}
                        </p>
                    </Link>
                </div>

                {/* Duration, Category */}
                <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="inline-flex shrink-0 items-center gap-2 text-xs font-medium text-muted-foreground">
                        <Clock className="size-3.5 text-muted-foreground" />
                        {data.duration} hrs
                    </span>

                    <Badge
                        variant="secondary"
                        className="inline-flex max-w-[65%] items-center gap-2 rounded-xl bg-primary/10 px-2 py-1 text-xs font-medium text-primary hover:bg-primary/15 dark:bg-primary/15 dark:hover:bg-primary/20"
                    >
                        <Tag className="size-4 shrink-0" />
                        <span className="truncate leading-normal">{data.category}</span>
                    </Badge>
                </div>
            </div>

            {/* Learn More */}
            <div className="px-2 pb-2">
                <Link
                    href={`/courses/${data.slug}`}
                    className={cn(
                        buttonVariants({ variant: "glass", size: "sm" }),
                        "w-full rounded-xl border-border/80 text-xs font-medium text-foreground hover:border-primary/30 hover:bg-primary/10 hover:text-primary"
                    )}
                >
                    <span>Learn More</span>
                </Link>
            </div>
        </Card>
    );
}

export function PublicCourseCardSkeleton() {
    return (
        <Card className="flex flex-col overflow-hidden rounded-[14px] border border-border/80 bg-card p-2 shadow-xs dark:border-border/60 dark:shadow-none">
            {/* Thumbnail placeholder */}
            <Skeleton className="aspect-video w-full rounded-xl" />

            <div className="flex flex-1 flex-col justify-between px-2">
                {/* Level, Title, smDesc */}
                <div>
                    {/* Level eyebrow */}
                    <Skeleton className="h-4 w-16 rounded-md" />

                    {/* 2-line Title */}
                    <div className="mt-2 space-y-1.5">
                        <Skeleton className="h-4 w-full rounded-md" />
                        <Skeleton className="h-4 w-3/4 rounded-md" />
                    </div>

                    {/* 1-line smallDescription */}
                    <Skeleton className="mt-2 h-3.5 w-5/6 rounded-md" />
                </div>

                {/* Duration, Category */}
                <div className="mt-4 flex items-center justify-between gap-2">
                    <Skeleton className="h-4 w-16 rounded-md" />
                    <Skeleton className="h-6 w-24 rounded-xl" />
                </div>
            </div>

            {/* Learn More button placeholder */}
            <div className="px-2 pb-2">
                <Skeleton className="h-8 w-full rounded-xl" />
            </div>
        </Card>
    );
}
