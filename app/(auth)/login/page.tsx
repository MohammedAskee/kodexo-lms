// Renders the login form or redirects authenticated users to the home page.

import { headers } from "next/headers";
import { LoginForm } from "./_components/LoginForm";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export const instant = false

export default async function LoginPage() {

    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (session) {
        return redirect("/");   
    }
    return (
        <div>
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-size-[4rem_4rem] opacity-40 mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
            />
            <LoginForm />
        </div>
    );
}
