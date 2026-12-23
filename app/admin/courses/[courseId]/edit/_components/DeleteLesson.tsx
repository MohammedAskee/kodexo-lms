import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { tryCatch } from "@/hooks/try-catch";
import { Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { deleteLesson } from "../actions";
import { toast } from "sonner";

export function DeleteLesson({
    courseId,
    chapterId,
    lessonId
}: {
    courseId: string,
    chapterId: string,
    lessonId: string
}) {

    const [open, setOpen] = useState(false);
    const [ispending, startTransition] = useTransition();

    async function onSubmit() {
        startTransition(async () => {
            const { data: result, error } = await tryCatch(
                deleteLesson({ courseId, chapterId, lessonId })
            );

            if (error) {
                toast.error("Failed to delete lesson");
                return;
            }

            if (result.status === "success") {
                toast.success(result.message);
                setOpen(false);
            } else {
                toast.error(result.message);
            }
        })
    }

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger
                render={
                    <Button variant="ghost" size="icon" aria-label="Delete Lesson">
                        <Trash2 className="size-4" />
                    </Button>
                } />
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete the lesson
                        and remove its data from our servers.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={onSubmit} disabled={ispending}>
                        {ispending ? "Deleting..." : "Delete Lesson"}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}