import { Suspense } from "react";
import { EmptyState } from "@/components/general/EmptyState";
import { getAllCourses } from "../data/course/get-all-courses";
import { getEnrolledCourses } from "../data/user/get-enrolled-courses";
import { PublicCourseCard, PublicCourseCardSkeleton } from "../(public)/_components/PublicCourseCard";
import { CourseProgressCard, CourseProgressCardSkeleton } from "./_components/CourseProgressCard";

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  const [allCourses, enrolledCourses] = await Promise.all([
    getAllCourses(),
    getEnrolledCourses(),
  ]);

  const availableCourses = allCourses.filter(
    (course) =>
      !enrolledCourses.some(
        ({ course: enrolled }) => enrolled.id === course.id,
      ),
  );

  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight">Enrolled Courses</h1>
        <p className="text-muted-foreground">
          Here you can view your enrolled courses.
        </p>
      </div>

      {enrolledCourses.length === 0 ? (
        <EmptyState
          title="No Courses Enrolled"
          description="You are not enrolled in any courses."
          buttonText="Browse Courses"
          href="/courses"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {enrolledCourses.map((course) => (
            <CourseProgressCard key={course.course.id} data={course} />
          ))}
        </div>
      )}

      <section className="mt-10">
        <div className="flex flex-col gap-2 mb-5">
          <h1 className="text-2xl font-bold tracking-tight">
            Available Courses
          </h1>
          <p className="text-muted-foreground">
            Here you can browse and enroll in available courses.
          </p>
        </div>

        {availableCourses.length === 0 ? (
          <EmptyState
            title="No Courses Available"
            description="You are enrolled in all available courses."
            buttonText="Browse Courses"
            href="/courses"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {availableCourses.map((course) => (
              <PublicCourseCard key={course.id} data={course} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="h-7 w-48 rounded bg-muted animate-pulse" />
        <div className="h-4 w-72 rounded bg-muted animate-pulse" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CourseProgressCardSkeleton />
        <CourseProgressCardSkeleton />
      </div>
      <div className="mt-10 space-y-4">
        <div className="space-y-2">
          <div className="h-7 w-56 rounded bg-muted animate-pulse" />
          <div className="h-4 w-80 rounded bg-muted animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PublicCourseCardSkeleton />
          <PublicCourseCardSkeleton />
        </div>
      </div>
    </div>
  );
}