import { Suspense } from "react";
import VerifyRequest from "./VerifyRequest";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function VerifyRequestFallback() {
    return (
        <Card className="w-full mx-auto">
            <CardHeader className="text-center space-y-2">
                <Skeleton className="h-6 w-48 mx-auto rounded-md" />
                <Skeleton className="h-4 w-full rounded-md" />
                <Skeleton className="h-4 w-4/5 mx-auto rounded-md" />
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex flex-col items-center space-y-2">
                    <div className="flex gap-2">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <Skeleton key={i} className="size-10 rounded-md" />
                        ))}
                    </div>
                    <Skeleton className="h-4 w-64 rounded-md" />
                </div>
                <Skeleton className="h-10 w-full rounded-md" />
            </CardContent>
        </Card>
    );
}

export default function VerifyRequestPage() {
    return (
        <Suspense fallback={<VerifyRequestFallback />}>
            <VerifyRequest />
        </Suspense>
    );
}