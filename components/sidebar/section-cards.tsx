import { adminGetDashboardStats } from "@/app/data/admin/admin-get-dashboard-stats";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { BookCopy, UserGroup, Layers, SquareArrowRightEnter } from "lucide-react"

export async function SectionCards() {

  const { totalSignups, totalCustomers, totalCourses, totalLessons } = await adminGetDashboardStats();

  return (
    <div className="grid grid-cols-1 gap-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
      <Card className="@container/card">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardDescription>Total Signups</CardDescription>
            <CardTitle className="text-3xl font-semibold tabular-nums @[250px]/card:text-3xl mt-2">
              {totalSignups}
            </CardTitle>
          </div>
          <SquareArrowRightEnter className="size-10 text-muted-foreground" />
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <p className="text-muted-foreground">Registered users in this platform</p>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardDescription>Total Customers</CardDescription>
            <CardTitle className="text-3xl font-semibold tabular-nums @[250px]/card:text-3xl mt-2">
              {totalCustomers}
            </CardTitle>
          </div>
          <UserGroup className="size-10 text-muted-foreground" />
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <p className="text-muted-foreground">Users who have enrolled in courses</p>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardDescription>Total Courses</CardDescription>
            <CardTitle className="text-3xl font-semibold tabular-nums @[250px]/card:text-3xl mt-2">
              {totalCourses}
            </CardTitle>
          </div>
          <BookCopy className="size-10 text-muted-foreground" />
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <p className="text-muted-foreground">Available courses in the platform</p>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardDescription>Total Lessons</CardDescription>
            <CardTitle className="text-3xl font-semibold tabular-nums @[250px]/card:text-3xl mt-2">
              {totalLessons}
            </CardTitle>
          </div>
          <Layers className="size-10 text-muted-foreground" />
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <p className="text-muted-foreground">Lessons available in the platform</p>
        </CardFooter>
      </Card>

    </div>
  )
}
