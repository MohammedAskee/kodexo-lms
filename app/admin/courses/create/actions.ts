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


export async function CreateCourse(values: CourseSchemaType): Promise<ApiResponse> {

    const session = await requireAdmin();

    try {

        const req = await request();
        const decision = await aj.protect(req, {
            fingerprint: session?.user.id as string,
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

        const validation = courseSchema.safeParse(values);

        if (!validation.success) {
            return {
                status: "error",
                message: "Invalide Form Data",
            }
        }

        await prisma.course.create({
            data: {
                ...validation.data,
                userId: session?.user.id as string,
            },
        });

        return {
            status: "success",
            message: "Course Created Successfully",
        }
    } catch {
        return {
            status: "error",
            message: "Failed to create course",
        }
    }
}