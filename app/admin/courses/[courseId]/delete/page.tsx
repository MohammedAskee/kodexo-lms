"use client";

import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Suspense, useTransition } from "react";
import { deleteCourse } from "./actions";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { tryCatch } from "@/hooks/try-catch";
import { Loader2, Trash2 } from "lucide-react";

function DeleteCourseContent() {
    const [isPending, startTransition] = useTransition();
    const router = useRouter();
    const { courseId } = useParams<{ courseId: string }>();

    function onSubmit() {
        startTransition(async () => {
            const { data: result, error } = await tryCatch(deleteCourse(courseId));

            if (error) {
                toast.error("An unexpected error occurred. Please try again.");
                return;
            }

            if (result.status === "success") {
                toast.success(result.message);
                router.push("/admin/courses");
            } else if (result.status === "error") {
                toast.error(result.message);
            }
        });
    }

    return (
        <div className="max-w-xl mx-auto w-full">
            <Card className="mt-32">
                <CardHeader>
                    <CardTitle>Are you absolutely sure?</CardTitle>
                    <CardDescription>
                        This action cannot be undone. This will permanently delete the course
                        and remove all of its chapters, lessons, and uploaded files from our server
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex items-center gap-2">
                    <Link href="/admin/courses" className={buttonVariants({ variant: "glass" })}>
                        Cancel
                    </Link>
                    <Button
                        variant="destructive"
                        onClick={onSubmit}
                        disabled={isPending}
                        className="rounded-xl border border-destructive/30 gap-2"
                    >
                        {isPending ? (
                            <>
                                <Loader2 className="size-4 animate-spin" />
                                Deleting...
                            </>
                        ) : (
                            <>
                                <Trash2 className="size-4" />
                                Delete Course
                            </>
                        )}
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}

export default function DeleteCourseRoute() {
    return (
        <Suspense fallback={<div className="max-w-xl mx-auto w-full mt-32">Loading...</div>}>
            <DeleteCourseContent />
        </Suspense>
    );
}
