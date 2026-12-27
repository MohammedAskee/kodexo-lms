import { Suspense } from "react";
import Image from "next/image";
import { getIndividualCourse } from "@/app/data/course/get-course";
import { env } from "@/lib/env";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, ChartNoAxesColumnIncreasing, CheckIcon, ChevronDown, Clock, FolderKanban, LayoutGrid, Play, Signal } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { RenderDescription } from "@/components/rich-text-editor/RenderDescription";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { Card, CardContent } from "@/components/ui/card";
import { checkIfCourseBought } from "@/app/data/user/user-is-enrolled";
import Link from "next/link";
import { EnrollmentButton } from "./_components/EnrollmentButton";
import { buttonVariants } from "@/components/ui/button";
import { BackButton } from "./_components/BackButton";

type Params = Promise<{ slug: string }>;

async function CourseDetail({ params }: { params: Params }) {
    const { slug } = await params;
    const course = await getIndividualCourse(slug);
    const isEnrolled = await checkIfCourseBought(course.id);

    const baseUrl = env.NEXT_PUBLIC_AWS_URL_S3.replace(/\/+$/, "");
    const bucket = env.NEXT_PUBLIC_S3_BUCKET_NAME_IMAGES.replace(/^\/+|\/+$/g, "");
    const key = course.fileKey?.replace(/^\/+/, "");
    const thumbnailUrl = key
        ? `${baseUrl}/object/public/${bucket}/${key}`
        : "/images/course-placeholder.png";

    return (
        <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="order-1 lg:col-span-2">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted ring-1 ring-border/50">
                    <Image
                        src={thumbnailUrl}
                        alt={course.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 66vw"
                        className="object-cover"
                        priority
                    />
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
                </div>

                <div className="mt-8 space-y-6">
                    <div className="space-y-4">
                        <h1 className="text-3xl font-semibold tracking-tight">
                            {course.title}
                        </h1>
                        <p className="line-clamp-2 text-base leading-relaxed text-muted-foreground">
                            {course.smallDescription}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-4">
                        <Badge className="inline-flex items-center gap-2 rounded-xl px-3 py-1">
                            <ChartNoAxesColumnIncreasing className="size-4 shrink-0" />
                            <span className="leading-normal">{course.level}</span>
                        </Badge>
                        <Badge className="inline-flex items-center gap-2 rounded-xl px-3 py-1">
                            <FolderKanban className="size-4 shrink-0" />
                            <span className="leading-normal">{course.category}</span>
                        </Badge>
                        <Badge className="inline-flex items-center gap-2 rounded-xl px-3 py-1">
                            <Clock className="size-4 shrink-0" />
                            <span className="leading-normal">{course.duration} hours</span>
                        </Badge>
                    </div>

                    <Separator />

                    <div className="space-y-6">
                        <h2 className="text-2xl font-semibold tracking-tight">Course Description
                        </h2>
                        <RenderDescription json={JSON.parse(course.description)} />
                    </div>
                </div>

                {/* Course Content */}
                <div className="mt-12 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-semibold tracking-tight">Course Content
                        </h2>

                        <div>
                            {course.chapter.length}{" "}
                            {course.chapter.length === 1 ? "Chapter" : "Chapters"} |{" "}
                            {course.chapter.reduce(
                                (total, chapter) => total + chapter.lessons.length,
                                0
                            )}{" "}
                            {course.chapter.reduce(
                                (total, chapter) => total + chapter.lessons.length,
                                0
                            ) === 1
                                ? "Lesson"
                                : "Lessons"}
                        </div>
                    </div>

                    <div className="space-y-4">
                        {course.chapter.map((chapter, index) => (
                            <Collapsible key={chapter.id} defaultOpen={index === 0}>
                                <Card className="p-0 overflow-hidden border-2 transition-all duration-200 hover:shadow-md gap-0">
                                    <CollapsibleTrigger>
                                        <div>
                                            <CardContent className="p-6 hover:bg-muted/50 transition-colors">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-4">
                                                        <p className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">{index + 1}</p>
                                                        <div>
                                                            <h3 className="text-xl font-semibold text-left">{chapter.title}</h3>
                                                            <p className="text-sm text-muted-foreground mt-1 text-left">
                                                                {chapter.lessons.length} {chapter.lessons.length > 1 ? "Lessons" : "Lesson"}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-4">
                                                        <Badge variant="outline" className="text-xs">
                                                            {chapter.lessons.length} {chapter.lessons.length > 1 ? "Lessons" : "Lesson"}
                                                        </Badge>
                                                        <ChevronDown className="size-5 text-muted-foreground" />
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </div>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <div className="border-top bg-muted/20">
                                            <div className="p-6 pt-4 space-y-4">{
                                                chapter.lessons.map((lesson, lessonIndex) => (
                                                    <div key={lesson.id} className="flex items-center gap-4 rounded-lg p-3 hover:bg-accent transition-colors group">
                                                        <div className="flex size-8 items-center justify-center rounded-full bg-background border-2 border-primary/20">
                                                            <Play className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                                                        </div>
                                                        <div className="flex-1">
                                                            <p className="font-medium text-sm">{lesson.title}</p>
                                                            <p className="text-xs text-muted-foreground mt-1">Lesson {lessonIndex + 1}</p>
                                                        </div>
                                                    </div>
                                                ))}</div>

                                        </div>
                                    </CollapsibleContent>
                                </Card>
                            </Collapsible>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Col */}
            <div className="order-2 lg:col-span-1">
                <div className="sticky top-20">
                    <Card className="relative overflow-hidden border-border/60 bg-card/70 backdrop-blur-xl shadow-[0_8px_40px_-12px_rgba(0,0,0,0.35)] py-0">
                        {/* Ambient corner glow */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-primary/15 blur-3xl"
                        />
                        {/* Top gradient hairline */}
                        <div
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent"
                        />

                        <CardContent className="relative p-0">
                            {/* Price Header */}
                            <div className="px-6 py-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                                            One-time payment
                                        </p>
                                        <p className="mt-1 text-3xl font-bold tracking-tight tabular-nums">
                                            {new Intl.NumberFormat("en-US", {
                                                style: "currency",
                                                currency: "USD",
                                            }).format(course.price)}
                                        </p>
                                    </div>
                                    <Badge
                                        variant="secondary"
                                        className="border border-primary/20 bg-primary/10 text-primary hover:bg-primary/10"
                                    >
                                        Full access
                                    </Badge>
                                </div>
                            </div>

                            {/* Faded divider */}
                            <div className="h-px bg-linear-to-r from-transparent via-border to-transparent" />

                            <div className="p-6 space-y-4">
                                {/* Bento Stats Grid */}
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="group flex flex-col gap-2 rounded-xl border border-border/50 bg-muted/30 p-3.5 transition-colors hover:border-primary/30 hover:bg-muted/50">
                                        <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <Clock className="size-4" />
                                        </div>
                                        <div>
                                            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                                                Duration
                                            </p>
                                            <p className="text-sm font-semibold">
                                                {course.duration} hours
                                            </p>
                                        </div>
                                    </div>

                                    <div className="group flex flex-col gap-2 rounded-xl border border-border/50 bg-muted/30 p-3.5 transition-colors hover:border-primary/30 hover:bg-muted/50">
                                        <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <Signal className="size-4" />
                                        </div>
                                        <div>
                                            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                                                Level
                                            </p>
                                            <p className="text-sm font-semibold">
                                                {course.level}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="group flex flex-col gap-2 rounded-xl border border-border/50 bg-muted/30 p-3.5 transition-colors hover:border-primary/30 hover:bg-muted/50">
                                        <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <LayoutGrid className="size-4" />
                                        </div>
                                        <div>
                                            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                                                Category
                                            </p>
                                            <p className="text-sm font-semibold truncate">
                                                {course.category}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="group flex flex-col gap-2 rounded-xl border border-border/50 bg-muted/30 p-3.5 transition-colors hover:border-primary/30 hover:bg-muted/50">
                                        <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <BookOpen className="size-4" />
                                        </div>
                                        <div>
                                            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                                                Lessons
                                            </p>
                                            <p className="text-sm font-semibold">
                                                {course.chapter.reduce(
                                                    (total, chapter) =>
                                                        total + chapter.lessons.length,
                                                    0
                                                )}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Includes */}
                                <div className="space-y-3">
                                    <h4 className="text-sm font-semibold tracking-tight">
                                        This course includes
                                    </h4>
                                    <ul className="space-y-2.5">
                                        {[
                                            "Lifetime access",
                                            "Access on mobile and desktop",
                                            "Certificate of completion",
                                        ].map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-center gap-2.5 text-sm"
                                            >
                                                <div className="flex size-5 shrink-0 items-center justify-center rounded-full bg-green-500/15 text-green-500">
                                                    <CheckIcon className="size-3" />
                                                </div>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* CTA */}
                                <div className="space-y-3 pt-1">
                                    {isEnrolled ? (
                                        <Link
                                            href="/dashboard"
                                            className={buttonVariants({
                                                size: "lg",
                                                className:
                                                    "w-full cursor-pointer shadow-lg shadow-primary/20",
                                            })}
                                        >
                                            Watch Course
                                        </Link>
                                    ) : (
                                        <EnrollmentButton courseId={course.id} />
                                    )}

                                    {/* Trust pill */}
                                    <div className="flex justify-center">
                                        <div className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-muted/40 px-3 py-1 text-xs text-muted-foreground">
                                            30-day money-back guarantee
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}


// Skeleton Fallback Component
function CourseDetailFallback() {
    return (
        <div aria-busy="true" className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Left Column */}
            <div className="order-1 lg:col-span-2">
                {/* Thumbnail */}
                <Skeleton className="aspect-video w-full rounded-xl" />

                <div className="mt-8 space-y-6">
                    {/* Title + small description */}
                    <div className="space-y-4">
                        <Skeleton className="h-9 w-3/4 rounded-xl" />
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-full rounded-md" />
                            <Skeleton className="h-4 w-5/6 rounded-md" />
                        </div>
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-4">
                        <Skeleton className="h-7 w-28 rounded-xl" />
                        <Skeleton className="h-7 w-36 rounded-xl" />
                        <Skeleton className="h-7 w-28 rounded-xl" />
                    </div>

                    <Separator />

                    {/* Course Description */}
                    <div className="space-y-4">
                        <Skeleton className="h-8 w-56 rounded-xl" />
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-full rounded-md" />
                            <Skeleton className="h-4 w-full rounded-md" />
                            <Skeleton className="h-4 w-4/5 rounded-md" />
                            <Skeleton className="h-4 w-3/4 rounded-md" />
                        </div>
                    </div>
                </div>

                {/* Course Content */}
                <div className="mt-12 space-y-6">
                    <div className="flex items-center justify-between">
                        <Skeleton className="h-8 w-48 rounded-xl" />
                        <Skeleton className="h-4 w-40 rounded-md" />
                    </div>

                    {/* Chapter cards */}
                    <div className="space-y-4">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <Card key={index} className="p-0 overflow-hidden border-2 gap-0">
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <Skeleton className="size-10 rounded-full" />
                                            <div className="space-y-2">
                                                <Skeleton className="h-5 w-48 rounded-md" />
                                                <Skeleton className="h-3 w-20 rounded-md" />
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <Skeleton className="h-6 w-20 rounded-md" />
                                            <Skeleton className="size-5 rounded-md" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Column */}
            <div className="order-2 lg:col-span-1">
                <div className="sticky top-20">
                    <Card className="py-0">
                        <CardContent className="p-6">
                            {/* Price */}
                            <div className="flex items-center justify-between mb-6">
                                <Skeleton className="h-5 w-14 rounded-md" />
                                <Skeleton className="h-8 w-28 rounded-md" />
                            </div>

                            {/* What you will learn */}
                            <div className="mb-6 space-y-4 rounded-lg bg-muted p-4">
                                <Skeleton className="h-4 w-40 rounded-md" />
                                <div className="flex flex-col gap-6">
                                    {Array.from({ length: 4 }).map((_, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <Skeleton className="size-8 rounded-full" />
                                            <div className="space-y-2">
                                                <Skeleton className="h-3 w-24 rounded-md" />
                                                <Skeleton className="h-3 w-16 rounded-md" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Includes */}
                            <div className="mb-6 space-y-2">
                                <Skeleton className="h-4 w-36 rounded-md" />
                                <ul className="space-y-3">
                                    {Array.from({ length: 3 }).map((_, i) => (
                                        <li key={i} className="flex items-center gap-2">
                                            <Skeleton className="size-5 rounded-full" />
                                            <Skeleton className="h-3 w-40 rounded-md" />
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CTA + guarantee */}
                            <Skeleton className="h-10 w-full rounded-md" />
                            <Skeleton className="mt-3 h-3 w-56 mx-auto rounded-md" />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default function SlugPage({ params }: { params: Params }) {
    return (
        <Suspense fallback={<CourseDetailFallback />}>
            <CourseDetail params={params} />
        </Suspense>
    );
}
