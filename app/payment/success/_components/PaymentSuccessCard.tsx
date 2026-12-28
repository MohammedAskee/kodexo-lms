"use client";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useConfetti } from "@/hooks/use-confetti";
import {
    ArrowRight,
    BookOpen,
    CheckIcon,
    CreditCard,
    Mail,
    Receipt,
} from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

interface PaymentSuccessCardProps {
    courseName: string;
    courseSlug: string;
    amount: string;
    email?: string;
    transactionId: string;
}

export function PaymentSuccessCard({
    courseName,
    courseSlug,
    amount,
    email,
    transactionId,
}: PaymentSuccessCardProps) {
    const { triggerConfetti } = useConfetti();

    useEffect(() => {
        triggerConfetti();
    }, [triggerConfetti]);

    return (
        <div className="w-full min-h-screen flex flex-1 justify-center items-center p-4">
            <Card className="w-full max-w-md">
                <CardContent className="space-y-5 pt-6">
                    {/* Success Icon */}
                    <div className="w-full flex justify-center">
                        <div className="p-3 bg-green-500/20 rounded-full">
                            <CheckIcon className="size-10 text-green-500" />
                        </div>
                    </div>

                    {/* Heading */}
                    <div className="text-center space-y-2">
                        <h2 className="text-2xl font-semibold tracking-tight">
                            Payment Successful
                        </h2>
                        <p className="text-sm text-muted-foreground text-balance">
                            Thank you! Your payment for{" "}
                            <span className="font-medium text-foreground">
                                {courseName}
                            </span>{" "}
                            has been processed successfully. Your enrollment is confirmed.
                        </p>
                    </div>

                    {/* Order Summary */}
                    <div className="bg-muted/50 rounded-lg p-4 space-y-3 text-sm border">
                        <div className="flex justify-between items-center gap-4">
                            <span className="text-muted-foreground flex items-center gap-2 shrink-0">
                                <BookOpen className="size-4" /> Course
                            </span>
                            <span className="font-medium text-right line-clamp-1">
                                {courseName}
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground flex items-center gap-2">
                                <CreditCard className="size-4" /> Amount Paid
                            </span>
                            <span className="font-medium">{amount}</span>
                        </div>
                        {email && (
                            <div className="flex justify-between items-center gap-4">
                                <span className="text-muted-foreground flex items-center gap-2 shrink-0">
                                    <Mail className="size-4" /> Receipt
                                </span>
                                <span className="font-medium text-xs truncate">
                                    {email}
                                </span>
                            </div>
                        )}
                        <div className="flex justify-between items-center gap-4">
                            <span className="text-muted-foreground flex items-center gap-2 shrink-0">
                                <Receipt className="size-4" /> Transaction
                            </span>
                            <span
                                className="font-mono text-xs truncate"
                                title={transactionId}
                            >
                                {transactionId.slice(0, 18)}…
                            </span>
                        </div>
                    </div>

                    {/* Next Steps */}
                    <ul className="text-xs text-muted-foreground space-y-1.5 px-1">
                        <li>• Your course is now unlocked in your dashboard.</li>
                        <li>• You can access it anytime from any device.</li>
                    </ul>

                    {/* Actions */}
                    <div className="space-y-2 pt-2">
                        <Link
                            href="/dashboard"
                            className={buttonVariants({ className: "w-full" })}
                        >
                            Go to Dashboard
                            <ArrowRight className="size-4 ml-2" />
                        </Link>

                        <Link
                            href={`/courses/${courseSlug}`}
                            className={buttonVariants({
                                variant: "ghost",
                                className: "w-full text-xs text-muted-foreground",
                            })}
                        >
                            View course details
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}