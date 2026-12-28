"use server";

import { requireAdmin } from "@/app/data/admin/require-admin";
import arcjet, { fixedWindow } from "@/lib/arcjet";
import { request } from "@arcjet/next";
import { prisma } from "@/lib/db";
import { ApiResponse } from "@/lib/types";
import { courseSchema, CourseSchemaType } from "@/lib/zodSchemas";
import { stripe } from "@/lib/stripe";
import { env } from "@/lib/env";

const aj = arcjet.withRule(
  fixedWindow({
    mode: "LIVE",
    window: "1m",
    max: 5,
  }),
);

export async function CreateCourse(
  values: CourseSchemaType,
): Promise<ApiResponse> {
  const session = await requireAdmin();

  try {
    const req = await request();
    const decision = await aj.protect(req, {
      fingerprint: session?.user.id as string,
    });

    if (decision.isDenied()) {
      if (decision.reason.isRateLimit()) {
        return { status: "error", message: "Too many requests" };
      }
      return {
        status: "error",
        message:
          "Request denied. You are not authorized to perform this action.",
      };
    }

    const validation = courseSchema.safeParse(values);

    if (!validation.success) {
      return { status: "error", message: "Invalid Form Data" };
    }

    const thumbnailUrl = `${env.NEXT_PUBLIC_AWS_URL_S3}/object/public/${env.NEXT_PUBLIC_S3_BUCKET_NAME_IMAGES}/${encodeURIComponent(validation.data.fileKey)}`;
    console.log("THUMBNAIL URL:", thumbnailUrl);
    console.log("S3 URL ENV:", env.NEXT_PUBLIC_AWS_URL_S3);
    console.log("BUCKET ENV:", env.NEXT_PUBLIC_S3_BUCKET_NAME_IMAGES);
    console.log("FILE KEY:", validation.data.fileKey);

    const product = await stripe.products.create({
      name: validation.data.title,
      description: validation.data.smallDescription,
      images: [thumbnailUrl],
      default_price_data: {
        currency: "usd",
        unit_amount: validation.data.price * 100,
      },
    });

    const stripePriceId =
      typeof product.default_price === "string"
        ? product.default_price
        : product.default_price?.id;

    if (!stripePriceId) {
      await stripe.products.del(product.id).catch(() => {});
      return {
        status: "error",
        message: "Stripe did not return a price ID. Please try again.",
      };
    }

    try {
      await prisma.course.create({
        data: {
          ...validation.data,
          userId: session?.user.id as string,
          stripePriceId,
        },
      });
    } catch (dbError) {
      await stripe.products.del(product.id).catch(() => {});
      console.error("Prisma course.create failed:", dbError);
      return {
        status: "error",
        message: "Failed to create course",
      };
    }

    return { status: "success", message: "Course Created Successfully" };
  } catch (error) {
    console.error("CreateCourse error:", error);
    return {
      status: "error",
      message:
        error instanceof Error ? error.message : "Failed to create course",
    };
  }
}
