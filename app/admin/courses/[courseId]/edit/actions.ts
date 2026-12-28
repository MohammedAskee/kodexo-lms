// admin/courses/[courseId]/edit/actions.ts
"use server";

import { requireAdmin } from "@/app/data/admin/require-admin";
import arcjet, { fixedWindow } from "@/lib/arcjet";
import { request } from "@arcjet/next";
import { prisma } from "@/lib/db";
import { ApiResponse } from "@/lib/types";
import { chapterSchema, ChapterSchemaType, courseSchema, CourseSchemaType, lessonSchema, LessonSchemaType } from "@/lib/zodSchemas";
import { revalidatePath } from "next/cache";
import { stripe } from "@/lib/stripe";
import { env } from "@/lib/env";

const aj = arcjet
    .withRule(
        fixedWindow({
            mode: "LIVE",
            window: "1m",
            max: 5,
        }))


export async function editCourse(
    data: CourseSchemaType,
    courseId: string
): Promise<ApiResponse> {

    const user = await requireAdmin();

    try {

        const req = await request();
        const decision = await aj.protect(req, {
            fingerprint: user?.user.id as string,
        });

        if (decision.isDenied()) {

            if (decision.reason.isRateLimit()) {
                return {
                    status: "error",
                    message: "Too many requests",
                }
            } else {
                return {
                    status: "error",
                    message: "Request denied. You are not authorized to perform this action.",
                }
            }
        }

        const result = courseSchema.safeParse(data);

        if (!result.success) {
            return {
                status: "error",
                message: "Invalide Data",
            }
        }

        const existingCourse = await prisma.course.findUnique({
            where: {
                id: courseId,
                userId: user?.user.id as string,
            },
            select: {
                id: true,
                title: true,
                smallDescription: true,
                price: true,
                fileKey: true,
                stripePriceId: true,
            },
        });

        if (!existingCourse) {
            return {
                status: "error",
                message: "Course not found",
            };
        }

        const thumbnailUrl = `${env.NEXT_PUBLIC_AWS_URL_S3}/object/public/${env.NEXT_PUBLIC_S3_BUCKET_NAME_IMAGES}/${encodeURIComponent(result.data.fileKey)}`;

        const stripeProductId =
            typeof existingCourse.stripePriceId === "string"
                ? (
                    await stripe.prices.retrieve(existingCourse.stripePriceId)
                ).product as string
                : undefined;

        if (stripeProductId) {
            await stripe.products.update(stripeProductId, {
                name: result.data.title,
                description: result.data.smallDescription,
                images: [thumbnailUrl],
            });
        }

        let stripePriceId = existingCourse.stripePriceId;

        if (result.data.price !== existingCourse.price) {
            const newPrice = await stripe.prices.create({
                currency: "usd",
                unit_amount: result.data.price * 100,
                product: stripeProductId,
            });
            stripePriceId = newPrice.id;
        }

        await prisma.course.update({
            where: {
                id: courseId,
                userId: user?.user.id as string,
            },
            data: {
                ...result.data,
                stripePriceId,
            },
        });

        return {
            status: "success",
            message: "Course Updated Successfully",
        }
    } catch {
        return {
            status: "error",
            message: "Failed to update course",
        }
    }
}

export async function reorderChapters(
    courseId: string,
    chapters: { id: string; position: number }[],
): Promise<ApiResponse> {

    await requireAdmin();

    try {
        if (!chapters || chapters.length === 0) {
            return {
                status: "error",
                message: "No chapters provided for reordering",
            }
        }

        const updates = chapters.map((chapter) => prisma.chapter.update({
            where: {
                id: chapter.id,
                courseId: courseId,
            },
            data: {
                position: chapter.position,
            },
        }));

        await prisma.$transaction(updates);

        revalidatePath(`/admin/courses/${courseId}/edit`);

        return {
            status: "success",
            message: "Chapters reordered successfully",
        }

    } catch {
        return {
            status: "error",
            message: "Failed to reorder chapters",
        }
    }
}

export async function createChapter(
    values: ChapterSchemaType
): Promise<ApiResponse> {

    await requireAdmin();

    try {
        const result = chapterSchema.safeParse(values);
        if (!result.success) {
            return { status: "error", message: "Invalid Data" };
        }

        await prisma.$transaction(async (tx) => {
            const maxPos = await tx.chapter.findFirst({
                where: { courseId: result.data.courseId },
                select: { position: true },
                orderBy: { position: "desc" },
            });

            await tx.chapter.create({
                data: {
                    title: result.data.name,
                    courseId: result.data.courseId,
                    position: maxPos ? maxPos.position + 1 : 1,
                },
            });
        });

        revalidatePath(`/admin/courses/${result.data.courseId}/edit`);

        return { status: "success", message: "Chapter created successfully" };
    } catch {
        return { status: "error", message: "Failed to create chapter" };
    }
}

