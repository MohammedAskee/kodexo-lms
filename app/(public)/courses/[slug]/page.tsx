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
                    <Card className="py-0">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <span className="text-lg font-medium">Price:</span>
                                <span className="text-2xl font-bold text-primary">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(course.price)}</span>
                            </div>

                            <div className="mb-6 space-y-4 rounded-lg bg-muted p-4">
                                <h4 className="font-medium">What you will learn: </h4>
                                <div className="flex flex-col gap-6">
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                                            <Clock className="size-4" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Duration</p>
                                            <p className="text-xs text-muted-foreground">{course.duration} hours</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                                            <Signal className="size-4" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Difficulty Level</p>
                                            <p className="text-xs text-muted-foreground">{course.level}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                                            <LayoutGrid className="size-4" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Category</p>
                                            <p className="text-xs text-muted-foreground">{course.category}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                                            <BookOpen className="size-4" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Total Lessons</p>
                                            <p className="text-xs text-muted-foreground">{course.chapter.reduce(
                                                (total, chapter) => total + chapter.lessons.length,
                                                0
                                            )}{" "}
                                                {course.chapter.reduce(
                                                    (total, chapter) => total + chapter.lessons.length,
                                                    0
                                                ) === 1
                                                    ? "Lesson"
                                                    : "Lessons"}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mb-6 space-y-2">
                                <h4>This Course Includes:</h4>
                                <ul className="space-y-3">
                                    <li className="flex items-center gap-2 text-sm">
                                        <div className="rounded-full bg-green-500/10 text-green-500 p-1">
                                            <CheckIcon className="size-3" />
                                        </div>
                                        <span>Lifetime Access</span>
                                    </li>
                                    <li className="flex items-center gap-2 text-sm">
                                        <div className="rounded-full bg-green-500/10 text-green-500 p-1">
                                            <CheckIcon className="size-3" />
                                        </div>
                                        <span>Access via Mobile and Desktop</span>
                                    </li>
                                    <li className="flex items-center gap-2 text-sm">
                                        <div className="rounded-full bg-green-500/10 text-green-500 p-1">
                                            <CheckIcon className="size-3" />
                                        </div>
                                        <span>Certificate of Completion</span>
                                    </li>
                                </ul>
                            </div>

                            {isEnrolled ? (
                                <Link href="/dashboard" className={buttonVariants({className: "w-full"})}>
                                    Watch Course
                                </Link>
                            ) : (
                                <EnrollmentButton courseId={course.id}/>
                            )}

                            <p className="mt-3 text-center text-xs text-muted-foreground">Risk-free for 30 days — full money-back guarantee</p>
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
