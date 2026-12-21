import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, ShieldX } from "lucide-react";
import Link from "next/link";

export default function NotAdminRoute() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <Card className="max-w-lg w-full">
                <CardHeader className="text-center p-6">
                    <div className="bg-destructive/10 rounded-full p-4 w-fit mx-auto">
                        <ShieldX className="size-16 text-destructive"/>
                    </div>
                    <CardTitle className="text-2xl">Access Restricted</CardTitle>
                    <CardDescription className="max-w-md mx-auto">
                        You do not have the necessary permissions to access this page. Please contact the administrator if you believe this is an error.
                    </CardDescription>
                </CardHeader>
                <CardContent >
                    <Link href="/" className={buttonVariants({
                        className: "w-full py-4", 
                    })}>
                        <ArrowLeft className="mr-1 size-4" /> Back to Home
                    </Link>
                </CardContent>
            </Card>
        </div>
    )
}