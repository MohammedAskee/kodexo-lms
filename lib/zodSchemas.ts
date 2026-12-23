import { z } from "zod";
import { v4 as uuidv4 } from "uuid";


export const courseLevels = ["Beginner", "Intermediate", "Advanced"] as const;

export const courseStatus = ["Draft", "Published", "Archived"] as const;

export const courseCategories = ["Development", "Business", "Finance", "IT & Software", "Office Productivity", "Personal Development", "Design", "Marketing", "Health & Fitness", "Music", "Teaching & Academics"] as const;

export const courseSchema = z.object({
    title: z
        .string()
        .min(3, { message: "Course title must be at least 3 characters." })
        .max(100, { message: "Course title cannot exceed 100 characters." }),
    description: z
        .string()
        .min(3, { message: "Please provide a course description of at least 3 characters." }),
    fileKey: z
        .string()
        .min(1, { message: "Please upload a file." }),
    price: z.coerce
        .number()
        .min(1, { message: "Price must be at least $1." }),
    duration: z.coerce
        .number()
        .min(1, { message: "Course duration must be at least 1 hour." })
        .max(500, { message: "Course duration cannot exceed 500 hours." }),
    level: z.enum(courseLevels, {
        message: "Please select a valid course difficulty level.",
    }),
    category: z.enum(courseCategories, {
        message: "Please select a course category."
    }),
    smallDescription: z
        .string()
        .min(3, { message: "Short summary must be at least 3 characters." })
        .max(200, { message: "Short summary cannot exceed 200 characters." }),
    slug: z
        .string()
        .min(3, { message: "URL slug must be at least 3 characters." }),
    status: z.enum(courseStatus, {
        message: "Please select a valid course status.",
    }),
});
export type CourseSchemaType = z.infer<typeof courseSchema>;

// Chapter Schema
export const chapterSchema = z.object({
    name: z.string().min(3, { message: "Chapter name must be at least 3 characters." }),
    courseId: z.string().uuid({message: "Course ID is required."}),
})
export type ChapterSchemaType = z.infer<typeof chapterSchema>;

// Lesson Schema
export const lessonSchema = z.object({
    name: z.string().min(3, { message: "Lesson name must be at least 3 characters." }),
    courseId: z.string().uuid({message: "Course ID is required."}),
    chapterId: z.string().uuid({message: "Chapter ID is required."}),
    description: z.string().min(3, { message: "Lesson description must be at least 3 characters." }).optional(),
    thumbnailKey: z.string().optional(),
    videoKey: z.string().optional(),
})
export type LessonSchemaType = z.infer<typeof lessonSchema>;

