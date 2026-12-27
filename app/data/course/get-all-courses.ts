import "server-only";

import { prisma } from "@/lib/db";
import { cacheLife, cacheTag } from "next/cache";

export async function getAllCourses() {
  "use cache";
  cacheLife("hours");
  cacheTag("courses:published");

  return prisma.course.findMany({
    where: {
      status: "Published",
    },
    orderBy: {
      createdAt: "desc",
    },
    select: {
      title: true,
      price: true,
      smallDescription: true,
      slug: true,
      fileKey: true,
      id: true,
      level: true,
      duration: true,
      category: true,
    },
  });
}

export type PublicCourseType = Awaited<ReturnType<typeof getAllCourses>>[0];
