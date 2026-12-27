"use client";


import { useTransition } from "react";
import { tryCatch } from "@/hooks/try-catch";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { enrollInCourseAction } from "../actions";
import { Button } from "@/components/ui/button";
import { Loader2Icon } from "lucide-react";

export function EnrollmentButton({ courseId }: { courseId: string }) {

    const [isPending, startTransition] = useTransition();
    const router = useRouter();

    function onSubmit() {
        startTransition(async () => {
            const { data: result, error } = await tryCatch(enrollInCourseAction(courseId));

            if (error) {
                toast.error("An Unexpected error occurred. Please try again.");
                return
            }

            if (result.status === "success") {
                toast.success(result.message);
                router.push("/admin/courses");
            } else if (result.status === "error") {
                toast.error(result.message);
            }
        })
    }

    return (
        <Button
            className="w-full cursor-pointer shadow-lg shadow-primary/20"
            size="lg"
            onClick={onSubmit}
            disabled={isPending}
        >
            {isPending ? (
                <>
                    <Loader2Icon className="size-4 animate-spin" />
                    Enrolling...
                </>
            ) : "Enroll Now"}
        </Button>
    )
}