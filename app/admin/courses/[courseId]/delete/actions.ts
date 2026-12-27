"use server";

import { requireAdmin } from "@/app/data/admin/require-admin";
import arcjet, { fixedWindow } from "@/lib/arcjet";
import { request } from "@arcjet/next";
import { prisma } from "@/lib/db";
import { ApiResponse } from "@/lib/types";
import { revalidatePath } from "next/cache";

const aj = arcjet
    .withRule(
        fixedWindow({
            mode: "LIVE",
            window: "1m",
            max: 5,
        }))

export async function deleteCourse(courseId: string): Promise<ApiResponse> {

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

        await prisma.course.delete({
            where: {
                id: courseId,
            }
        })

        revalidatePath("/admin/courses")

        return {
            status: "success",
            message: "Course deleted Successfully"
        }

    } catch {
        return {
            status: "error",
            message: "Failed to delete Course!"
        }
    }
}