import { AdminCourseType } from "@/app/data/admin/admin-get-courses";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { useConstructUrl } from "@/hooks/use-construct-url";
import { ArrowRight, Eye, MoreVertical, Pencil, School, Tags, TimerIcon, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface iAppProps {
    data: AdminCourseType;
}

export function AdminCourseCard({ data }: iAppProps) {

    const thumbnailUrl = useConstructUrl(data.fileKey);
    const durationHours = Math.round(data.duration);

    return (
        <Card className="group relative py-0 gap-0">
            {/* Absolute Dropdown Actions */}
            <div className="absolute top-2 right-2 z-10">
                <DropdownMenu>
                    <DropdownMenuTrigger render={<Button variant="glass" size="icon" />}>
                        <MoreVertical className="size-4" />
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuItem render={<Link href={`/admin/courses/${data.id}/edit`} />} className="text-white focus:bg-white/15 focus:text-white data-highlighted:bg-white/15 rounded-lg cursor-pointer">
                            <Pencil className="size-4 mr-2" />
                            Edit Course
                        </DropdownMenuItem>
                        <DropdownMenuItem render={<Link href={`/admin/courses/${data.slug}`} />} className="text-white focus:bg-white/15 focus:text-white data-highlighted:bg-white/15 rounded-lg cursor-pointer">
                            <Eye className="size-4 mr-2" />
                            Preview
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem render={<Link href={`/admin/courses/${data.id}/delete`} />} className="text-red-400 focus:bg-red-500/20 focus:text-red-300 rounded-lg  cursor-pointer">
                            <Trash2 className="size-4 mr-2 text-destructive" />
                            Delete Course
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            {/* Thumbnail Image */}
            <Image
                src={thumbnailUrl}
                alt={`${data.title} thumbnail`}
                width={640}
                height={360}
                className="w-full rounded-t-lg aspect-video object-cover"
                loading="eager"
                fetchPriority="high"
            />

            <CardContent className="p-4 flex flex-col flex-1 justify-between">
                {/* Top section: title + description */}
                <div>
                    <Link
                        href={`/admin/courses/${data.id}/edit`}
                        className="font-semibold text-lg line-clamp-2 hover:underline group-hover:text-primary transition-colors"
                    >
                        {data.title}
                    </Link>

                    <p className="line-clamp-2 text-sm text-muted-foreground leading-tight mt-2">
                        {data.smallDescription}
                    </p>
                </div>

                {/* Bottom section: duration + level + category + edit button */}
                <div className="mt-4 space-y-4">
                    <div className="flex items-center gap-x-5 w-full justify-between">
                        <div className="flex items-center gap-x-4">
                            {/* Number of hours */}
                            <div className="flex items-center gap-x-2">
                                <TimerIcon className="size-6 p-1 rounded-md text-primary bg-primary/10" />
                                <p className="text-sm text-muted-foreground">{durationHours} hrs</p>
                            </div>

                            {/* Course Level */}
                            <div className="flex items-center gap-x-2">
                                <School className="size-6 p-1 rounded-md text-primary bg-primary/10" />
                                <p className="text-sm text-muted-foreground">{data.level}</p>
                            </div>
                        </div>

                        {/* Course Category */}
                        <div className="flex items-center gap-x-2">
                            <Tags className="size-6 p-1 rounded-md text-primary bg-primary/10" />
                            <p className="text-sm text-muted-foreground">{data.category}</p>
                        </div>
                    </div>

                    <Link
                        href={`/admin/courses/${data.id}/edit`}
                        className={buttonVariants({
                            className: "w-full flex items-center justify-center gap-x-2"
                        })}
                    >
                        Edit Course <ArrowRight className="size-4" />
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
}


export function AdminCourseCardSkeleton() {
    return (
        <Card className="group relative py-0 gap-0">
            <div className="absolute top-2 right-2 z-10 flex items-center gap-2">
                <Skeleton className="size-8 rounded-md" />
            </div>
            <div className="w-full relative h-fit">
                <Skeleton className="w-full aspect-video rounded-t-lg h-250px object-cover" />
            </div>
            <CardContent className="p-4 flex flex-col flex-1 justify-between">
                <Skeleton className="h-6 w-3/4 rounded-full mb-2" />
                <Skeleton className="h-4 w-full rounded-full mb-2" />
                <Skeleton className="h-4 w-full rounded-full mb-2" />
                <div className="mt-4 space-y-4">
                    <div className="flex items-center gap-x-5 w-full justify-between">
                        <div className="flex items-center gap-x-4">
                            <Skeleton className="h-6 w-16 rounded-full" />
                            <Skeleton className="h-6 w-16 rounded-full" />
                        </div>
                        <Skeleton className="h-6 w-16 rounded-full" />
                    </div>
                    <Skeleton className="h-10 w-full rounded-md" />
                </div>
            </CardContent>
        </Card>
    )
}