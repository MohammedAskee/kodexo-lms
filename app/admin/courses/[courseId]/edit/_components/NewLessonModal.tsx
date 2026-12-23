// admin/courses/[courseId]/edit/_components/NewChapterModal.tsx

"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { tryCatch } from "@/hooks/try-catch";
import { lessonSchema, LessonSchemaType } from "@/lib/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { createLesson } from "../actions";
import { toast } from "sonner";

export function NewLessonModal({ courseId, chapterId }: { courseId: string, chapterId: string}) {
    const [isOpen, setIsOpen] = useState(false);
    const [isPending, startTransition] = useTransition();

    const form = useForm<LessonSchemaType>({
        resolver: zodResolver(lessonSchema),
        defaultValues: {
            name: "",
            courseId: courseId,
            chapterId: chapterId,
        },
    });

    function onSubmit(values: LessonSchemaType) {
        startTransition(async () => {
            const { data: result, error } = await tryCatch(
                createLesson({ ...values, courseId })
            );

            if (error) {
                toast.error("Failed to create chapter");
                return;
            }

            if (result.status === "success") {
                toast.success(result.message);
                form.reset({ name: "", courseId });
                setIsOpen(false);
            } else {
                toast.error(result.message);
            }
        });
    }

    function handleOpenChange(open: boolean) {
        if(!open) {
            form.reset();
        }

        setIsOpen(open);
    }

    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <DialogTrigger
                render={
                    <Button variant="glass" className="w-full gap-2">
                        <Plus className="size-4" />
                        New Lesson
                    </Button>
                }
            />
            <DialogContent className="sm:max-w-106.25">
                <DialogHeader>
                    <DialogTitle>Create New Lesson</DialogTitle>
                    <DialogDescription>
                        Add a new lesson to this chapter.
                    </DialogDescription>
                </DialogHeader>

                <form
                    onSubmit={form.handleSubmit(onSubmit, (errors) => {
                        const firstError = Object.values(errors)[0]?.message;
                        if (typeof firstError === "string") {
                            toast.error(firstError);
                        }
                    })}
                    className="space-y-6"
                >
                    <FieldGroup>
                        <Controller
                            control={form.control}
                            name="name"
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name}>
                                        Lesson Name
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id={field.name}
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Lesson Name"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />
                    </FieldGroup>

                    <Button
                        type="submit"
                        className="w-full"
                        disabled={isPending}
                    >
                        {isPending ? "Creating..." : "Create Lesson"}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
