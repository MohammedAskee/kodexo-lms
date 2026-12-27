"use client";

import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { courseCategories, courseLevels, courseSchema, CourseSchemaType, courseStatus } from "@/lib/zodSchemas";
import { ArrowLeft, Loader2Icon, PlusIcon, SparkleIcon } from "lucide-react";
import Link from "next/link";
import { Controller, type Resolver, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import slugify from "slugify";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RichTextEditor } from "@/components/rich-text-editor/Editor";
import { Suspense, useTransition } from "react";
import { Uploader } from "@/components/file-uploader/Uploader";
import { tryCatch } from "@/hooks/try-catch";
import { CreateCourse } from "./actions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useConfetti } from "@/hooks/use-confetti";

export default function CourseCreatePage() {

    const [isPending, startTransition] = useTransition();
    const router = useRouter();
    const { triggerConfetti } = useConfetti();

    // Initialize the form using react-hook-form and zod for validation
    const form = useForm<CourseSchemaType>({
        resolver: zodResolver(courseSchema) as Resolver<CourseSchemaType>,
        defaultValues: {
            title: "",
            description: "",
            fileKey: "",
            price: 0,
            duration: 0,
            level: "Beginner",
            category: "IT & Software",
            smallDescription: "",
            slug: "",
            status: "Draft",
        },
    })

    // Define the onSubmit function to handle form submission
    function onSubmit(values: CourseSchemaType) {
        startTransition(async () => {
            const { data: result, error } = await tryCatch(CreateCourse(values));

            if (error) {
                toast.error("An Unexpected error occurred. Please try again.");
                return
            }

            if (result.status === "success") {
                toast.success(result.message);
                triggerConfetti();
                form.reset();
                router.push("/admin/courses");
            } else if (result.status === "error") {
                toast.error(result.message);
            }
        })
    }

    return (
        <>
            <div className="flex items-center gap-4">
                <Link href="/admin/courses" className={buttonVariants({
                    variant: "outline",
                    size: "icon"
                })}>
                    <ArrowLeft className="size-4" />
                </Link>
                <h1 className="text-2xl font-bold">Create Courses</h1>
            </div>


            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Basic Information</CardTitle>
                    <CardDescription>
                        Provide basic information about the courses
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FieldGroup className="space-y-2">

                            {/* Title */}
                            <Controller
                                control={form.control}
                                name="title"
                                render={({ field, fieldState }) => (
                                    <Field >
                                        <FieldLabel htmlFor={field.name}>Title</FieldLabel>
                                        <Input
                                            {...field}
                                            id={field.name}
                                            placeholder="Title"
                                            aria-invalid={fieldState.invalid}
                                        />
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />

                            {/* Thumbnail URL */}
                            <div className="flex gap-4 items-end">
                                <Controller
                                    control={form.control}
                                    name="slug"
                                    render={({ field, fieldState }) => (
                                        <Field className="w-full" >
                                            <FieldLabel htmlFor={field.name}>Slug</FieldLabel>
                                            <Input
                                                {...field}
                                                id={field.name}
                                                placeholder="Slug"
                                                aria-invalid={fieldState.invalid}
                                            />
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />

                                <Button type="button" className="w-fit" onClick={() => {
                                    const titleValue = form.getValues("title")

                                    const slug = slugify(titleValue, {
                                        lower: true,
                                        strict: true
                                    });

                                    form.setValue("slug", slug, { shouldValidate: true })

                                }}>Generate Slug <SparkleIcon className="ml-1" size={16} /> </Button>
                            </div>

                            {/* Small Description */}
                            <Controller
                                control={form.control}
                                name="smallDescription"
                                render={({ field, fieldState }) => (
                                    <Field className="w-full">
                                        <FieldLabel htmlFor={field.name}>Small Description</FieldLabel>
                                        <Textarea
                                            {...field}
                                            id={field.name}
                                            placeholder="Small Description"
                                            className="min-h-30"
                                            aria-invalid={fieldState.invalid}
                                        />
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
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

                                        <Suspense fallback={<div>Loading editor...</div>}>
                                            <RichTextEditor field={field} />
                                        </Suspense>

                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />

                            {/* Filekey */}
                            <Controller
                                control={form.control}
                                name="fileKey"
                                render={({ field, fieldState }) => (
                                    <Field className="w-full" >
                                        <FieldLabel htmlFor={field.name}>Thumbnail Image</FieldLabel>
                                        <Uploader onChange={field.onChange} value={field.value} fileTypeAccepted="image" />
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                                {/* Category */}
                                <Controller
                                    control={form.control}
                                    name="category"
                                    render={({ field, fieldState }) => (
                                        <Field
                                        >
                                            <FieldLabel htmlFor={field.name}>Category</FieldLabel>
                                            <Select onValueChange={field.onChange} value={field.value}>
                                                <SelectTrigger className="w-full" id={field.name} aria-invalid={fieldState.invalid}>
                                                    <SelectValue placeholder="Select a category" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {courseCategories.map((category) => (
                                                        <SelectItem key={category} value={category}>
                                                            {category}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />

                                {/* Course Level */}
                                <Controller
                                    control={form.control}
                                    name="level"
                                    render={({ field, fieldState }) => (
                                        <Field
                                        >
                                            <FieldLabel htmlFor={field.name}>Level</FieldLabel>
                                            <Select onValueChange={field.onChange} value={field.value}>
                                                <SelectTrigger className="w-full" id={field.name} aria-invalid={fieldState.invalid}>
                                                    <SelectValue placeholder="Select a Course Level" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {courseLevels.map((category) => (
                                                        <SelectItem key={category} value={category}>
                                                            {category}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />

                                {/* Duration */}
                                <Controller
                                    control={form.control}
                                    name="duration"
                                    render={({ field, fieldState }) => (
                                        <Field className="w-full" >
                                            <FieldLabel htmlFor={field.name}>Duration (hours)</FieldLabel>
                                            <Input
                                                {...field}
                                                id={field.name}
                                                placeholder="Duration" type="number"
                                                aria-invalid={fieldState.invalid}
                                            />
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />

                                {/* Price */}
                                <Controller
                                    control={form.control}
                                    name="price"
                                    render={({ field, fieldState }) => (
                                        <Field className="w-full" >
                                            <FieldLabel htmlFor={field.name}>Price ($USD)</FieldLabel>
                                            <Input
                                                {...field}
                                                id={field.name}
                                                placeholder="Price" type="number"
                                                aria-invalid={fieldState.invalid}
                                            />
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />
                            </div>

                            {/* Status */}
                            <Controller
                                control={form.control}
                                name="status"
                                render={({ field, fieldState }) => (
                                    <Field
                                    >
                                        <FieldLabel htmlFor={field.name}>Status</FieldLabel>
                                        <Select onValueChange={field.onChange} value={field.value}>
                                            <SelectTrigger className="w-full" id={field.name} aria-invalid={fieldState.invalid}>
                                                <SelectValue placeholder="Select a Status" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {courseStatus.map((category) => (
                                                    <SelectItem key={category} value={category}>
                                                        {category}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />

                        </FieldGroup>

                        {/* Submit Button */}
                        <Button type="submit" className="mt-4" disabled={isPending}>
                            {isPending
                                ? (
                                    <>
                                        Creating...
                                        <Loader2Icon className="ml-1 animate-spin" />
                                    </>
                                ) : (
                                    <>
                                        Create Course <PlusIcon className="ml-1" size={16} />
                                    </>
                                )}
                        </Button>

                    </form>
                </CardContent>
            </Card>
        </>
    )
}