import { Suspense } from "react";
import { connection } from "next/server";
import { prisma } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import { notFound, redirect } from "next/navigation";
import { PaymentSuccessCard } from "./_components/PaymentSuccessCard";

type SearchParams = Promise<{ session_id?: string }>;

async function PaymentSuccessContent({
    searchParams,
}: {
    searchParams: SearchParams;
}) {
    await connection();

    const { session_id } = await searchParams;

    if (!session_id) {
        redirect("/");
    }

    let session;
    try {
        session = await stripe.checkout.sessions.retrieve(session_id, {
            expand: ["line_items"],
        });
    } catch {
        notFound();
    }

    if (session.payment_status !== "paid") {
        redirect("/payment/cancel");
    }

    const courseId = session.metadata?.courseId;
    const enrollmentId = session.metadata?.enrollmentId;

    if (!courseId || !enrollmentId) {
        notFound();
    }

    const [course, enrollment] = await Promise.all([
        prisma.course.findUnique({
            where: { id: courseId },
            select: { title: true, slug: true },
        }),
        prisma.enrollment.findUnique({
            where: { id: enrollmentId },
            select: { amount: true, status: true },
        }),
    ]);

    if (!course || !enrollment) {
        notFound();
    }

    const amount = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format((session.amount_total ?? enrollment.amount) / 100);

    const email =
        session.customer_details?.email ??
        session.customer_email ??
        undefined;

    return (
        <PaymentSuccessCard
            courseName={course.title}
            courseSlug={course.slug}
            amount={amount}
            email={email}
            transactionId={session.id}
        />
    );
}

export default function PaymentSuccessPage({
    searchParams,
}: {
    searchParams: SearchParams;
}) {
    return (
        <Suspense
            fallback={<PaymentSuccessSkeleton />}
        >
            <PaymentSuccessContent searchParams={searchParams} />
        </Suspense>
    );
}


import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function PaymentSuccessSkeleton() {
    return (
        <div className="w-full min-h-screen flex flex-1 justify-center items-center p-4">
            <Card className="w-full max-w-md">
                <CardContent className="space-y-5 pt-6">
                    {/* Icon */}
                    <div className="w-full flex justify-center">
                        <Skeleton className="size-16 rounded-full" />
                    </div>

                    {/* Heading + subtitle */}
                    <div className="text-center space-y-2">
                        <Skeleton className="h-7 w-56 mx-auto rounded-md" />
                        <div className="space-y-1.5 pt-1">
                            <Skeleton className="h-4 w-full rounded-md" />
                            <Skeleton className="h-4 w-4/5 mx-auto rounded-md" />
                        </div>
                    </div>

                    {/* Order summary box */}
                    <div className="bg-muted/50 rounded-lg p-4 space-y-3 border">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div key={i} className="flex justify-between items-center">
                                <Skeleton className="h-4 w-24 rounded-md" />
                                <Skeleton className="h-4 w-28 rounded-md" />
                            </div>
                        ))}
                    </div>

                    {/* Next steps list */}
                    <div className="space-y-1.5 px-1">
                        <Skeleton className="h-3 w-11/12 rounded-md" />
                        <Skeleton className="h-3 w-10/12 rounded-md" />
                        <Skeleton className="h-3 w-9/12 rounded-md" />
                    </div>

                    {/* Buttons */}
                    <div className="space-y-2 pt-2">
                        <Skeleton className="h-10 w-full rounded-md" />
                        <Skeleton className="h-8 w-full rounded-md" />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}