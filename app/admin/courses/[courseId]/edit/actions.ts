"use server";

import { requireAdmin } from "@/app/data/admin/require-admin";
import arcjet, { detectBot, fixedWindow } from "@/lib/arcjet";
import { request } from "@arcjet/next";
import { prisma } from "@/lib/db";
import { ApiResponse } from "@/lib/types";
import { courseSchema, CourseSchemaType } from "@/lib/zodSchemas";

const aj = arcjet
    .withRule(
        detectBot({
            mode: "LIVE",
            allow: [],
        }))
    .withRule(
        fixedWindow({
            mode: "LIVE",
            window: "1m",
            max: 5,
        }))


export async function editCourse(data: CourseSchemaType, courseId: string): Promise<ApiResponse> {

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

        await prisma.course.update({
            where: {
                id: courseId,
                userId: user?.user.id as string,
            },
            data: {
                ...result.data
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