"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { Loader2Icon } from "lucide-react";

export function HeroAuthButton() {
    const { data: session, isPending } = authClient.useSession();

    if (isPending) {
        return (
            <button
                disabled
                aria-label="Checking session"
                className={buttonVariants({
                    size: "lg",
                    variant: "outline",
                    className: "w-full sm:w-auto min-w-40",
                })}
            >
                <Loader2Icon className="size-4 animate-spin" />
                <span>Loading...</span>
            </button>
        );
    }

    return session ? (
        <Link
            href="/dashboard"
            className={buttonVariants({
                size: "lg",
                variant: "outline",
                className: "w-full sm:w-auto min-w-40 cursor-pointer",
            })}
        >
            Go to Dashboard
        </Link>
    ) : (
        <Link
            href="/login"
            className={buttonVariants({
                size: "lg",
                variant: "outline",
                className: "w-full sm:w-auto min-w-40 cursor-pointer",
            })}
        >
            Sign in
        </Link>
    );
}