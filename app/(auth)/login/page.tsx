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
        <LoginForm />
    );
}
