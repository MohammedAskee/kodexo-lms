"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useSignout(){
    const router = useRouter();
    
        const handleSignout = async function signOut() {
            await authClient.signOut({
                fetchOptions: {
                    onSuccess: () => {
                        router.push("/"); //redirect to login page after sign out
                        toast.success("Successfully signed out! You will be redirected...");
                    },
                    onError: () => {
                        toast.error("Failed to sign out. Please try again later.");
                    }
                },
            });
        };

        return handleSignout;
}