export async function deleteChapter({
    courseId,
    chapterId
}: {
    courseId: string,
    chapterId: string
}): Promise<ApiResponse> {

    await requireAdmin();

    try {

        const courseWithChapters = await prisma.course.findUnique({
            where: {
                id: courseId,
            },
            select: {
                chapter: {
                    orderBy: {
                        position: "asc"
                    },
                    select: {
                        id: true,
                        position: true,
                    }
                }
            }
        })

        if (!courseWithChapters) {
            return {
                status: "error",
                message: "Course not found",
            }
        }

        const chapters = courseWithChapters.chapter;

        const chapterToDelete = chapters.find((chapter) => chapter.id === chapterId);

        if (!chapterToDelete) {
            return {
                status: "error",
                message: "Chapter not found",
            }
        }

        const remainingChapters = chapters.filter((chapter) => chapter.id !== chapterId);

        const updates = remainingChapters.map((chapter, index) => {
            return prisma.chapter.update({
                where: {
                    id: chapter.id,
                },
                data: {
                    position: index + 1,
                }
            });
        });

        await prisma.$transaction([
            ...updates,
            prisma.chapter.delete({
                where: {
                    id: chapterId,
                    courseId: courseId
                },
            }),
        ]);

        revalidatePath(`/admin/courses/${courseId}/edit`);

        return {
            status: "success",
            message: "Chapter deleted successfully",
        };
    } catch {
        return {
            status: "error",
            message: "Failed to delete chapter",
        }
    }
}

export async function reorderLessons(
    chapterId: string,
    lessons: { id: string; position: number }[],
    courseId: string
): Promise<ApiResponse> {

    await requireAdmin();

    try {
        if (!lessons || lessons.length === 0) {
            return {
                status: "error",
                message: "No lessons provided for reordering",
            }
        }

        const updates = lessons.map((lesson) => prisma.lesson.update({
            where: {
                id: lesson.id,
                chapterId: chapterId,
            },
            data: {
                position: lesson.position,
            },
        }));

        await prisma.$transaction(updates);

        revalidatePath(`/admin/courses/${courseId}/edit`);

        return {
            status: "success",
            message: "Lessons reordered successfully",
        }

    } catch {
        return {
            status: "error",
            message: "Failed to reorder lessons",
        }
    }
}

export async function createLesson(
    values: LessonSchemaType
): Promise<ApiResponse> {

    await requireAdmin();

    try {
        const result = lessonSchema.safeParse(values);
        if (!result.success) {
            return { status: "error", message: "Invalid Data" };
        }

        await prisma.$transaction(async (tx) => {
            const maxPos = await tx.lesson.findFirst({
                where: { chapterId: result.data.chapterId },
                select: { position: true },
                orderBy: { position: "desc" },
            });

            await tx.lesson.create({
                data: {
                    title: result.data.name,
                    description: result.data.description,
                    videoKey: result.data.videoKey,
                    thumbnailKey: result.data.thumbnailKey,
                    chapterId: result.data.chapterId,
                    position: maxPos ? maxPos.position + 1 : 1,
                },
            });
        });

        revalidatePath(`/admin/courses/${result.data.courseId}/edit`);

        return { status: "success", message: "Lesson created successfully" };
    } catch {
        return { status: "error", message: "Failed to create lesson" };
    }
}

export async function deleteLesson({
    courseId,
    chapterId,
    lessonId
}: {
    courseId: string,
    chapterId: string,
    lessonId: string
}): Promise<ApiResponse> {

    await requireAdmin();

    try {

        const chapterWithLessons = await prisma.chapter.findUnique({
            where: {
                id: chapterId,
            },
            select: {
                lessons: {
                    orderBy: {
                        position: "asc"
                    },
                    select: {
                        id: true,
                        position: true,
                    }
                }
            }
        })

        if (!chapterWithLessons) {
            return {
                status: "error",
                message: "valid chapter not found",
            }
        }

        const lessons = chapterWithLessons.lessons;

        const lessonToDelete = lessons.find((lesson) => lesson.id === lessonId);

        if (!lessonToDelete) {
            return {
                status: "error",
                message: "valid lesson not found",
            }
        }

        const remainingLessons = lessons.filter((lesson) => lesson.id !== lessonId);

        const updates = remainingLessons.map((lesson, index) => {
            return prisma.lesson.update({
                where: {
                    id: lesson.id,
                },
                data: {
                    position: index + 1,
                }
            });
        });

        await prisma.$transaction([
            ...updates,
            prisma.lesson.delete({
                where: {
                    id: lessonId,
                    chapterId: chapterId
                },
            }),
        ]);

        revalidatePath(`/admin/courses/${courseId}/edit`);

        return {
            status: "success",
            message: "Lesson deleted successfully",
        };
    } catch {
        return {
            status: "error",
            message: "Failed to delete lesson",
        }
    }
}