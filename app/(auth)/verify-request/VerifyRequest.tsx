"use client";

import { Button, buttonVariants } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSeparator,
    InputOTPSlot,
} from "@/components/ui/input-otp";
import { authClient } from "@/lib/auth-client";
import { Loader2, Mail, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { toast } from "sonner";

const RESEND_COOLDOWN_SECONDS = 30;

const OTP_SLOT_CLASS =
    "!size-11 !rounded-lg !border !border-input bg-background text-lg font-semibold first:!rounded-lg last:!rounded-lg data-[active=true]:!ring-2 data-[active=true]:!ring-primary data-[active=true]:!border-primary transition-all";

export default function VerifyRequest() {
    const router = useRouter();
    const [otp, setOtp] = useState("");
    const [verifyPending, startVerifyTransition] = useTransition();
    const [resendPending, startResendTransition] = useTransition();
    const [cooldown, setCooldown] = useState(0);

    const params = useSearchParams();
    const email = params.get("email") ?? "";
    const isOtpComplete = otp.length === 6;

    // Ref to avoid spamming clipboard reads while already in the field
    const lastClipboardRead = useRef<number>(0);

    // Resend cooldown timer
    useEffect(() => {
        if (cooldown <= 0) return;
        const id = setTimeout(() => setCooldown((c) => c - 1), 1000);
        return () => clearTimeout(id);
    }, [cooldown]);

    // Try to paste a 6-digit code from clipboard on click/focus
    const tryPasteFromClipboard = useCallback(async () => {
        if (otp.length === 6 || verifyPending) return;

        // Throttle: don't attempt more than once every 1.5s
        const now = Date.now();
        if (now - lastClipboardRead.current < 1500) return;
        lastClipboardRead.current = now;

        try {
            if (!navigator.clipboard?.readText) return;

            const text = await navigator.clipboard.readText();
            if (!text) return;

            // Extract digits only (handles "131-018", "131 018", "Your code is 131018", etc.)
            const digits = text.replace(/\D/g, "");

            if (digits.length === 6) {
                setOtp(digits);
                toast.success("Code pasted from clipboard");
            }
        } catch {
            // User denied permission or browser blocked reading — fail silently
        }
    }, [otp, verifyPending]);

    function verifyOtp() {
        if (!isOtpComplete || !email) return;
        startVerifyTransition(async () => {
            await authClient.signIn.emailOtp({
                email,
                otp,
                fetchOptions: {
                    onSuccess: () => {
                        toast.success("Email verified! You will be redirected...");
                        router.push("/");
                    },
                    onError: () => {
                        toast.error("Error verifying your email! Please try again.");
                    },
                },
            });
        });
    }

    function resendOtp() {
        if (cooldown > 0 || !email) return;
        startResendTransition(async () => {
            await authClient.emailOtp.sendVerificationOtp({
                email,
                type: "sign-in",
                fetchOptions: {
                    onSuccess: () => {
                        toast.success("A new code has been sent to your email.");
                        setCooldown(RESEND_COOLDOWN_SECONDS);
                    },
                    onError: () => {
                        toast.error("Failed to resend code. Please try again.");
                    },
                },
            });
        });
    }

    // If no email in URL, guide user back to login
    if (!email) {
        return (
            <div>
                <div
                    aria-hidden="true"
                    className="pointer-events-none fixed inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-size-[4rem_4rem] opacity-40 mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
                />
                <Card className="w-full max-w-md mx-auto">
                    <CardHeader className="text-center space-y-2">
                        <CardTitle className="text-xl">Missing email address</CardTitle>
                        <CardDescription>
                            We couldn&apos;t find an email to verify. Please start the sign-in process again.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Link
                            href="/login"
                            className={buttonVariants({ className: "w-full cursor-pointer" })}
                        >
                            Back to Login
                        </Link>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div>
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-size-[4rem_4rem] opacity-40 mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
            />
            <Card className="w-full max-w-md mx-auto">
                <CardHeader className="text-center space-y-3">
                    <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <ShieldCheck className="size-6" />
                    </div>
                    <div className="space-y-1">
                        <CardTitle className="text-2xl">Verify your email</CardTitle>
                        <CardDescription>
                            We sent a 6-digit verification code to
                        </CardDescription>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm font-medium text-foreground">
                        <Mail className="size-4 text-muted-foreground shrink-0" />
                        <span className="truncate max-w-[18rem]" title={email}>
                            {email}
                        </span>
                    </div>
                </CardHeader>

                <CardContent className="space-y-6">
                    {/* OTP Input */}
                    <div className="flex flex-col items-center space-y-3">
                        <div
                            onClick={tryPasteFromClipboard}
                            onFocus={tryPasteFromClipboard}
                            className="cursor-text"
                        >
                            <InputOTP
                                value={otp}
                                onChange={setOtp}
                                maxLength={6}
                                disabled={verifyPending}
                                containerClassName="flex items-center justify-center gap-2"
                            >
                                <InputOTPGroup className="flex items-center gap-2">
                                    <InputOTPSlot index={0} className={OTP_SLOT_CLASS} />
                                    <InputOTPSlot index={1} className={OTP_SLOT_CLASS} />
                                    <InputOTPSlot index={2} className={OTP_SLOT_CLASS} />
                                </InputOTPGroup>

                                <InputOTPSeparator className="mx-0.5 text-muted-foreground" />

                                <InputOTPGroup className="flex items-center gap-2">
                                    <InputOTPSlot index={3} className={OTP_SLOT_CLASS} />
                                    <InputOTPSlot index={4} className={OTP_SLOT_CLASS} />
                                    <InputOTPSlot index={5} className={OTP_SLOT_CLASS} />
                                </InputOTPGroup>
                            </InputOTP>
                        </div>

                        <p className="text-xs text-muted-foreground">
                            Enter the 6-digit code from your email
                        </p>
                    </div>

                    {/* Verify button */}
                    <Button
                        onClick={verifyOtp}
                        disabled={verifyPending || !isOtpComplete}
                        className="w-full cursor-pointer"
                    >
                        {verifyPending ? (
                            <>
                                <Loader2 className="size-4 animate-spin" />
                                <span>Verifying...</span>
                            </>
                        ) : (
                            "Verify & Sign In"
                        )}
                    </Button>

                    {/* Resend + change email */}
                    <div className="flex flex-col items-center gap-2 text-sm">
                        <div className="text-muted-foreground">
                            Didn&apos;t receive a code?{" "}
                            <button
                                type="button"
                                onClick={resendOtp}
                                disabled={resendPending || cooldown > 0}
                                className="font-medium text-primary hover:underline cursor-pointer disabled:cursor-not-allowed disabled:no-underline disabled:opacity-60"
                            >
                                {resendPending
                                    ? "Sending..."
                                    : cooldown > 0
                                        ? `Resend in ${cooldown}s`
                                        : "Resend code"}
                            </button>
                        </div>
                        <Link
                            href="/login"
                            className={buttonVariants({
                                variant: "link",
                                size: "sm",
                                className:
                                    "h-auto p-0 text-xs text-muted-foreground cursor-pointer",
                            })}
                        >
                            Use a different email
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}