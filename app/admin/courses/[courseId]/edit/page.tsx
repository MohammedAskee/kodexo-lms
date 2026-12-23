import { adminGetCourse } from "@/app/data/admin/admin-get-course";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import EditCourseForm from "./_components/EditCourseForm";
import { CourseStructure } from "./_components/CourseStructure";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export const instant = false;

type Params = Promise<{ courseId: string }>;

export default async function EditRoute({ params }: { params: Params }) {
    const { courseId } = await params;
    const data = await adminGetCourse(courseId);

    return (
        <div className="text-muted-foreground space-y-6">
            {/* Back button + heading */}
            <div className="flex items-start gap-3">
                <Link
                    href="/admin/courses"
                    className={buttonVariants({ variant: "outline", size: "icon", className: "shrink-0 mt-0.5" })}
                    aria-label="Back to courses"
                >
                    <ArrowLeft className="size-4" />
                </Link>
                <h1 className="text-3xl font-bold leading-tight wrap-break-word min-w-0">
                    Edit Course:{" "}
                    <span className="text-primary underline">{data.title}</span>
                </h1>
            </div>

            <Tabs defaultValue="basic-info" className="w-full">
                <TabsList className="grid grid-cols-2 w-full gap-2">
                    <TabsTrigger value="basic-info">Basic Info</TabsTrigger>
                    <TabsTrigger value="course-structure">Course Structure</TabsTrigger>
                </TabsList>

                <TabsContent value="basic-info" className="mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Basic Information</CardTitle>
                            <CardDescription>
                                Edit the basic information for the course.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <EditCourseForm data={data} />
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="course-structure" className="mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Course Structure</CardTitle>
                            <CardDescription>
                                Manage the structure of the course.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <CourseStructure key={data.id} data={data} />
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}