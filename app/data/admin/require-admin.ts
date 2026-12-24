// app/data/admin/require-admin.ts 

import "server-only";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function requireAdmin() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        return redirect("/login");
    }

    if (session.user.role !== "admin") {
        return redirect("/unauthorized");
    }

    return session;
}