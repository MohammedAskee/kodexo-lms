import { prisma } from "@/lib/db";
import { env } from "@/lib/env";
import { stripe } from "@/lib/stripe";
import { headers } from "next/headers";
import Stripe from "stripe";

export async function POST(req: Request) {
    const body = await req.text();

    const headerList = await headers();

    const signature = headerList.get("Stripe-Signature") as string;
    let event: Stripe.Event;

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            env.STRIPE_WEBHOOK_SECRET
        );

    } catch {
        return new Response("Webhook Error: Invalid Signature", { status: 400 });
    }

    if (event.type === "checkout.session.completed") {
        const session = event.data.object as Stripe.Checkout.Session;

        const courseId = session.metadata?.courseId;
        const userId = session.metadata?.userId;
        const enrollmentId = session.metadata?.enrollmentId;

        if (!courseId || !userId) {
            throw new Error("Missing metadata in the session.");
        }

        try {
            if (enrollmentId) {
                await prisma.enrollment.update({
                    where: {
                        id: enrollmentId,
                    },
                    data: {
                        userId: userId,
                        courseId: courseId,
                        amount: session.amount_total as number,
                        status: "Active",
                    }
                });
            } else {
                await prisma.enrollment.upsert({
                    where: {
                        userId_courseId: {
                            userId: userId,
                            courseId: courseId,
                        }
                    },
                    update: {
                        amount: session.amount_total as number,
                        status: "Active",
                    },
                    create: {
                        userId: userId,
                        courseId: courseId,
                        amount: session.amount_total as number,
                        status: "Active",
                    }
                });
            }
        } catch (error) {
            console.error("Failed to update enrollment in webhook:", error);
            return new Response("Webhook handler error", { status: 500 });
        }
    }

    return new Response(null, { status: 200 });
}