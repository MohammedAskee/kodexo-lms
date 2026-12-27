import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeftIcon, XIcon } from "lucide-react";
import Link from "next/link";

export default function PaymentCancelled() {
    return (
        <div className="w-full min-h-screen flex flex-1 justify-center items-center">
            <Card className="w-100">
                <CardContent className="p-4">
                <div className="w-full flex justify-center">
                    <XIcon className="size-12 p-2 bg-red-500/30 text-red-500 rounded-full"/>
                </div>
                <div className=" mt-3 text-center sm:mt-5 w-full">
                    <h2 className="text-xl font-semibold">Payment Cancelled</h2>
                    <p className="text-sm mt-2 text-muted-foreground tracking-wide text-balance">
                        You haven&apos;t been charged, and your course is still waiting for you. Pick up right where you left off whenever you&apos;re ready.
                    </p>

                    <Link href="/" className={buttonVariants({className: 'w-full mt-5'})}>
                    <ArrowLeftIcon className="size-4 mr-2"/>
                    Back to Homepage
                    </Link>
                </div>
                </CardContent>
            </Card>

        </div>
    )
}