// app/admin/courses/[courseId]/[chapterId]/[lessonId]/_components/LessonForm.tsx

"use client";

import { AdminLessonType } from "@/app/data/admin/admin-get-lesson";
import { Uploader } from "@/components/file-uploader/Uploader";
import { RichTextEditor } from "@/components/rich-text-editor/Editor";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { lessonSchema, LessonSchemaType } from "@/lib/zodSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeftIcon, SaveIcon } from "lucide-react";
import Link from "next/link";
import { useTransition } from "react";
import { Controller, Resolver, useForm } from "react-hook-form";
import { updateLesson } from "../actions";
import { tryCatch } from "@/hooks/try-catch";
import { toast } from "sonner";
import { useRouter } from "next/navigation";


interface iAppProps {
    data: AdminLessonType;
    chapterId: string;
    courseId: string;
}

export function LessonForm({ courseId, chapterId, data }: iAppProps) {

    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    // Initialize the form using react-hook-form and zod for validation
    const form = useForm<LessonSchemaType>({
        resolver: zodResolver(lessonSchema) as Resolver<LessonSchemaType>,
        defaultValues: {
            name: data.title,
            chapterId: chapterId,
            courseId: courseId,
            description: data.description ?? undefined,
            thumbnailKey: data.thumbnailKey ?? undefined,
            videoKey: data.videoKey ?? undefined,

        },
    })

    // Handle form submission
    function onSubmit(values: LessonSchemaType) {
        startTransition(async () => {
            const { data: result, error } = await tryCatch(updateLesson(values, data.id));

            if (error) {
                toast.error("An Unexpected error occurred. Please try again.");
                return
            }

            if (result.status === "success") {
                toast.success(result.message);
                router.push(`/admin/courses/${courseId}/edit`);
            } else if (result.status === "error") {
                toast.error(result.message);
            }
        })
    }
    return (
        <div>
            <Link href={`/admin/courses/${courseId}/edit`} className={buttonVariants({ variant: "glass", className: "mb-6" })}>
                <ArrowLeftIcon className="size-4" />
                <span>Go Back</span>
            </Link>

            <Card>
                <CardHeader>
                    <CardTitle>Lesson Configuration</CardTitle>
                    <CardDescription>Configure the video and description for this lesson.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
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

                        {/* Description */}
                        <Controller
                            control={form.control}
                            name="description"
                            render={({ field, fieldState }) => (
                                <Field className="w-full" >
                                    <FieldLabel htmlFor={field.name}>Description</FieldLabel>
                                    <RichTextEditor field={field} />
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />

                        {/* Thumbnail */}
                        <Controller
                            control={form.control}
                            name="thumbnailKey"
                            render={({ field, fieldState }) => (
                                <Field className="w-full" >
                                    <FieldLabel htmlFor={field.name}>Thumbnail Image</FieldLabel>
                                    <Uploader onChange={field.onChange} value={field.value} fileTypeAccepted="image" />
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />

                        {/* Video */}
                        <Controller
                            control={form.control}
                            name="videoKey"
                            render={({ field, fieldState }) => (
                                <Field className="w-full" >
                                    <FieldLabel htmlFor={field.name}>Video File</FieldLabel>
                                    <Uploader onChange={field.onChange} value={field.value} fileTypeAccepted="video" />
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />

                        <Button type="submit" disabled={isPending}>
                            {isPending ? "Saving..." : (
                                <>
                                    <SaveIcon className="size-4" />
                                    Save Lesson
                                </>
                            )}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}